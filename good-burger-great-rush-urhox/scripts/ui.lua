-- UI rendering layer (UrhoX / NanoVG / Urho2D)
-- Abstracts all visual rendering; swap this module for different renderers

local Config  = require("scripts/config")
local Recipes = require("scripts/recipes")

local UI = {}

-- Color palette
UI.Colors = {
  bg         = {0.98, 0.96, 0.93, 1.0},
  primary    = {0.96, 0.65, 0.14, 1.0},  -- amber/gold
  text       = {0.36, 0.24, 0.12, 1.0},
  textDim    = {0.60, 0.50, 0.38, 1.0},
  white      = {1, 1, 1, 1},
  green      = {0.20, 0.78, 0.35, 1.0},
  red        = {1.0, 0.23, 0.19, 1.0},
  teal       = {0.20, 0.65, 0.55, 1.0},
  amber      = {0.85, 0.62, 0.10, 1.0},
  cardBg     = {1, 1, 1, 0.65},
}

-- Texture cache
local textures = {}

local function loadTexture(path)
  if textures[path] then return textures[path] end
  local tex = cache:GetResource("Texture2D", path)
  textures[path] = tex
  return tex
end

-- Feedback queue
local feedbacks = {}
local bannerText = nil
local bannerTimer = 0

--------------------------------------------------------------
-- Init
--------------------------------------------------------------
function UI.init()
  -- Pre-load ingredient textures
  for _, ingr in pairs(Recipes.INGREDIENTS) do
    loadTexture(ingr.img)
  end
  loadTexture(Recipes.COOK_IMGS.raw)
  loadTexture(Recipes.COOK_IMGS.cooked)
end

--------------------------------------------------------------
-- Screen renderers (stubs for UrhoX NanoVG implementation)
--------------------------------------------------------------

function UI.showMenu(gs)
  -- Render menu screen with title, best score, start button, new game button
  local career = gs.career
  local best = career.bestDayScore or 0
  local nextDay = (career.dayCount or 0) + 1
  -- In UrhoX: use NanoVG to draw menu UI
  log:Write(LOG_INFO, "UI: Show Menu - Day " .. nextDay .. " Best: " .. best)
end

function UI.showGame(gs)
  log:Write(LOG_INFO, "UI: Show Game")
end

function UI.showSettle(result, gs)
  log:Write(LOG_INFO, string.format(
    "UI: Settlement Day %d - Earned %d coins, Rating %.1f, Traffic: %s",
    result.dayN, result.totalCoins, result.shopRating, result.trafficText
  ))
end

function UI.showUpgrade(gs)
  log:Write(LOG_INFO, "UI: Upgrade Shop - Wallet: " .. (gs.career.walletTips or 0))
end

function UI.showPause(gs)
  log:Write(LOG_INFO, "UI: Paused")
end

function UI.hidePause()
  log:Write(LOG_INFO, "UI: Resumed")
end

--------------------------------------------------------------
-- HUD
--------------------------------------------------------------
function UI.updateHUD(gs)
  -- Coins, combo, time, rating display
  -- In UrhoX: update NanoVG text elements
end

function UI.renderTray(gs)
  -- Draw tray items
end

function UI.updateStations(gs)
  -- Update patty cook progress, drink fill meter, cooldown bars
end

function UI.updateOrders(gs)
  -- Update order timer bars
end

function UI.updateDining(gs)
  -- Update dining area NPC animations, dirty tables
end

--------------------------------------------------------------
-- Feedback / Banners
--------------------------------------------------------------
function UI.showFeedback(text, style)
  table.insert(feedbacks, { text = text, style = style, timer = 1.5 })
end

function UI.showDayBanner(dayN, onDone)
  bannerText = "第 " .. dayN .. " 天"
  bannerTimer = 2.0
  -- Schedule callback after banner fades
  if onDone then
    -- In UrhoX: use DelayedCall or coroutine
    onDone()
  end
end

function UI.showPhaseBanner(phase)
  local texts = {
    early = "早客时段",
    lunch = "午餐时段！",
    rush  = "高峰冲刺  x2 金币",
  }
  bannerText = texts[phase] or ""
  bannerTimer = 1.5
end

--------------------------------------------------------------
-- Order cards
--------------------------------------------------------------
function UI.addOrderCard(order, gs)
  local name = Recipes.NAMES[order.recipe.id] or order.recipe.id
  local tag = order.dineIn and "堂" or "外"
  log:Write(LOG_DEBUG, "Order: " .. name .. " [" .. tag .. "] " .. order.recipe.price .. "金币")
end

--------------------------------------------------------------
-- Tutorial
--------------------------------------------------------------
function UI.showTutorialStep(step)
  log:Write(LOG_INFO, "Tutorial: " .. step.text:gsub("\n", " "))
end

function UI.hideTutorial()
  log:Write(LOG_INFO, "Tutorial: Complete")
end

--------------------------------------------------------------
-- Update (called every frame)
--------------------------------------------------------------
function UI.update(dt)
  -- Tick feedback timers
  for i = #feedbacks, 1, -1 do
    feedbacks[i].timer = feedbacks[i].timer - dt
    if feedbacks[i].timer <= 0 then
      table.remove(feedbacks, i)
    end
  end

  -- Tick banner
  if bannerTimer > 0 then
    bannerTimer = bannerTimer - dt
    if bannerTimer <= 0 then bannerText = nil end
  end

  -- In UrhoX: NanoVG draw calls would go here
  -- nvgBeginFrame(...)
  -- Draw all UI elements based on current screen state
  -- nvgEndFrame(...)
end

return UI
