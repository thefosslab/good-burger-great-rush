-- Upgrade system: apply upgrades, buy upgrades, promotions
local Config  = require("scripts/config")
local Career  = require("scripts/career")

local Upgrades = {}

function Upgrades.apply(gs)
  local career = gs.career
  local upg = career.upgrades or {}

  -- Order timer
  local timerLv = upg.orderTimer or 0
  local timerFx = Config.UPGRADES.orderTimer.effects
  gs.upgOrderTimer = timerLv > 0 and timerFx[timerLv] or 1.0

  -- Combo shield
  local comboLv = upg.comboShield or 0
  local comboFx = Config.UPGRADES.comboShield.effects
  gs.upgComboShield = comboLv > 0 and comboFx[comboLv] or 0

  -- Rating shield
  local ratingLv = upg.ratingShield or 0
  local ratingFx = Config.UPGRADES.ratingShield.effects
  gs.upgRatingShield = ratingLv > 0 and ratingFx[ratingLv] or Config.RATING_ORDER_LOST

  -- Grill
  local grillLv = upg.grillSpeed or 0
  gs.upgGrillSlots = 1
  gs.upgGrillPerfectBonus = 0
  gs.upgGrillSpeedMult = 1.0
  if grillLv >= 1 then gs.upgGrillPerfectBonus = 0.5 end
  if grillLv >= 2 then gs.upgGrillSpeedMult = 1.3 end
  if grillLv >= 3 then gs.upgGrillSlots = 2 end

  -- Adjust patty slots
  while #gs.pattySlots < gs.upgGrillSlots do
    table.insert(gs.pattySlots, nil)
  end

  -- Drink
  local drinkLv = upg.drinkUpgrade or 0
  gs.upgDrinkPerfectWiden = 0
  gs.upgDrinkSpeedMult = 1.0
  gs.upgDrinkAuto = false
  if drinkLv >= 1 then gs.upgDrinkPerfectWiden = 5 end
  if drinkLv >= 2 then gs.upgDrinkSpeedMult = 1.3 end
  if drinkLv >= 3 then gs.upgDrinkAuto = true end

  -- Bun storage
  local bunLv = upg.bunStorage or 0
  local bunFx = Config.UPGRADES.bunStorage.effects
  gs.upgBunStorage = bunLv > 0 and bunFx[bunLv] or 1
  gs.bunStorage.max = gs.upgBunStorage
end

function Upgrades.buyUpgrade(gs, upgradeId)
  local career = gs.career
  local cfgDef = Config.UPGRADES[upgradeId]
  if not cfgDef then return false end

  local currentLv = career.upgrades[upgradeId] or 0
  if currentLv >= #cfgDef.costs then return false end

  local cost = cfgDef.costs[currentLv + 1]
  if career.walletTips < cost then return false end

  career.walletTips = career.walletTips - cost
  career.upgrades[upgradeId] = currentLv + 1
  Career.save(career)
  return true
end

function Upgrades.buyTable(gs)
  local career = gs.career
  local count = career.upgTableCount or 1
  local maxTbl = #Config.TABLE_COSTS + 1
  if count >= maxTbl then return false end
  local cost = Config.TABLE_COSTS[count]
  if career.walletTips < cost then return false end
  career.walletTips = career.walletTips - cost
  career.upgTableCount = count + 1
  Career.save(career)
  return true
end

function Upgrades.buyCleaner(gs)
  local career = gs.career
  if career.upgCleaner then return false end
  if career.walletTips < Config.CLEANER_COST then return false end
  career.walletTips = career.walletTips - Config.CLEANER_COST
  career.upgCleaner = true
  Career.save(career)
  return true
end

function Upgrades.buyWaiter(gs)
  local career = gs.career
  if career.upgWaiter then return false end
  if career.walletTips < Config.WAITER_COST then return false end
  career.walletTips = career.walletTips - Config.WAITER_COST
  career.upgWaiter = true
  Career.save(career)
  return true
end

function Upgrades.buyPromo(gs, promoId)
  local career = gs.career
  local promo
  for _, p in ipairs(Config.PROMOS) do
    if p.id == promoId then promo = p; break end
  end
  if not promo then return false end
  local cur = career.shopRating or 3.0
  if cur >= 5.0 then return false end
  if career.walletTips < promo.cost then return false end
  career.walletTips = career.walletTips - promo.cost
  local boost = math.min(promo.ratingBoost, 5.0 - cur)
  career.shopRating = math.floor((cur + boost) * 10 + 0.5) / 10
  Career.save(career)
  return true
end

function Upgrades.unlockRecipe(gs, recipeId)
  local career = gs.career
  if Career.hasRecipe(career, recipeId) then return false end
  local unlockDef
  for _, u in ipairs(Config.UNLOCK_RECIPES) do
    if u.id == recipeId then unlockDef = u; break end
  end
  if not unlockDef then return false end
  if career.walletTips < unlockDef.cost then return false end
  career.walletTips = career.walletTips - unlockDef.cost
  table.insert(career.unlockedRecipes, recipeId)
  Career.save(career)
  return true
end

function Upgrades.unlockSauce(gs, sauceId)
  local career = gs.career
  if Career.hasSauce(career, sauceId) then return false end
  local sauceDef
  for _, s in ipairs(Config.SAUCE_UNLOCKS) do
    if s.id == sauceId then sauceDef = s; break end
  end
  if not sauceDef then return false end
  if career.walletTips < sauceDef.cost then return false end
  career.walletTips = career.walletTips - sauceDef.cost
  table.insert(career.unlockedSauces, sauceId)
  Career.save(career)
  return true
end

return Upgrades
