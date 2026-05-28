-- Cooking mechanics: patty state machine, drink filling
local Config = require("scripts/config")
local State  = require("scripts/state")

local Cooking = {}

-- Patty phases: nil → cooking → perfect → done → burnt → cleanup → nil
function Cooking.tickPatty(gs, dt)
  for i, slot in ipairs(gs.pattySlots) do
    if slot then
      slot.elapsed = slot.elapsed + dt

      local perfectStart = Config.PATTY_COOK    / gs.upgGrillSpeedMult
      local perfectEnd   = (Config.PATTY_PERFECT + gs.upgGrillPerfectBonus) / gs.upgGrillSpeedMult
      local doneEnd       = (Config.PATTY_DONE    + gs.upgGrillPerfectBonus) / gs.upgGrillSpeedMult
      local burntAt       = (Config.PATTY_BURNT   + gs.upgGrillPerfectBonus) / gs.upgGrillSpeedMult

      if slot.phase == "cleanup" then
        if slot.elapsed >= Config.PATTY_CLEANUP then
          gs.pattySlots[i] = nil
        end
      elseif slot.elapsed >= burntAt then
        slot.phase = "burnt"
        slot.elapsed = 0
        slot.phase = "cleanup"
        State.deductRating(gs, 1)
      elseif slot.elapsed >= doneEnd then
        slot.phase = "burnt"
      elseif slot.elapsed >= perfectEnd then
        slot.phase = "done"
      elseif slot.elapsed >= perfectStart then
        slot.phase = "perfect"
      end
    end
  end
end

-- Tap patty station: start cooking or collect
function Cooking.tapPatty(gs)
  -- Try to collect a ready patty first
  for i, slot in ipairs(gs.pattySlots) do
    if slot and (slot.phase == "perfect" or slot.phase == "done") then
      if #gs.tray >= Config.MAX_TRAY then return "tray_full" end
      local quality = (slot.phase == "perfect") and "perfect" or "normal"
      table.insert(gs.tray, "patty")
      table.insert(gs.trayQuality, quality)
      gs.pattySlots[i] = nil
      if quality == "perfect" then
        State.addRating(gs, Config.RATING_PERFECT_COOK)
      end
      return "collected_" .. quality
    end
  end

  -- Try to start cooking on empty slot
  for i, slot in ipairs(gs.pattySlots) do
    if not slot then
      gs.pattySlots[i] = { phase = "cooking", elapsed = 0 }
      return "cooking"
    end
  end

  return "busy"
end

-- Drink filling
function Cooking.tickDrink(gs, dt)
  local ds = gs.drinkState
  if ds.filling then
    ds.fillLevel = ds.fillLevel + Config.DRINK_FILL_SPEED * gs.upgDrinkSpeedMult * dt
    if ds.fillLevel >= 100 then
      ds.fillLevel = 0
      ds.filling = false
      State.deductRating(gs, 1)
      return "overflow"
    end
  end

  -- Auto mode
  if ds.autoMode and not ds.filling and ds.fillLevel == 0 then
    local loZone = Config.DRINK_PERFECT_LO - gs.upgDrinkPerfectWiden
    local hiZone = Config.DRINK_PERFECT_HI + gs.upgDrinkPerfectWiden
    -- Auto-fill handled in tap logic
  end

  return nil
end

function Cooking.tapDrinkStart(gs)
  local ds = gs.drinkState
  if ds.filling then return "already_filling" end
  if ds.fillLevel > 0 then return "has_level" end
  ds.filling = true
  return "started"
end

function Cooking.tapDrinkStop(gs)
  local ds = gs.drinkState
  if not ds.filling then return nil end
  ds.filling = false

  local level = ds.fillLevel
  local lo = Config.DRINK_PERFECT_LO - gs.upgDrinkPerfectWiden
  local hi = Config.DRINK_PERFECT_HI + gs.upgDrinkPerfectWiden

  if level >= lo and level <= hi then
    if #gs.tray >= Config.MAX_TRAY then
      ds.fillLevel = 0
      return "tray_full"
    end
    local quality = "perfect"
    table.insert(gs.tray, "drink")
    table.insert(gs.trayQuality, quality)
    State.addRating(gs, Config.RATING_PERFECT_COOK)
    ds.fillLevel = 0
    return "perfect"
  elseif level > hi then
    ds.fillLevel = 0
    return "overflow"
  else
    if #gs.tray >= Config.MAX_TRAY then
      ds.fillLevel = 0
      return "tray_full"
    end
    table.insert(gs.tray, "drink")
    table.insert(gs.trayQuality, "normal")
    ds.fillLevel = 0
    return "normal"
  end
end

-- Simple station tap (bun, topping, sauces)
function Cooking.tapSimpleStation(gs, stationId)
  if #gs.tray >= Config.MAX_TRAY then return "tray_full" end

  local cdKey = stationId
  local cd = gs.cooldowns[cdKey] or gs.sauceCooldowns[cdKey] or 0
  if cd > 0 then return "cooldown" end

  -- Bun with storage
  if stationId == "bun" then
    local bs = gs.bunStorage
    if bs.stored > 0 then
      bs.stored = bs.stored - 1
      table.insert(gs.tray, "bun")
      table.insert(gs.trayQuality, "perfect")
      State.addRating(gs, Config.RATING_PERFECT_COOK)
      gs.cooldowns.bun = Config.BUN_CD
      return "from_storage"
    end
    table.insert(gs.tray, "bun")
    table.insert(gs.trayQuality, "normal")
    gs.cooldowns.bun = Config.BUN_CD
    return "normal"
  end

  -- Topping
  if stationId == "topping" then
    table.insert(gs.tray, "topping")
    table.insert(gs.trayQuality, "normal")
    gs.cooldowns.topping = Config.TOPPING_CD
    return "normal"
  end

  -- Sauces
  if stationId == "ketchup" or stationId == "mayo" or stationId == "bbq" then
    table.insert(gs.tray, stationId)
    table.insert(gs.trayQuality, "normal")
    gs.sauceCooldowns[stationId] = Config.SAUCE_CD
    return "normal"
  end

  return "unknown"
end

return Cooking
