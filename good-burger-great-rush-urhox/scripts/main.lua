-- 手忙脚乱快餐店 — UrhoX Main Entry
-- Good Burger, Great Rush

local Config     = require("scripts/config")
local Recipes    = require("scripts/recipes")
local Career     = require("scripts/career")
local State      = require("scripts/state")
local Orders     = require("scripts/orders")
local Cooking    = require("scripts/cooking")
local Dining     = require("scripts/dining")
local Settlement = require("scripts/settlement")
local Upgrades   = require("scripts/upgrades")
local Tutorial   = require("scripts/tutorial")
local UI         = require("scripts/ui")

-- Game state
local gs       = nil
local tut      = nil
local screen   = "menu"  -- menu | game | settle | upgrade

--------------------------------------------------------------
-- Lifecycle
--------------------------------------------------------------
function Start()
  math.randomseed(os.time())
  gs  = State.new()
  tut = Tutorial.new()
  UI.init()
  showMenu()
end

function Update(timeStep)
  if screen == "game" and gs.phase == "playing" then
    tickGame(timeStep)
  end
  UI.update(timeStep)
end

function Stop()
  Career.save(gs.career)
end

--------------------------------------------------------------
-- Screen management
--------------------------------------------------------------
function showMenu()
  screen = "menu"
  gs = State.new()
  gs.phase = "menu"
  UI.showMenu(gs)
end

function startGame()
  gs = State.new()
  gs.phase = "playing"
  Upgrades.apply(gs)
  Dining.initTables(gs)
  screen = "game"

  local dayN = (gs.career.dayCount or 0) + 1

  UI.showGame(gs)
  UI.showDayBanner(dayN, function()
    if Tutorial.shouldStart(gs.career) and not tut.completed then
      local order = Tutorial.start(tut, gs)
      UI.addOrderCard(order, gs)
      local step = Tutorial.advance(tut)
      if step then UI.showTutorialStep(step) end
    end
  end)
end

function showSettle(result)
  screen = "settle"
  UI.showSettle(result, gs)
end

function showUpgradeShop()
  screen = "upgrade"
  gs.career = Career.load()
  UI.showUpgrade(gs)
end

--------------------------------------------------------------
-- Main game tick
--------------------------------------------------------------
function tickGame(dt)
  if gs.phase ~= "playing" then return end

  -- Freeze time during tutorial
  if not gs.tutorialMode then
    gs.gameTime = gs.gameTime + dt
  end

  -- Day end
  if gs.gameTime >= Config.DAY_DURATION then
    gs.phase = "settle"
    local result = Settlement.endDay(gs)
    showSettle(result)
    return
  end

  -- Phase transitions
  local newPhase = State.getPhase(gs)
  if newPhase ~= gs.currentPhase then
    gs.currentPhase = newPhase
    UI.showPhaseBanner(newPhase)
    if newPhase == "rush" then gs.rushHour.active = true end
  end

  -- Cooldowns
  for k, v in pairs(gs.cooldowns) do
    if v > 0 then gs.cooldowns[k] = math.max(0, v - dt) end
  end
  for k, v in pairs(gs.sauceCooldowns) do
    if v > 0 then gs.sauceCooldowns[k] = math.max(0, v - dt) end
  end

  -- Chaos mode
  if gs.chaosMode then
    gs.chaosLeft = gs.chaosLeft - dt
    if gs.chaosLeft <= 0 then
      gs.chaosMode = false
      gs.rating = 30
    end
  end

  -- Jam
  if gs.jamStation then
    gs.jamLeft = gs.jamLeft - dt
    if gs.jamLeft <= 0 then gs.jamStation = nil end
  end

  -- Order spawning (frozen during tutorial)
  if not gs.tutorialMode then
    gs.nextOrderIn = gs.nextOrderIn - dt
    if gs.nextOrderIn <= 0 and #gs.orders < State.getEffectiveMaxOrders(gs) then
      local order = Orders.spawn(gs)
      UI.addOrderCard(order, gs)
      gs.nextOrderIn = State.calcSpawnInterval(gs) + (math.random() - 0.5) * 0.4
    end
  end

  -- Tick orders (expiry)
  Orders.tick(gs, dt)

  -- Tick cooking
  Cooking.tickPatty(gs, dt)
  Cooking.tickDrink(gs, dt)

  -- Tick dining area
  Dining.tick(gs, dt)

  -- Update HUD
  UI.updateHUD(gs)
  UI.updateStations(gs)
  UI.updateOrders(gs)
  UI.updateDining(gs)

  -- Tutorial progress check
  if gs.tutorialMode and tut.active then
    if Tutorial.checkProgress(tut, gs) then
      local step = Tutorial.advance(tut)
      if step then
        UI.showTutorialStep(step)
      else
        -- Tutorial complete
        gs.tutorialMode = false
        UI.hideTutorial()
        UI.showPhaseBanner("early")
      end
    end
  end
end

--------------------------------------------------------------
-- Input handlers (called by UI)
--------------------------------------------------------------
function onTapStation(stationId)
  if gs.phase ~= "playing" then return end
  if gs.jamStation == stationId then return end

  if stationId == "patty" then
    local result = Cooking.tapPatty(gs)
    if result == "tray_full" then
      UI.showFeedback("托盘满了！先清空", "error")
    elseif result:find("collected") then
      UI.showFeedback(result:find("perfect") and "完美！" or "不错！", "good")
      Orders.checkMatch(gs)
      UI.renderTray(gs)
    elseif result == "cooking" then
      UI.showFeedback("正在烤...", "info")
    end
    return
  end

  if stationId == "drink" then
    Cooking.tapDrinkStart(gs)
    return
  end

  local result = Cooking.tapSimpleStation(gs, stationId)
  if result == "tray_full" then
    UI.showFeedback("托盘满了！先清空", "error")
  elseif result == "cooldown" then
    UI.showFeedback("还没准备好！", "info")
  else
    Orders.checkMatch(gs)
    UI.renderTray(gs)
  end
end

function onDrinkRelease()
  local result = Cooking.tapDrinkStop(gs)
  if result then
    if result == "perfect" then
      UI.showFeedback("完美倒杯！", "perfect")
    elseif result == "overflow" then
      UI.showFeedback("溢出了！", "error")
    end
    Orders.checkMatch(gs)
    UI.renderTray(gs)
  end
end

function onServe()
  if not gs.matchId or gs.phase ~= "playing" then return end
  local order = Orders.removeById(gs, gs.matchId)
  if not order then return end

  local ratio = order.timeLeft / order.totalTime
  local allPerfect = true
  for _, q in ipairs(gs.trayQuality) do
    if q ~= "perfect" then allPerfect = false; break end
  end
  local isPerfect = ratio >= 0.5 and allPerfect
  local speedBonus = isPerfect and 1.8 or (allPerfect and 1.3 or (ratio >= 0.2 and 1.0 or 0.8))
  local comboMult = State.getComboMult(gs)
  local eventMult = gs.rushHour.active and Config.RUSH_COIN_MULT or 1
  local pts = math.floor(order.recipe.price * speedBonus * comboMult * eventMult + 0.5)

  gs.coins = gs.coins + pts
  gs.combo = gs.combo + 1
  if gs.combo > gs.maxCombo then gs.maxCombo = gs.combo end
  gs.totalServed = gs.totalServed + 1

  if isPerfect then
    gs.perfectStreak = gs.perfectStreak + 1
    State.addRating(gs, Config.RATING_PERFECT_GAIN)
    if gs.perfectStreak == 5 then
      State.addRating(gs, Config.RATING_STREAK_GAIN)
      UI.showFeedback("完美五连！好评率↑", "perfect")
    end
  else
    gs.perfectStreak = 0
    if ratio < 0.2 then State.deductRating(gs, Config.RATING_CLOSE) end
  end

  local label = isPerfect and "完美！" or (allPerfect and "不错！" or (ratio >= 0.2 and "不错！" or "险过！"))
  UI.showFeedback(label .. "  +" .. pts .. "金币", isPerfect and "perfect" or "good")

  -- Seat customer if dine-in
  if order.dineIn then
    Dining.seatCustomer(gs, order.recipe.price)
  end

  -- Clear tray
  gs.tray = {}
  gs.trayQuality = {}
  gs.matchId = nil
  UI.renderTray(gs)

  -- Random jam
  if not gs.jamStation and gs.gameTime > 20 and math.random() < Config.JAM_CHANCE then
    local stations = {"bun", "patty", "topping", "drink"}
    gs.jamStation = stations[math.random(#stations)]
    gs.jamLeft = Config.JAM_DURATION
    UI.showFeedback(gs.jamStation .. "工位卡住！", "error")
  end

  -- Tutorial check
  if gs.tutorialMode and tut.active then
    if Tutorial.checkProgress(tut, gs) then
      local step = Tutorial.advance(tut)
      if step then
        UI.showTutorialStep(step)
      else
        gs.tutorialMode = false
        UI.hideTutorial()
        UI.showPhaseBanner("early")
      end
    end
  end
end

function onClearTray()
  if #gs.tray == 0 then return end
  gs.tray = {}
  gs.trayQuality = {}
  gs.matchId = nil
  gs.combo = math.max(0, gs.combo - (gs.upgComboShield or 0))
  State.deductRating(gs, Config.RATING_CLEAR_TRAY)
  UI.renderTray(gs)
  UI.showFeedback("托盘已清空  −连击  −好评率", "warning")
end

function onPause()
  gs.phase = "paused"
  UI.showPause(gs)
end

function onResume()
  gs.phase = "playing"
  UI.hidePause()
end

function onTableClean(tableId)
  Dining.cleanTable(gs, tableId)
end

function onTutorialTap()
  if tut.active then
    local step = Tutorial.getCurrentStep(tut)
    if step and step.action == "tap" then
      local nextStep = Tutorial.advance(tut)
      if nextStep then
        UI.showTutorialStep(nextStep)
      else
        gs.tutorialMode = false
        UI.hideTutorial()
        UI.showPhaseBanner("early")
      end
    end
  end
end

function onBuyUpgrade(upgradeId)
  if Upgrades.buyUpgrade(gs, upgradeId) then
    UI.showUpgrade(gs)
  end
end

function onBuyTable()
  if Upgrades.buyTable(gs) then UI.showUpgrade(gs) end
end

function onBuyCleaner()
  if Upgrades.buyCleaner(gs) then UI.showUpgrade(gs) end
end

function onBuyWaiter()
  if Upgrades.buyWaiter(gs) then UI.showUpgrade(gs) end
end

function onBuyPromo(promoId)
  if Upgrades.buyPromo(gs, promoId) then UI.showUpgrade(gs) end
end

function onUnlockRecipe(recipeId)
  if Upgrades.unlockRecipe(gs, recipeId) then UI.showUpgrade(gs) end
end

function onUnlockSauce(sauceId)
  if Upgrades.unlockSauce(gs, sauceId) then UI.showUpgrade(gs) end
end

function onNewGame()
  Career.reset()
  tut = Tutorial.new()
  showMenu()
end
