-- Career / save system (persisted between sessions)
local json = require("json") -- UrhoX built-in JSON

local Career = {}
Career.__index = Career

local SAVE_KEY = "gbgr_career"

local function defaults()
  return {
    dayCount      = 0,
    walletTips    = 0,
    totalTips     = 0,
    bestDayScore  = 0,
    totalServed   = 0,
    bestCombo     = 0,
    upgrades = {
      grillSpeed   = 0,
      orderTimer   = 0,
      drinkUpgrade = 0,
      bunStorage   = 0,
      comboShield  = 0,
      ratingShield = 0,
    },
    unlockedRecipes = {"burger", "cburgr", "drink", "snack"},
    unlockedSauces  = {},
    upgTableCount   = 1,
    upgCleaner      = false,
    upgWaiter       = false,
    shopRating      = 3.0,
  }
end

function Career.load()
  local ok, raw = pcall(function()
    return fileSystem:ReadAllText(SAVE_KEY .. ".json")
  end)
  if ok and raw and #raw > 0 then
    local stored = json.decode(raw)
    if stored then
      local def = defaults()
      -- Merge defaults with stored data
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
  return defaults()
end

function Career.save(data)
  local raw = json.encode(data)
  pcall(function()
    fileSystem:WriteAllText(SAVE_KEY .. ".json", raw)
  end)
end

function Career.reset()
  pcall(function()
    fileSystem:Delete(SAVE_KEY .. ".json")
  end)
  return defaults()
end

function Career.hasRecipe(data, recipeId)
  for _, id in ipairs(data.unlockedRecipes) do
    if id == recipeId then return true end
  end
  return false
end

function Career.hasSauce(data, sauceId)
  for _, id in ipairs(data.unlockedSauces) do
    if id == sauceId then return true end
  end
  return false
end

return Career
