------------------------------------------------------------
--  手忙脚乱快餐店  —  UrhoX 完整合并版
--  Good Burger, Great Rush  (Single-file build)
--  Entry: Start() / Update(timeStep) / Stop()
------------------------------------------------------------

------------------------------------------------------------
--  1. CONFIG  —  游戏常量
------------------------------------------------------------
local Config = {}

Config.DESIGN_WIDTH  = 390
Config.DESIGN_HEIGHT = 844

Config.DAY_DURATION  = 120
Config.PHASE_LUNCH   = 35
Config.PHASE_RUSH    = 90

Config.MAX_ORDERS    = 5
Config.MAX_TRAY      = 4
Config.SPAWN_EARLY   = 2.6
Config.SPAWN_LUNCH   = 2.0
Config.SPAWN_RUSH    = 1.6
Config.MIN_INTERVAL  = 1.3

Config.PATTY_COOK    = 1.5
Config.PATTY_PERFECT = 2.5
Config.PATTY_DONE    = 3.5
Config.PATTY_BURNT   = 5.0
Config.PATTY_CLEANUP = 1.5

Config.DRINK_FILL_SPEED = 50
Config.DRINK_PERFECT_LO = 70
Config.DRINK_PERFECT_HI = 85

Config.BUN_CD     = 0.6
Config.TOPPING_CD = 0.6
Config.SAUCE_CD   = 0.8

Config.RATING_ORDER_LOST   = 8
Config.RATING_CLEAR_TRAY   = 3
Config.RATING_CLOSE        = 2
Config.RATING_PERFECT_GAIN = 3
Config.RATING_PERFECT_COOK = 1
Config.RATING_STREAK_GAIN  = 5

Config.RUSH_COIN_MULT = 2

Config.JAM_CHANCE   = 0.08
Config.JAM_DURATION = 5.0

Config.TABLE_COSTS        = {80, 200, 400, 800}
Config.CLEANER_COST       = 150
Config.CLEANER_DAILY      = 15
Config.WAITER_COST        = 250
Config.WAITER_DAILY       = 25
Config.EAT_TIME_MIN       = 8
Config.EAT_TIME_MAX       = 12
Config.WAITER_EAT_MULT    = 0.7
Config.TIP_RATIO_MIN      = 0.20
Config.TIP_RATIO_MAX      = 0.40
Config.WAITER_TIP_MULT    = 1.2
Config.CLEANER_AUTO_DELAY = 2.0
Config.CLEAN_ANIM_SEC     = 0.4

Config.PROMOS = {
  { id = "flyer",    name = "发传单",   desc = "门口发传单，评分 +0.2",    cost = 100, ratingBoost = 0.2 },
  { id = "social",   name = "社媒推广", desc = "社交媒体宣传，评分 +0.3",  cost = 300, ratingBoost = 0.3 },
  { id = "festival", name = "美食节",   desc = "举办美食节活动，评分 +0.5", cost = 800, ratingBoost = 0.5 },
}

Config.COMBO_TIERS = {
  { min = 5,  mult = 1.5, label = "x1.5" },
  { min = 10, mult = 2.0, label = "x2"   },
  { min = 15, mult = 3.0, label = "x3"   },
  { min = 20, mult = 5.0, label = "x5!"  },
}

Config.UPGRADES = {
  grillSpeed   = { costs = {50, 120, 300},  effects = {"wider", "fast", "dual"} },
  drinkUpgrade = { costs = {50, 120, 300},  effects = {"wider", "fast", "auto"} },
  bunStorage   = { costs = {60, 150},       effects = {2, 3} },
  orderTimer   = { costs = {40, 100, 250},  effects = {1.15, 1.3, 1.5} },
  comboShield  = { costs = {80, 200},       effects = {3, 5} },
  ratingShield = { costs = {60, 150, 350},  effects = {5, 3, 1} },
}

Config.UNLOCK_RECIPES = {
  { id = "meal",    cost = 80  },
  { id = "dlxmeal", cost = 200 },
}

Config.SAUCE_UNLOCKS = {
  { id = "ketchup", cost = 120, recipes = {"kt_snack", "kt_burg", "kt_meal"} },
  { id = "mayo",    cost = 200, recipes = {"mayo_burg", "chef_stack"} },
  { id = "bbq",     cost = 350, recipes = {"bbq_patty", "bbq_burg", "bbq_set"} },
}

-- Ads
Config.ADS = {
  NEWBIE_SHIELD_DAYS     = 3,     -- 前 N 天无插屏
  INTERSTITIAL_INTERVAL  = 2,     -- 每 N 局出 1 次插屏
  INTERSTITIAL_DAILY_CAP = 3,     -- 插屏每日上限
  REWARDED_DOUBLE_MULT   = 2,     -- 结算翻倍倍率
  REWARDED_EXTRA_TIME    = 30,    -- 加时秒数
  EXTRA_TIME_DAILY_CAP   = 1,     -- 加时每天限 1 次
  REWARDED_RESCUE_RATING = 50,    -- 急救恢复到的好评率
  REWARDED_FREE_PROMO    = 0.2,   -- 免费推广加评分
  REWARDED_DAILY_CAP     = 5,     -- 激励视频每日总上限
  BANNER_SCREENS         = {"menu", "settle", "upgrade"},
}

------------------------------------------------------------
--  2. RECIPES  —  食谱 & 食材
------------------------------------------------------------
local Recipes = {}

Recipes.INGREDIENTS = {
  bun     = { id = "bun",     img = "assets/bun.png",          label = "面包"   },
  patty   = { id = "patty",   img = "assets/patty_cooked.png", label = "烤肉"   },
  topping = { id = "topping", img = "assets/topping.png",      label = "芝士"   },
  drink   = { id = "drink",   img = "assets/drink.png",        label = "饮料"   },
  ketchup = { id = "ketchup", img = "assets/ketchup.png",      label = "番茄酱" },
  mayo    = { id = "mayo",    img = "assets/mayo.png",         label = "蛋黄酱" },
  bbq     = { id = "bbq",     img = "assets/bbq.png",          label = "BBQ"    },
}

Recipes.COOK_IMGS = {
  raw    = "assets/patty_raw.png",
  cooked = "assets/patty_cooked.png",
}

Recipes.ALL = {
  { id = "burger",     items = {"bun","patty"},                       tier = 1, price = 5,  timeLimit = 15 },
  { id = "cburgr",     items = {"bun","patty","topping"},             tier = 1, price = 8,  timeLimit = 18 },
  { id = "drink",      items = {"drink"},                             tier = 1, price = 3,  timeLimit = 12 },
  { id = "snack",      items = {"topping"},                           tier = 1, price = 2,  timeLimit = 10 },
  { id = "meal",       items = {"bun","patty","drink"},               tier = 2, price = 12, timeLimit = 22 },
  { id = "dlxmeal",    items = {"bun","patty","topping","drink"},     tier = 2, price = 15, timeLimit = 28 },
  { id = "kt_snack",   items = {"topping","ketchup"},                 tier = 3, sauceReq = "ketchup", price = 4,  timeLimit = 11 },
  { id = "kt_burg",    items = {"bun","patty","ketchup"},             tier = 3, sauceReq = "ketchup", price = 10, timeLimit = 18 },
  { id = "kt_meal",    items = {"bun","patty","ketchup","drink"},     tier = 3, sauceReq = "ketchup", price = 15, timeLimit = 24 },
  { id = "mayo_burg",  items = {"bun","patty","mayo"},                tier = 3, sauceReq = "mayo",    price = 10, timeLimit = 18 },
  { id = "chef_stack", items = {"bun","patty","topping","mayo"},      tier = 3, sauceReq = "mayo",    price = 15, timeLimit = 22 },
  { id = "bbq_patty",  items = {"patty","bbq"},                       tier = 3, sauceReq = "bbq",     price = 6,  timeLimit = 12 },
  { id = "bbq_burg",   items = {"bun","patty","bbq"},                 tier = 3, sauceReq = "bbq",     price = 12, timeLimit = 18 },
  { id = "bbq_set",    items = {"bun","patty","bbq","drink"},         tier = 3, sauceReq = "bbq",     price = 18, timeLimit = 24 },
}

Recipes.NAMES = {
  burger     = "汉堡",       cburgr     = "芝士堡",
  drink      = "饮料",       snack      = "芝士小食",
  meal       = "套餐",       dlxmeal    = "豪华套餐",
  kt_snack   = "番茄小食",   kt_burg    = "番茄汉堡",
  kt_meal    = "番茄套餐",   mayo_burg  = "蛋黄酱堡",
  chef_stack = "主厨叠堡",   bbq_patty  = "BBQ 肉排",
  bbq_burg   = "BBQ 汉堡",   bbq_set    = "BBQ 套餐",
}

local function recipeFindById(id)
  for _, r in ipairs(Recipes.ALL) do
    if r.id == id then return r end
  end
  return nil
end

------------------------------------------------------------
--  3. CAREER  —  存档系统
------------------------------------------------------------
local json = require("json")
local Career = {}
local SAVE_KEY = "gbgr_career"

local function careerDefaults()
  return {
    dayCount      = 0,
    walletTips    = 0,
    totalTips     = 0,
    bestDayScore  = 0,
    totalServed   = 0,
    bestCombo     = 0,
    upgrades = {
      grillSpeed = 0, orderTimer = 0, drinkUpgrade = 0,
      bunStorage = 0, comboShield = 0, ratingShield = 0,
    },
    unlockedRecipes = {"burger","cburgr","drink","snack"},
    unlockedSauces  = {},
    upgTableCount   = 1,
    upgCleaner      = false,
    upgWaiter       = false,
    shopRating      = 3.0,
    achievements    = {},  -- { [achId] = true }
  }
end

function Career.load()
  local ok, raw = pcall(function()
    return fileSystem:ReadAllText(SAVE_KEY .. ".json")
  end)
  if ok and raw and #raw > 0 then
    local stored = json.decode(raw)
    if stored then
      local def = careerDefaults()
      for k, v in pairs(def) do
        if stored[k] == nil then stored[k] = v end
      end
      if stored.upgrades then
        for k, v in pairs(def.upgrades) do
          if stored.upgrades[k] == nil then stored.upgrades[k] = v end
        end
      else
        stored.upgrades = def.upgrades
      end
      stored.unlockedRecipes = stored.unlockedRecipes or def.unlockedRecipes
      stored.unlockedSauces  = stored.unlockedSauces  or def.unlockedSauces
      return stored
    end
  end
  return careerDefaults()
end

function Career.save(data)
  pcall(function() fileSystem:WriteAllText(SAVE_KEY .. ".json", json.encode(data)) end)
end

function Career.reset()
  pcall(function() fileSystem:Delete(SAVE_KEY .. ".json") end)
  return careerDefaults()
end

local function hasRecipe(career, recipeId)
  for _, id in ipairs(career.unlockedRecipes) do if id == recipeId then return true end end
  return false
end

local function hasSauce(career, sauceId)
  for _, id in ipairs(career.unlockedSauces) do if id == sauceId then return true end end
  return false
end

------------------------------------------------------------
--  4. STATE  —  运行时游戏状态
------------------------------------------------------------
local State = {}

function State.new()
  return {
    phase         = "menu",
    coins         = 0,
    combo         = 0,
    maxCombo      = 0,
    rating        = 100,
    gameTime      = 0,
    currentPhase  = "early",
    orders        = {},
    tray          = {},
    trayQuality   = {},
    matchId       = nil,
    pattySlots    = {nil},
    drinkState    = { filling = false, fillLevel = 0, autoMode = false },
    bunStorage    = { stored = 0, max = 1 },
    toppingStorage = { stored = 0, max = 1 },
    tables        = {},
    diningTips    = 0,
    cooldowns     = { bun = 0, topping = 0 },
    sauceCooldowns = {},
    jamStation    = nil,
    jamLeft       = 0,
    rushHour      = { active = false },
    chaosMode     = false,
    chaosLeft     = 0,
    nextOrderIn   = 0.5,
    orderSeq      = 0,
    totalServed   = 0,
    perfectStreak = 0,
    tutorialMode  = false,
    career        = Career.load(),
    upgOrderTimer        = 1.0,
    upgComboShield       = 0,
    upgRatingShield      = Config.RATING_ORDER_LOST,
    upgGrillSlots        = 1,
    upgGrillPerfectBonus = 0,
    upgGrillSpeedMult    = 1.0,
    upgDrinkPerfectWiden = 0,
    upgDrinkSpeedMult    = 1.0,
    upgDrinkAuto         = false,
    upgBunStorage        = 1,
  }
end

function State.getPhase(s)
  if s.gameTime >= Config.PHASE_RUSH  then return "rush"  end
  if s.gameTime >= Config.PHASE_LUNCH then return "lunch" end
  return "early"
end

function State.getComboMult(s)
  local m = 1.0
  for _, t in ipairs(Config.COMBO_TIERS) do if s.combo >= t.min then m = t.mult end end
  return m
end

function State.getShopRatingMult(s)
  return 0.25 + ((s.career.shopRating or 3.0) - 1.0) * 0.3125
end

function State.getEffectiveMaxOrders(s)
  local m = State.getShopRatingMult(s)
  local mx = math.max(2, math.min(7, math.floor(Config.MAX_ORDERS * m + 0.5)))
  local d = (s.career.dayCount or 0) + 1
  if d <= 1 then mx = math.min(mx, 3) elseif d <= 2 then mx = math.min(mx, 4) end
  return mx
end

function State.calcSpawnInterval(s)
  local p = State.getPhase(s)
  local b = (p == "early" and Config.SPAWN_EARLY) or (p == "lunch" and Config.SPAWN_LUNCH) or Config.SPAWN_RUSH
  local a = b / State.getShopRatingMult(s)
  local d = (s.career.dayCount or 0) + 1
  if d <= 1 then a = a * 1.6 elseif d <= 2 then a = a * 1.3 end
  return math.max(Config.MIN_INTERVAL, a)
end

function State.addRating(s, amt)
  if not s.chaosMode then s.rating = math.min(100, s.rating + amt) end
end

function State.deductRating(s, amt)
  s.rating = math.max(0, s.rating - amt)
  if s.rating <= 0 and not s.chaosMode then s.chaosMode = true; s.chaosLeft = 5.0 end
end

------------------------------------------------------------
--  5. ORDERS  —  订单生成 / 匹配 / 超时
------------------------------------------------------------
local Orders = {}

function Orders.pickRecipe(gs)
  local pool = {}
  for _, recipe in ipairs(Recipes.ALL) do
    local ok = false
    if recipe.tier == 1 then ok = true
    elseif recipe.sauceReq then ok = hasSauce(gs.career, recipe.sauceReq)
    else ok = hasRecipe(gs.career, recipe.id) end
    if ok then table.insert(pool, recipe) end
  end
  return #pool > 0 and pool[math.random(#pool)] or Recipes.ALL[1]
end

function Orders.spawn(gs)
  local recipe = Orders.pickRecipe(gs)
  local rush   = gs.rushHour.active and 0.8 or 1.0
  local total  = recipe.timeLimit * rush * (gs.upgOrderTimer or 1.0)
  local dineIn = false
  for _, t in ipairs(gs.tables) do if t.status == "empty" then dineIn = true; break end end
  gs.orderSeq = gs.orderSeq + 1
  local o = { id = gs.orderSeq, recipe = recipe, timeLeft = total, totalTime = total, dineIn = dineIn }
  table.insert(gs.orders, o)
  return o
end

function Orders.tick(gs, dt)
  if gs.tutorialMode then return end
  local rem = {}
  for i, o in ipairs(gs.orders) do
    o.timeLeft = math.max(0, o.timeLeft - dt)
    if o.timeLeft <= 0 then table.insert(rem, i) end
  end
  for i = #rem, 1, -1 do
    table.remove(gs.orders, rem[i])
    gs.combo = 0; gs.perfectStreak = 0
    State.deductRating(gs, gs.upgRatingShield or Config.RATING_ORDER_LOST)
  end
end

function Orders.checkMatch(gs)
  gs.matchId = nil
  if #gs.tray == 0 then return end
  for _, o in ipairs(gs.orders) do
    if #o.recipe.items == #gs.tray then
      local a, b = {}, {}
      for _, v in ipairs(o.recipe.items) do table.insert(a, v) end; table.sort(a)
      for _, v in ipairs(gs.tray) do table.insert(b, v) end; table.sort(b)
      local ok = true
      for i = 1, #a do if a[i] ~= b[i] then ok = false; break end end
      if ok then gs.matchId = o.id; return end
    end
  end
end

function Orders.removeById(gs, oid)
  for i, o in ipairs(gs.orders) do
    if o.id == oid then table.remove(gs.orders, i); return o end
  end
  return nil
end

------------------------------------------------------------
--  6. COOKING  —  烤肉状态机 / 饮料 / 简单工位
------------------------------------------------------------
local Cooking = {}

function Cooking.tickPatty(gs, dt)
  for i, slot in ipairs(gs.pattySlots) do
    if slot then
      slot.elapsed = slot.elapsed + dt
      local pS = Config.PATTY_COOK    / gs.upgGrillSpeedMult
      local pE = (Config.PATTY_PERFECT + gs.upgGrillPerfectBonus) / gs.upgGrillSpeedMult
      local dE = (Config.PATTY_DONE    + gs.upgGrillPerfectBonus) / gs.upgGrillSpeedMult
      local bA = (Config.PATTY_BURNT   + gs.upgGrillPerfectBonus) / gs.upgGrillSpeedMult
      if slot.phase == "cleanup" then
        if slot.elapsed >= Config.PATTY_CLEANUP then gs.pattySlots[i] = nil end
      elseif slot.elapsed >= bA then
        slot.phase = "cleanup"; slot.elapsed = 0; State.deductRating(gs, 1)
      elseif slot.elapsed >= dE then slot.phase = "burnt"
      elseif slot.elapsed >= pE then slot.phase = "done"
      elseif slot.elapsed >= pS then slot.phase = "perfect"
      end
    end
  end
end

function Cooking.tapPatty(gs)
  for i, slot in ipairs(gs.pattySlots) do
    if slot and (slot.phase == "perfect" or slot.phase == "done") then
      if #gs.tray >= Config.MAX_TRAY then return "tray_full" end
      local q = slot.phase == "perfect" and "perfect" or "normal"
      table.insert(gs.tray, "patty"); table.insert(gs.trayQuality, q)
      gs.pattySlots[i] = nil
      if q == "perfect" then State.addRating(gs, Config.RATING_PERFECT_COOK) end
      return "collected_" .. q
    end
  end
  for i, slot in ipairs(gs.pattySlots) do
    if not slot then gs.pattySlots[i] = { phase = "cooking", elapsed = 0 }; return "cooking" end
  end
  return "busy"
end

function Cooking.tickDrink(gs, dt)
  local ds = gs.drinkState
  if ds.filling then
    ds.fillLevel = ds.fillLevel + Config.DRINK_FILL_SPEED * gs.upgDrinkSpeedMult * dt
    if ds.fillLevel >= 100 then ds.fillLevel = 0; ds.filling = false; State.deductRating(gs, 1); return "overflow" end
  end
  return nil
end

function Cooking.tapDrinkStart(gs)
  local ds = gs.drinkState
  if ds.filling then return "already_filling" end
  if ds.fillLevel > 0 then return "has_level" end
  ds.filling = true; return "started"
end

function Cooking.tapDrinkStop(gs)
  local ds = gs.drinkState
  if not ds.filling then return nil end
  ds.filling = false
  local lv = ds.fillLevel
  local lo = Config.DRINK_PERFECT_LO - gs.upgDrinkPerfectWiden
  local hi = Config.DRINK_PERFECT_HI + gs.upgDrinkPerfectWiden
  if lv >= lo and lv <= hi then
    if #gs.tray >= Config.MAX_TRAY then ds.fillLevel = 0; return "tray_full" end
    table.insert(gs.tray, "drink"); table.insert(gs.trayQuality, "perfect")
    State.addRating(gs, Config.RATING_PERFECT_COOK); ds.fillLevel = 0; return "perfect"
  elseif lv > hi then
    ds.fillLevel = 0; return "overflow"
  else
    if #gs.tray >= Config.MAX_TRAY then ds.fillLevel = 0; return "tray_full" end
    table.insert(gs.tray, "drink"); table.insert(gs.trayQuality, "normal")
    ds.fillLevel = 0; return "normal"
  end
end

function Cooking.tapSimple(gs, sid)
  if #gs.tray >= Config.MAX_TRAY then return "tray_full" end
  local cd = gs.cooldowns[sid] or gs.sauceCooldowns[sid] or 0
  if cd > 0 then return "cooldown" end
  if sid == "bun" then
    local bs = gs.bunStorage
    if bs.stored > 0 then
      bs.stored = bs.stored - 1
      table.insert(gs.tray, "bun"); table.insert(gs.trayQuality, "perfect")
      State.addRating(gs, Config.RATING_PERFECT_COOK); gs.cooldowns.bun = Config.BUN_CD
      return "from_storage"
    end
    table.insert(gs.tray, "bun"); table.insert(gs.trayQuality, "normal")
    gs.cooldowns.bun = Config.BUN_CD; return "normal"
  end
  if sid == "topping" then
    table.insert(gs.tray, "topping"); table.insert(gs.trayQuality, "normal")
    gs.cooldowns.topping = Config.TOPPING_CD; return "normal"
  end
  if sid == "ketchup" or sid == "mayo" or sid == "bbq" then
    table.insert(gs.tray, sid); table.insert(gs.trayQuality, "normal")
    gs.sauceCooldowns[sid] = Config.SAUCE_CD; return "normal"
  end
  return "unknown"
end

------------------------------------------------------------
--  7. DINING  —  堂食区
------------------------------------------------------------
local Dining = {}
local NPC_COUNT = 8

function Dining.initTables(gs)
  gs.tables = {}
  for i = 1, (gs.career.upgTableCount or 1) do
    table.insert(gs.tables, {
      id = i, status = "empty", npcIdx = nil,
      eatTimer = 0, totalEatTime = 0, dirtyTimer = 0, lastPrice = 0,
    })
  end
end

function Dining.seatCustomer(gs, price)
  for _, t in ipairs(gs.tables) do
    if t.status == "empty" then
      t.status = "eating"; t.npcIdx = math.random(1, NPC_COUNT)
      local em = gs.career.upgWaiter and Config.WAITER_EAT_MULT or 1.0
      local et = (Config.EAT_TIME_MIN + math.random() * (Config.EAT_TIME_MAX - Config.EAT_TIME_MIN)) * em
      t.eatTimer = et; t.totalEatTime = et; t.lastPrice = price
      return true
    end
  end
  return false
end

function Dining.tick(gs, dt)
  for _, t in ipairs(gs.tables) do
    if t.status == "eating" then
      t.eatTimer = t.eatTimer - dt
      if t.eatTimer <= 0 then
        local tm = gs.career.upgWaiter and Config.WAITER_TIP_MULT or 1.0
        local tr = Config.TIP_RATIO_MIN + math.random() * (Config.TIP_RATIO_MAX - Config.TIP_RATIO_MIN)
        local tip = math.floor(t.lastPrice * tr * tm)
        gs.diningTips = gs.diningTips + tip; gs.coins = gs.coins + tip
        t.status = "dirty"; t.npcIdx = nil; t.dirtyTimer = 0
      end
    elseif t.status == "dirty" and gs.career.upgCleaner then
      t.dirtyTimer = t.dirtyTimer + dt
      if t.dirtyTimer >= Config.CLEANER_AUTO_DELAY then t.status = "empty"; t.dirtyTimer = 0 end
    end
  end
end

function Dining.clean(gs, tid)
  for _, t in ipairs(gs.tables) do
    if t.id == tid and t.status == "dirty" then t.status = "empty"; t.dirtyTimer = 0; return true end
  end
  return false
end

------------------------------------------------------------
--  8. SETTLEMENT  —  日结算
------------------------------------------------------------
local Settlement = {}

function Settlement.endDay(gs)
  local c = gs.career
  c.dayCount    = (c.dayCount or 0) + 1
  c.totalServed = (c.totalServed or 0) + gs.totalServed
  c.bestCombo   = math.max(c.bestCombo or 0, gs.maxCombo)

  local dt = gs.diningTips or 0
  local oc = gs.coins - dt
  local sc = 0
  if c.upgCleaner then sc = sc + Config.CLEANER_DAILY end
  if c.upgWaiter  then sc = sc + Config.WAITER_DAILY  end
  local tc = math.max(0, oc + dt - sc)

  local nb = tc > (c.bestDayScore or 0)
  if nb then c.bestDayScore = tc end
  c.totalTips  = (c.totalTips  or 0) + tc
  c.walletTips = (c.walletTips or 0) + tc

  local old = c.shopRating or 3.0
  local delta = 0
  if     gs.rating >= 90 then delta =  0.3
  elseif gs.rating >= 80 then delta =  0.2
  elseif gs.rating >= 60 then delta =  0.1
  elseif gs.rating >= 40 then delta =  0
  elseif gs.rating >= 20 then delta = -0.2
  else                        delta = -0.4 end
  c.shopRating = math.max(1.0, math.min(5.0, math.floor((old + delta) * 10 + 0.5) / 10))

  Career.save(c)

  local rq
  if     gs.rating >= 80 then rq = "excellent"
  elseif gs.rating >= 60 then rq = "good"
  elseif gs.rating >= 40 then rq = "okay"
  else                        rq = "bad" end

  local tm = 0.25 + (c.shopRating - 1.0) * 0.3125
  local tt
  if     tm >= 1.3 then tt = "客流大增"
  elseif tm >= 1.0 then tt = "客流正常"
  elseif tm >= 0.7 then tt = "客流偏少"
  else                  tt = "客流稀少" end

  return {
    dayN = c.dayCount, orderCoins = oc, diningTips = dt, staffCost = sc,
    totalCoins = tc, totalServed = gs.totalServed, rating = gs.rating,
    ratingQuality = rq, isNewBest = nb, shopRating = c.shopRating,
    trafficText = tt, walletTips = c.walletTips,
  }
end

------------------------------------------------------------
--  9. UPGRADES  —  升级 / 解锁 / 推广
------------------------------------------------------------
local Upgrades = {}

function Upgrades.apply(gs)
  local u = gs.career.upgrades or {}

  local tL = u.orderTimer or 0
  gs.upgOrderTimer = tL > 0 and Config.UPGRADES.orderTimer.effects[tL] or 1.0

  local cL = u.comboShield or 0
  gs.upgComboShield = cL > 0 and Config.UPGRADES.comboShield.effects[cL] or 0

  local rL = u.ratingShield or 0
  gs.upgRatingShield = rL > 0 and Config.UPGRADES.ratingShield.effects[rL] or Config.RATING_ORDER_LOST

  local gL = u.grillSpeed or 0
  gs.upgGrillSlots = 1; gs.upgGrillPerfectBonus = 0; gs.upgGrillSpeedMult = 1.0
  if gL >= 1 then gs.upgGrillPerfectBonus = 0.5 end
  if gL >= 2 then gs.upgGrillSpeedMult = 1.3 end
  if gL >= 3 then gs.upgGrillSlots = 2 end
  while #gs.pattySlots < gs.upgGrillSlots do table.insert(gs.pattySlots, nil) end

  local dL = u.drinkUpgrade or 0
  gs.upgDrinkPerfectWiden = 0; gs.upgDrinkSpeedMult = 1.0; gs.upgDrinkAuto = false
  if dL >= 1 then gs.upgDrinkPerfectWiden = 5 end
  if dL >= 2 then gs.upgDrinkSpeedMult = 1.3 end
  if dL >= 3 then gs.upgDrinkAuto = true end

  local bL = u.bunStorage or 0
  gs.upgBunStorage = bL > 0 and Config.UPGRADES.bunStorage.effects[bL] or 1
  gs.bunStorage.max = gs.upgBunStorage
end

function Upgrades.buy(gs, uid)
  local def = Config.UPGRADES[uid]; if not def then return false end
  local lv = gs.career.upgrades[uid] or 0
  if lv >= #def.costs then return false end
  local cost = def.costs[lv + 1]
  if gs.career.walletTips < cost then return false end
  gs.career.walletTips = gs.career.walletTips - cost
  gs.career.upgrades[uid] = lv + 1; Career.save(gs.career); return true
end

function Upgrades.buyTable(gs)
  local c = gs.career; local n = c.upgTableCount or 1
  if n >= #Config.TABLE_COSTS + 1 then return false end
  if c.walletTips < Config.TABLE_COSTS[n] then return false end
  c.walletTips = c.walletTips - Config.TABLE_COSTS[n]; c.upgTableCount = n + 1
  Career.save(c); return true
end

function Upgrades.buyCleaner(gs)
  local c = gs.career; if c.upgCleaner then return false end
  if c.walletTips < Config.CLEANER_COST then return false end
  c.walletTips = c.walletTips - Config.CLEANER_COST; c.upgCleaner = true
  Career.save(c); return true
end

function Upgrades.buyWaiter(gs)
  local c = gs.career; if c.upgWaiter then return false end
  if c.walletTips < Config.WAITER_COST then return false end
  c.walletTips = c.walletTips - Config.WAITER_COST; c.upgWaiter = true
  Career.save(c); return true
end

function Upgrades.buyPromo(gs, pid)
  local c = gs.career; local promo
  for _, p in ipairs(Config.PROMOS) do if p.id == pid then promo = p; break end end
  if not promo then return false end
  if (c.shopRating or 3.0) >= 5.0 then return false end
  if c.walletTips < promo.cost then return false end
  c.walletTips = c.walletTips - promo.cost
  local boost = math.min(promo.ratingBoost, 5.0 - c.shopRating)
  c.shopRating = math.floor((c.shopRating + boost) * 10 + 0.5) / 10
  Career.save(c); return true
end

function Upgrades.unlockRecipe(gs, rid)
  local c = gs.career; if hasRecipe(c, rid) then return false end
  local def; for _, u in ipairs(Config.UNLOCK_RECIPES) do if u.id == rid then def = u; break end end
  if not def or c.walletTips < def.cost then return false end
  c.walletTips = c.walletTips - def.cost; table.insert(c.unlockedRecipes, rid)
  Career.save(c); return true
end

function Upgrades.unlockSauce(gs, sid)
  local c = gs.career; if hasSauce(c, sid) then return false end
  local def; for _, s in ipairs(Config.SAUCE_UNLOCKS) do if s.id == sid then def = s; break end end
  if not def or c.walletTips < def.cost then return false end
  c.walletTips = c.walletTips - def.cost; table.insert(c.unlockedSauces, sid)
  Career.save(c); return true
end

------------------------------------------------------------
-- 10. ACHIEVEMENTS  —  成就系统
------------------------------------------------------------
local Achieve = {}

Achieve.ALL = {
  -- 订单类
  { id = "serve_1",      name = "初出茅庐",      desc = "完成第 1 单",               icon = "order",  reward = 0 },
  { id = "serve_10",     name = "小有名气",      desc = "累计完成 10 单",             icon = "order",  reward = 10 },
  { id = "serve_50",     name = "快餐老手",      desc = "累计完成 50 单",             icon = "order",  reward = 30 },
  { id = "serve_100",    name = "订单狂人",      desc = "累计完成 100 单",            icon = "order",  reward = 50 },
  { id = "serve_500",    name = "传奇厨师",      desc = "累计完成 500 单",            icon = "order",  reward = 100 },
  -- 连击类
  { id = "combo_5",      name = "小连击",        desc = "单局达成 5 连击",            icon = "combo",  reward = 10 },
  { id = "combo_10",     name = "连击达人",      desc = "单局达成 10 连击",           icon = "combo",  reward = 20 },
  { id = "combo_20",     name = "连击之王",      desc = "单局达成 20 连击",           icon = "combo",  reward = 50 },
  -- 金币类
  { id = "earn_100",     name = "小富即安",      desc = "单日收入达到 100 金币",      icon = "coin",   reward = 10 },
  { id = "earn_300",     name = "日进斗金",      desc = "单日收入达到 300 金币",      icon = "coin",   reward = 30 },
  { id = "earn_500",     name = "财源滚滚",      desc = "单日收入达到 500 金币",      icon = "coin",   reward = 50 },
  { id = "total_1000",   name = "万贯家财",      desc = "累计收入达到 1000 金币",     icon = "coin",   reward = 80 },
  -- 天数类
  { id = "day_3",        name = "坚持三天",      desc = "经营满 3 天",                icon = "day",    reward = 10 },
  { id = "day_7",        name = "一周老板",      desc = "经营满 7 天",                icon = "day",    reward = 30 },
  { id = "day_30",       name = "月度之星",      desc = "经营满 30 天",               icon = "day",    reward = 100 },
  -- 评分类
  { id = "rating_90",    name = "众口称赞",      desc = "单日好评率 ≥ 90%",           icon = "star",   reward = 20 },
  { id = "rating_100",   name = "零差评",        desc = "单日好评率保持 100%",        icon = "star",   reward = 50 },
  { id = "shop_5",       name = "五星餐厅",      desc = "门店评分达到 5.0",           icon = "star",   reward = 100 },
  -- 解锁类
  { id = "unlock_sauce",  name = "调味大师",     desc = "解锁全部 3 种酱料",          icon = "unlock", reward = 30 },
  { id = "unlock_menu",   name = "满汉全席",     desc = "解锁全部菜单",               icon = "unlock", reward = 30 },
  { id = "full_upgrade",  name = "顶级厨房",     desc = "任意升级项升到满级",          icon = "unlock", reward = 50 },
  -- 堂食类
  { id = "table_4",       name = "座无虚席",     desc = "拥有 4 张餐桌",              icon = "table",  reward = 30 },
  { id = "hire_all",      name = "全员到齐",     desc = "雇佣清洁员和服务员",         icon = "table",  reward = 30 },
  -- 完美类
  { id = "perfect_5",     name = "完美五连",     desc = "连续 5 单全完美",            icon = "perfect", reward = 20 },
  { id = "perfect_day",   name = "完美一天",     desc = "单日全部订单完美送达",       icon = "perfect", reward = 80 },
}

Achieve.LOOKUP = {}
for _, a in ipairs(Achieve.ALL) do Achieve.LOOKUP[a.id] = a end

function Achieve.isUnlocked(career, achId)
  return career.achievements and career.achievements[achId] == true
end

function Achieve.unlock(career, achId)
  if Achieve.isUnlocked(career, achId) then return false end
  career.achievements = career.achievements or {}
  career.achievements[achId] = true
  local def = Achieve.LOOKUP[achId]
  if def and def.reward > 0 then
    career.walletTips = (career.walletTips or 0) + def.reward
    career.totalTips  = (career.totalTips  or 0) + def.reward
  end
  Career.save(career)
  return true
end

function Achieve.getProgress(career)
  local total = #Achieve.ALL
  local done = 0
  if career.achievements then
    for _ in pairs(career.achievements) do done = done + 1 end
  end
  return done, total
end

-- Check all conditions against current career + this session's result
function Achieve.check(gs, settleResult)
  local c = gs.career
  local newly = {}

  local function tryUnlock(id)
    if Achieve.unlock(c, id) then table.insert(newly, id) end
  end

  -- Serve milestones (career total)
  local ts = c.totalServed or 0
  if ts >= 1   then tryUnlock("serve_1")   end
  if ts >= 10  then tryUnlock("serve_10")  end
  if ts >= 50  then tryUnlock("serve_50")  end
  if ts >= 100 then tryUnlock("serve_100") end
  if ts >= 500 then tryUnlock("serve_500") end

  -- Combo (session best)
  local mc = gs.maxCombo or 0
  if mc >= 5  then tryUnlock("combo_5")  end
  if mc >= 10 then tryUnlock("combo_10") end
  if mc >= 20 then tryUnlock("combo_20") end

  -- Earnings
  if settleResult then
    if settleResult.totalCoins >= 100 then tryUnlock("earn_100") end
    if settleResult.totalCoins >= 300 then tryUnlock("earn_300") end
    if settleResult.totalCoins >= 500 then tryUnlock("earn_500") end
  end
  if (c.totalTips or 0) >= 1000 then tryUnlock("total_1000") end

  -- Days
  local d = c.dayCount or 0
  if d >= 3  then tryUnlock("day_3")  end
  if d >= 7  then tryUnlock("day_7")  end
  if d >= 30 then tryUnlock("day_30") end

  -- Rating (today)
  if gs.rating >= 90  then tryUnlock("rating_90")  end
  if gs.rating >= 100 then tryUnlock("rating_100") end
  if (c.shopRating or 0) >= 5.0 then tryUnlock("shop_5") end

  -- Unlocks
  local sauceCount = c.unlockedSauces and #c.unlockedSauces or 0
  if sauceCount >= 3 then tryUnlock("unlock_sauce") end
  local recipeCount = c.unlockedRecipes and #c.unlockedRecipes or 0
  if recipeCount >= #Recipes.ALL then tryUnlock("unlock_menu") end

  local maxedAny = false
  if c.upgrades then
    for uid, lv in pairs(c.upgrades) do
      local def = Config.UPGRADES[uid]
      if def and lv >= #def.costs then maxedAny = true; break end
    end
  end
  if maxedAny then tryUnlock("full_upgrade") end

  -- Dining
  if (c.upgTableCount or 1) >= 5 then tryUnlock("table_4") end
  if c.upgCleaner and c.upgWaiter then tryUnlock("hire_all") end

  -- Perfect streak (session)
  if (gs.perfectStreak or 0) >= 5 then tryUnlock("perfect_5") end
  if gs.totalServed > 0 and gs.rating >= 100 then tryUnlock("perfect_day") end

  return newly
end

------------------------------------------------------------
-- 10b. TUTORIAL  —  新手引导
------------------------------------------------------------
local Tutorial = {}

Tutorial.STEPS = {
  { text = "欢迎来到手忙脚乱快餐店！\n让我们来完成第一份订单",         target = nil,     action = "tap" },
  { text = "上方是顾客订单\n看看他们需要什么食材",                     target = "orders", action = "tap" },
  { text = "点击「面包」工位\n取一个面包放到托盘",                     target = "bun",    action = "wait_tray", waitItem = "bun" },
  { text = "点击「烤肉」工位\n开始烤一块肉饼",                        target = "patty",  action = "wait_tray", waitItem = "patty" },
  { text = "太棒了！托盘上的食材匹配了订单\n点击「出单」交给顾客",      target = "serve",  action = "wait_serve" },
  { text = "完美！你完成了第一单！",                                   target = nil,      action = "tap" },
  { text = "注意右上角的「好评率」\n它代表顾客的满意度",                target = "rating", action = "tap" },
  { text = "快速完成订单 → 好评率上升\n订单超时或清空托盘 → 好评率下降", target = nil,     action = "tap" },
  { text = "每天结束后，好评率会影响\n你的「门店评分」（1~5分）",        target = nil,     action = "tap" },
  { text = "门店评分越高，明天来的顾客越多\n赚得也越多！",              target = nil,      action = "tap" },
  { text = "赚到的金币可以升级厨房、\n解锁菜单、推广门店",             target = nil,      action = "tap" },
  { text = "好了，开始营业吧！加油！",                                 target = nil,      action = "tap" },
}

function Tutorial.new()
  return { active = false, step = 0, waitItem = nil, waitServe = false, completed = false }
end

function Tutorial.shouldStart(career)
  return ((career.dayCount or 0) + 1) == 1
end

function Tutorial.start(tut, gs)
  tut.active = true; tut.step = 0; gs.tutorialMode = true
  local r = recipeFindById("burger")
  gs.orderSeq = gs.orderSeq + 1
  local o = { id = gs.orderSeq, recipe = r, timeLeft = 60, totalTime = 60, dineIn = false }
  table.insert(gs.orders, o); return o
end

function Tutorial.advance(tut)
  tut.step = tut.step + 1
  if tut.step > #Tutorial.STEPS then tut.active = false; tut.completed = true; return nil end
  local s = Tutorial.STEPS[tut.step]
  if s.action == "wait_tray"  then tut.waitItem  = s.waitItem end
  if s.action == "wait_serve" then tut.waitServe = true       end
  return s
end

function Tutorial.checkProgress(tut, gs)
  if not tut.active then return false end
  local s = Tutorial.STEPS[tut.step]; if not s then return false end
  if s.action == "wait_tray" and tut.waitItem then
    for _, it in ipairs(gs.tray) do if it == tut.waitItem then tut.waitItem = nil; return true end end
  end
  if s.action == "wait_serve" and tut.waitServe and gs.totalServed > 0 then
    tut.waitServe = false; return true
  end
  return false
end

function Tutorial.getCurrent(tut)
  if not tut.active or tut.step < 1 or tut.step > #Tutorial.STEPS then return nil end
  return Tutorial.STEPS[tut.step]
end

------------------------------------------------------------
-- 11. ADS  —  广告系统
------------------------------------------------------------
local Ads = {}

function Ads.new()
  return {
    interstitialCount = 0,   -- 今日已播插屏次数
    rewardedCount     = 0,   -- 今日已播激励视频次数
    daysSinceReset    = 0,   -- 上次重置的天数
    gamesPlayed       = 0,   -- 本日已玩局数（用于插屏间隔）
    extraTimeUsed     = false,
    rescueUsed        = false,
    doubleUsed        = false,
    promoUsed         = false,
    bannerVisible     = false,
    bannerScreen      = nil,
  }
end

local ads = Ads.new()

function Ads.onDayStart(dayCount)
  if ads.daysSinceReset ~= dayCount then
    ads.interstitialCount = 0
    ads.rewardedCount = 0
    ads.gamesPlayed = 0
    ads.extraTimeUsed = false
    ads.rescueUsed = false
    ads.doubleUsed = false
    ads.promoUsed = false
    ads.daysSinceReset = dayCount
  end
  ads.gamesPlayed = ads.gamesPlayed + 1
end

function Ads.shouldShowInterstitial(dayCount)
  if dayCount <= Config.ADS.NEWBIE_SHIELD_DAYS then return false end
  if ads.interstitialCount >= Config.ADS.INTERSTITIAL_DAILY_CAP then return false end
  return (ads.gamesPlayed % Config.ADS.INTERSTITIAL_INTERVAL) == 0
end

function Ads.showInterstitial(placement, callback)
  ads.interstitialCount = ads.interstitialCount + 1
  log:Write(LOG_INFO, "AD:Interstitial #" .. ads.interstitialCount .. " at " .. placement)
  -- UrhoX SDK: call native interstitial, invoke callback on close
  if callback then callback() end
end

function Ads.canShowRewarded()
  return ads.rewardedCount < Config.ADS.REWARDED_DAILY_CAP
end

function Ads.showRewardedVideo(placement, onReward, onSkip)
  if not Ads.canShowRewarded() then
    log:Write(LOG_INFO, "AD:Rewarded BLOCKED (daily cap " .. ads.rewardedCount .. "/" .. Config.ADS.REWARDED_DAILY_CAP .. ")")
    if onSkip then onSkip() end
    return false
  end
  ads.rewardedCount = ads.rewardedCount + 1
  log:Write(LOG_INFO, "AD:Rewarded #" .. ads.rewardedCount .. "/" .. Config.ADS.REWARDED_DAILY_CAP .. " at " .. placement)
  -- UrhoX SDK: call native rewarded video
  -- On success: onReward()   On skip/fail: onSkip()
  if onReward then onReward() end
  return true
end

-- Banner control
function Ads.showBanner(screenName)
  local allowed = false
  for _, s in ipairs(Config.ADS.BANNER_SCREENS) do
    if s == screenName then allowed = true; break end
  end
  if allowed then
    ads.bannerVisible = true; ads.bannerScreen = screenName
    log:Write(LOG_DEBUG, "AD:Banner ON [" .. screenName .. "]")
  end
end

function Ads.hideBanner()
  if ads.bannerVisible then
    ads.bannerVisible = false; ads.bannerScreen = nil
    log:Write(LOG_DEBUG, "AD:Banner OFF")
  end
end

-- === 6 Rewarded Video placements ===

-- [R1] 结算翻倍（每局限 1 次）
function Ads.canOfferDouble() return not ads.doubleUsed and Ads.canShowRewarded() end

function Ads.offerDoubleCoins(settleResult, gs)
  if ads.doubleUsed then return false end
  ads.doubleUsed = true
  return Ads.showRewardedVideo("settle_double", function()
    local bonus = settleResult.totalCoins
    gs.career.walletTips = gs.career.walletTips + bonus
    gs.career.totalTips  = gs.career.totalTips  + bonus
    settleResult.totalCoins = settleResult.totalCoins * Config.ADS.REWARDED_DOUBLE_MULT
    settleResult.adDoubled = true
    Career.save(gs.career)
    log:Write(LOG_INFO, "AD:Reward doubleCoins +" .. bonus)
  end, function()
    log:Write(LOG_INFO, "AD:Skip doubleCoins")
  end)
end

-- [R2] 加时 30 秒（每天限 1 次）
function Ads.canOfferExtra() return not ads.extraTimeUsed and Ads.canShowRewarded() end

function Ads.offerExtraTime(gs)
  if ads.extraTimeUsed then return false end
  ads.extraTimeUsed = true
  return Ads.showRewardedVideo("extra_time", function()
    gs.gameTime = gs.gameTime - Config.ADS.REWARDED_EXTRA_TIME
    if gs.gameTime < 0 then gs.gameTime = 0 end
    log:Write(LOG_INFO, "AD:Reward extraTime -" .. Config.ADS.REWARDED_EXTRA_TIME .. "s")
  end, nil)
end

-- [R3] 评分急救（每天限 1 次）
function Ads.canOfferRescue(gs)
  return gs.chaosMode and gs.chaosLeft > 4.0 and not ads.rescueUsed and Ads.canShowRewarded()
end

function Ads.offerRatingRescue(gs)
  if ads.rescueUsed then return false end
  ads.rescueUsed = true
  return Ads.showRewardedVideo("rating_rescue", function()
    gs.rating = Config.ADS.REWARDED_RESCUE_RATING
    gs.chaosMode = false; gs.chaosLeft = 0
    log:Write(LOG_INFO, "AD:Reward ratingRescue → " .. gs.rating)
  end, nil)
end

-- [R4] 免费推广（每天限 1 次）
function Ads.canOfferPromo() return not ads.promoUsed and Ads.canShowRewarded() end

function Ads.offerFreePromo(gs)
  if ads.promoUsed then return false end
  ads.promoUsed = true
  return Ads.showRewardedVideo("free_promo", function()
    local cur = gs.career.shopRating or 3.0
    local boost = math.min(Config.ADS.REWARDED_FREE_PROMO, 5.0 - cur)
    gs.career.shopRating = math.floor((cur + boost) * 10 + 0.5) / 10
    Career.save(gs.career)
    log:Write(LOG_INFO, "AD:Reward freePromo +" .. boost)
  end, nil)
end

-- Check if extra-time prompt should appear (last 10s)
function Ads.shouldPromptExtraTime(gs)
  if not Ads.canOfferExtra() then return false end
  local remaining = Config.DAY_DURATION - gs.gameTime
  return remaining <= 10 and remaining > 0
end

-- Remaining rewarded quota today
function Ads.getRemainingRewarded()
  return math.max(0, Config.ADS.REWARDED_DAILY_CAP - ads.rewardedCount)
end

------------------------------------------------------------
-- 12. UI  —  渲染抽象层 (NanoVG / Urho2D stub)
------------------------------------------------------------
local UI = {}

UI.Colors = {
  bg      = {0.98, 0.96, 0.93, 1.0},
  primary = {0.96, 0.65, 0.14, 1.0},
  text    = {0.36, 0.24, 0.12, 1.0},
  textDim = {0.60, 0.50, 0.38, 1.0},
  white   = {1, 1, 1, 1},
  green   = {0.20, 0.78, 0.35, 1.0},
  red     = {1.0, 0.23, 0.19, 1.0},
  teal    = {0.20, 0.65, 0.55, 1.0},
  amber   = {0.85, 0.62, 0.10, 1.0},
  cardBg  = {1, 1, 1, 0.65},
}

local textures = {}
local feedbacks = {}
local bannerText, bannerTimer = nil, 0

local function loadTex(p) if textures[p] then return textures[p] end; local t = cache:GetResource("Texture2D", p); textures[p] = t; return t end

function UI.init()
  for _, ingr in pairs(Recipes.INGREDIENTS) do loadTex(ingr.img) end
  loadTex(Recipes.COOK_IMGS.raw); loadTex(Recipes.COOK_IMGS.cooked)
end

function UI.showMenu(gs)     log:Write(LOG_INFO, "UI:Menu Day=" .. ((gs.career.dayCount or 0)+1)) end
function UI.showGame(gs)     log:Write(LOG_INFO, "UI:Game") end
function UI.showSettle(r,gs) log:Write(LOG_INFO, string.format("UI:Settle d%d +%d SR=%.1f %s", r.dayN, r.totalCoins, r.shopRating, r.trafficText)) end
function UI.showUpgrade(gs)  log:Write(LOG_INFO, "UI:Upgrade wallet=" .. (gs.career.walletTips or 0)) end
function UI.showPause(gs)    log:Write(LOG_INFO, "UI:Paused") end
function UI.hidePause()      log:Write(LOG_INFO, "UI:Resume") end
function UI.updateHUD(gs)      end
function UI.renderTray(gs)     end
function UI.updateStations(gs) end
function UI.updateOrders(gs)   end
function UI.updateDining(gs)   end

function UI.showFeedback(text, style)
  table.insert(feedbacks, { text = text, style = style, timer = 1.5 })
end

function UI.showDayBanner(dayN, cb)
  bannerText = "第 " .. dayN .. " 天"; bannerTimer = 2.0; if cb then cb() end
end

function UI.showPhaseBanner(phase)
  local t = { early = "早客时段", lunch = "午餐时段！", rush = "高峰冲刺  x2 金币" }
  bannerText = t[phase] or ""; bannerTimer = 1.5
end

function UI.addOrderCard(o, gs)
  log:Write(LOG_DEBUG, "Order:" .. (Recipes.NAMES[o.recipe.id] or o.recipe.id) .. " " .. (o.dineIn and "[堂]" or "[外]"))
end

function UI.showTutorialStep(s) log:Write(LOG_INFO, "Tut:" .. s.text:gsub("\n"," ")) end
function UI.hideTutorial()      log:Write(LOG_INFO, "Tut:Done") end

-- Achievement UI stubs
function UI.showAchievementPopup(achId)
  local def = Achieve.LOOKUP[achId]
  if def then
    local rw = def.reward > 0 and ("  +" .. def.reward .. "金币") or ""
    log:Write(LOG_INFO, "UI:Achievement [" .. def.name .. "] " .. def.desc .. rw)
  end
end

function UI.showAchievementList(career)
  local done, total = Achieve.getProgress(career)
  log:Write(LOG_INFO, "UI:AchievementList " .. done .. "/" .. total)
end

-- Ad UI stubs
function UI.showDoubleCoinsBtn()   log:Write(LOG_INFO, "UI:ShowBtn [看广告翻倍金币]") end
function UI.showExtraTimeOffer()   log:Write(LOG_INFO, "UI:ShowBtn [看广告加时30秒]") end
function UI.showRescueOffer()      log:Write(LOG_INFO, "UI:ShowBtn [看广告恢复好评率]") end
function UI.showFreePromoBtn()     log:Write(LOG_INFO, "UI:ShowBtn [看广告免费推广]") end

function UI.update(dt)
  for i = #feedbacks, 1, -1 do
    feedbacks[i].timer = feedbacks[i].timer - dt
    if feedbacks[i].timer <= 0 then table.remove(feedbacks, i) end
  end
  if bannerTimer > 0 then bannerTimer = bannerTimer - dt; if bannerTimer <= 0 then bannerText = nil end end
end

------------------------------------------------------------
-- 12. MAIN  —  入口 + 主循环 + 输入
------------------------------------------------------------
local gs       = nil
local tut      = nil
local screen   = "menu"

-- === Lifecycle ===

function Start()
  math.randomseed(os.time())
  gs = State.new(); tut = Tutorial.new()
  UI.init(); showMenu()
end

function Update(timeStep)
  if screen == "game" and gs.phase == "playing" then tickGame(timeStep) end
  UI.update(timeStep)
end

function Stop()
  Career.save(gs.career)
end

-- === Screens ===

function showMenu()
  screen = "menu"; gs = State.new(); gs.phase = "menu"
  Ads.hideBanner(); Ads.showBanner("menu")
  UI.showMenu(gs)
end

function startGame()
  gs = State.new(); gs.phase = "playing"
  Upgrades.apply(gs); Dining.initTables(gs); screen = "game"
  local dayN = (gs.career.dayCount or 0) + 1
  Ads.onDayStart(dayN)
  Ads.hideBanner()  -- no banner during gameplay
  UI.showGame(gs)
  UI.showDayBanner(dayN, function()
    if Tutorial.shouldStart(gs.career) and not tut.completed then
      local o = Tutorial.start(tut, gs); UI.addOrderCard(o, gs)
      local s = Tutorial.advance(tut); if s then UI.showTutorialStep(s) end
    end
  end)
end

function showSettle(result)
  screen = "settle"
  -- Check achievements
  local newAch = Achieve.check(gs, result)
  for _, achId in ipairs(newAch) do
    UI.showAchievementPopup(achId)
  end
  result.newAchievements = newAch
  Ads.showBanner("settle")
  UI.showSettle(result, gs)
  local dayN = gs.career.dayCount or 1
  if Ads.shouldShowInterstitial(dayN) then
    Ads.showInterstitial("post_settle")
  end
end

function showUpgradeShop()
  screen = "upgrade"; gs.career = Career.load()
  Ads.hideBanner(); Ads.showBanner("upgrade")
  UI.showUpgrade(gs)
end

-- === Game Tick ===

function tickGame(dt)
  if gs.phase ~= "playing" then return end
  if not gs.tutorialMode then gs.gameTime = gs.gameTime + dt end

  if gs.gameTime >= Config.DAY_DURATION then
    gs.phase = "settle"; showSettle(Settlement.endDay(gs)); return
  end

  local np = State.getPhase(gs)
  if np ~= gs.currentPhase then
    gs.currentPhase = np; UI.showPhaseBanner(np)
    if np == "rush" then gs.rushHour.active = true end
  end

  for k, v in pairs(gs.cooldowns) do if v > 0 then gs.cooldowns[k] = math.max(0, v - dt) end end
  for k, v in pairs(gs.sauceCooldowns) do if v > 0 then gs.sauceCooldowns[k] = math.max(0, v - dt) end end

  -- [R3] Rating rescue offer when chaos starts
  if gs.chaosMode then
    if Ads.canOfferRescue(gs) then
      gs.phase = "paused"
      UI.showRescueOffer()
    end
    gs.chaosLeft = gs.chaosLeft - dt
    if gs.chaosLeft <= 0 then gs.chaosMode = false; gs.rating = 30 end
  end
  if gs.jamStation then gs.jamLeft = gs.jamLeft - dt; if gs.jamLeft <= 0 then gs.jamStation = nil end end

  -- [R2] Extra time offer in last 10 seconds
  if Ads.shouldPromptExtraTime(gs) then
    UI.showExtraTimeOffer()
  end


  if not gs.tutorialMode then
    gs.nextOrderIn = gs.nextOrderIn - dt
    if gs.nextOrderIn <= 0 and #gs.orders < State.getEffectiveMaxOrders(gs) then
      UI.addOrderCard(Orders.spawn(gs), gs)
      gs.nextOrderIn = State.calcSpawnInterval(gs) + (math.random() - 0.5) * 0.4
    end
  end

  Orders.tick(gs, dt)
  Cooking.tickPatty(gs, dt)
  Cooking.tickDrink(gs, dt)
  Dining.tick(gs, dt)

  UI.updateHUD(gs); UI.updateStations(gs); UI.updateOrders(gs); UI.updateDining(gs)

  if gs.tutorialMode and tut.active and Tutorial.checkProgress(tut, gs) then
    local s = Tutorial.advance(tut)
    if s then UI.showTutorialStep(s) else gs.tutorialMode = false; UI.hideTutorial(); UI.showPhaseBanner("early") end
  end
end

-- === Input Handlers ===

function onTapStation(sid)
  if gs.phase ~= "playing" or gs.jamStation == sid then return end
  if sid == "patty" then
    local r = Cooking.tapPatty(gs)
    if r == "tray_full" then UI.showFeedback("托盘满了！先清空","error")
    elseif r:find("collected") then
      UI.showFeedback(r:find("perfect") and "完美！" or "不错！","good")
      Orders.checkMatch(gs); UI.renderTray(gs)
    elseif r == "cooking" then UI.showFeedback("正在烤...","info") end
    return
  end
  if sid == "drink" then Cooking.tapDrinkStart(gs); return end
  local r = Cooking.tapSimple(gs, sid)
  if r == "tray_full" then UI.showFeedback("托盘满了！先清空","error")
  elseif r == "cooldown" then UI.showFeedback("还没准备好！","info")
  else Orders.checkMatch(gs); UI.renderTray(gs) end
end

function onDrinkRelease()
  local r = Cooking.tapDrinkStop(gs)
  if r then
    if r == "perfect" then UI.showFeedback("完美倒杯！","perfect")
    elseif r == "overflow" then UI.showFeedback("溢出了！","error") end
    Orders.checkMatch(gs); UI.renderTray(gs)
  end
end

function onServe()
  if not gs.matchId or gs.phase ~= "playing" then return end
  local order = Orders.removeById(gs, gs.matchId); if not order then return end
  local ratio = order.timeLeft / order.totalTime
  local allP = true
  for _, q in ipairs(gs.trayQuality) do if q ~= "perfect" then allP = false; break end end
  local perf = ratio >= 0.5 and allP
  local sb = perf and 1.8 or (allP and 1.3 or (ratio >= 0.2 and 1.0 or 0.8))
  local cm = State.getComboMult(gs)
  local em = gs.rushHour.active and Config.RUSH_COIN_MULT or 1
  local pts = math.floor(order.recipe.price * sb * cm * em + 0.5)

  gs.coins = gs.coins + pts; gs.combo = gs.combo + 1
  if gs.combo > gs.maxCombo then gs.maxCombo = gs.combo end
  gs.totalServed = gs.totalServed + 1

  if perf then
    gs.perfectStreak = gs.perfectStreak + 1
    State.addRating(gs, Config.RATING_PERFECT_GAIN)
    if gs.perfectStreak == 5 then State.addRating(gs, Config.RATING_STREAK_GAIN); UI.showFeedback("完美五连！好评率↑","perfect") end
  else
    gs.perfectStreak = 0; if ratio < 0.2 then State.deductRating(gs, Config.RATING_CLOSE) end
  end
  local lb = perf and "完美！" or (allP and "不错！" or (ratio >= 0.2 and "不错！" or "险过！"))
  UI.showFeedback(lb .. "  +" .. pts .. "金币", perf and "perfect" or "good")

  if order.dineIn then Dining.seatCustomer(gs, order.recipe.price) end
  gs.tray = {}; gs.trayQuality = {}; gs.matchId = nil; UI.renderTray(gs)

  if not gs.jamStation and gs.gameTime > 20 and math.random() < Config.JAM_CHANCE then
    local st = {"bun","patty","topping","drink"}
    gs.jamStation = st[math.random(#st)]; gs.jamLeft = Config.JAM_DURATION
    UI.showFeedback(gs.jamStation .. "工位卡住！","error")
  end

  if gs.tutorialMode and tut.active and Tutorial.checkProgress(tut, gs) then
    local s = Tutorial.advance(tut)
    if s then UI.showTutorialStep(s) else gs.tutorialMode = false; UI.hideTutorial(); UI.showPhaseBanner("early") end
  end
end

function onClearTray()
  if #gs.tray == 0 then return end
  gs.tray = {}; gs.trayQuality = {}; gs.matchId = nil
  gs.combo = math.max(0, gs.combo - (gs.upgComboShield or 0))
  State.deductRating(gs, Config.RATING_CLEAR_TRAY); UI.renderTray(gs)
  UI.showFeedback("托盘已清空  −连击  −好评率","warning")
end

function onPause()   gs.phase = "paused";  UI.showPause(gs)  end
function onResume()  gs.phase = "playing"; UI.hidePause()     end
function onTableClean(tid) Dining.clean(gs, tid) end

function onTutorialTap()
  if tut.active then
    local s = Tutorial.getCurrent(tut)
    if s and s.action == "tap" then
      local ns = Tutorial.advance(tut)
      if ns then UI.showTutorialStep(ns)
      else gs.tutorialMode = false; UI.hideTutorial(); UI.showPhaseBanner("early") end
    end
  end
end

function onBuyUpgrade(uid)  if Upgrades.buy(gs, uid) then UI.showUpgrade(gs) end end
function onBuyTable()       if Upgrades.buyTable(gs)  then UI.showUpgrade(gs) end end
function onBuyCleaner()     if Upgrades.buyCleaner(gs) then UI.showUpgrade(gs) end end
function onBuyWaiter()      if Upgrades.buyWaiter(gs) then UI.showUpgrade(gs) end end
function onBuyPromo(pid)    if Upgrades.buyPromo(gs, pid) then UI.showUpgrade(gs) end end
function onUnlockRecipe(rid) if Upgrades.unlockRecipe(gs, rid) then UI.showUpgrade(gs) end end
function onUnlockSauce(sid)  if Upgrades.unlockSauce(gs, sid) then UI.showUpgrade(gs) end end

function onNewGame()
  Career.reset(); tut = Tutorial.new(); ads = Ads.new()
  showMenu()
end

function onShowAchievements()
  UI.showAchievementList(gs.career)
end

-- === Ad Input Handlers ===

function onAdDoubleCoins(settleResult)
  Ads.offerDoubleCoins(settleResult, gs)
  UI.showSettle(settleResult, gs)
end

function onAdExtraTime()
  Ads.offerExtraTime(gs)
  gs.phase = "playing"
end

function onAdRatingRescue()
  Ads.offerRatingRescue(gs)
  gs.phase = "playing"
end

function onAdFreePromo()
  Ads.offerFreePromo(gs)
  UI.showUpgrade(gs)
end

