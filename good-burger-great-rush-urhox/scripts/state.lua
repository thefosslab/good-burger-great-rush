-- Game state management
local Career  = require("scripts/career")
local Config  = require("scripts/config")

local State = {}

function State.new()
  local s = {
    phase        = "menu",  -- menu | playing | paused | settle
    coins        = 0,
    combo        = 0,
    maxCombo     = 0,
    rating       = 100,
    gameTime     = 0,
    currentPhase = "early",  -- early | lunch | rush

    orders       = {},
    tray         = {},
    trayQuality  = {},
    matchId      = nil,

    -- Station state
    pattySlots   = {nil},  -- each: {phase, elapsed} or nil
    drinkState   = { filling = false, fillLevel = 0, autoMode = false },
    bunStorage   = { stored = 0, max = 1 },
    toppingStorage = { stored = 0, max = 1 },

    -- Dining
    tables       = {},
    diningTips   = 0,

    -- Cooldowns (seconds)
    cooldowns      = { bun = 0, topping = 0 },
    sauceCooldowns = {},

    -- Jam
    jamStation = nil,
    jamLeft    = 0,

    -- Rush hour
    rushHour   = { active = false },
    chaosMode  = false,
    chaosLeft  = 0,

    -- Spawning
    nextOrderIn  = 0.5,
    orderSeq     = 0,
    totalServed  = 0,
    perfectStreak = 0,

    -- Tutorial
    tutorialMode = false,

    -- Career reference
    career = Career.load(),

    -- Upgrade runtime values
    upgOrderTimer       = 1.0,
    upgComboShield      = 0,
    upgRatingShield     = Config.RATING_ORDER_LOST,
    upgGrillSlots       = 1,
    upgGrillPerfectBonus = 0,
    upgGrillSpeedMult   = 1.0,
    upgDrinkPerfectWiden = 0,
    upgDrinkSpeedMult   = 1.0,
    upgDrinkAuto        = false,
    upgBunStorage       = 1,
  }
  return s
end

function State.getPhase(s)
  if s.gameTime >= Config.PHASE_RUSH then return "rush" end
  if s.gameTime >= Config.PHASE_LUNCH then return "lunch" end
  return "early"
end

function State.getComboMult(s)
  local mult = 1.0
  for _, tier in ipairs(Config.COMBO_TIERS) do
    if s.combo >= tier.min then mult = tier.mult end
  end
  return mult
end

function State.getShopRatingMult(s)
  local sr = s.career.shopRating or 3.0
  return 0.25 + (sr - 1.0) * 0.3125
end

function State.getEffectiveMaxOrders(s)
  local mult = State.getShopRatingMult(s)
  local max = math.max(2, math.min(7, math.floor(Config.MAX_ORDERS * mult + 0.5)))
  local dayNum = (s.career.dayCount or 0) + 1
  if dayNum <= 1 then max = math.min(max, 3)
  elseif dayNum <= 2 then max = math.min(max, 4) end
  return max
end

function State.calcSpawnInterval(s)
  local phase = State.getPhase(s)
  local base
  if phase == "early" then base = Config.SPAWN_EARLY
  elseif phase == "lunch" then base = Config.SPAWN_LUNCH
  else base = Config.SPAWN_RUSH end

  local mult = State.getShopRatingMult(s)
  local adjusted = base / mult
  local dayNum = (s.career.dayCount or 0) + 1
  if dayNum <= 1 then adjusted = adjusted * 1.6
  elseif dayNum <= 2 then adjusted = adjusted * 1.3 end
  return math.max(Config.MIN_INTERVAL, adjusted)
end

function State.addRating(s, amount)
  if not s.chaosMode then
    s.rating = math.min(100, s.rating + amount)
  end
end

function State.deductRating(s, amount)
  s.rating = math.max(0, s.rating - amount)
  if s.rating <= 0 and not s.chaosMode then
    s.chaosMode = true
    s.chaosLeft = 5.0
  end
end

return State
