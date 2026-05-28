-- Day-end settlement and shop rating
local Config  = require("scripts/config")
local Career  = require("scripts/career")

local Settlement = {}

function Settlement.endDay(gs)
  local career = gs.career
  career.dayCount    = (career.dayCount    or 0) + 1
  career.totalServed = (career.totalServed or 0) + gs.totalServed
  career.bestCombo   = math.max(career.bestCombo or 0, gs.maxCombo)

  local diningTips = gs.diningTips or 0
  local orderCoins = gs.coins - diningTips
  local staffCost  = 0
  if career.upgCleaner then staffCost = staffCost + Config.CLEANER_DAILY end
  if career.upgWaiter  then staffCost = staffCost + Config.WAITER_DAILY  end
  local totalCoins = math.max(0, orderCoins + diningTips - staffCost)

  local isNewBest = totalCoins > (career.bestDayScore or 0)
  if isNewBest then career.bestDayScore = totalCoins end

  career.totalTips  = (career.totalTips  or 0) + totalCoins
  career.walletTips = (career.walletTips or 0) + totalCoins

  -- Update shop rating (1.0~5.0) based on today's approval rate
  local oldRating = career.shopRating or 3.0
  local delta = 0
  if     gs.rating >= 90 then delta =  0.3
  elseif gs.rating >= 80 then delta =  0.2
  elseif gs.rating >= 60 then delta =  0.1
  elseif gs.rating >= 40 then delta =  0
  elseif gs.rating >= 20 then delta = -0.2
  else                        delta = -0.4 end
  career.shopRating = math.max(1.0, math.min(5.0,
    math.floor((oldRating + delta) * 10 + 0.5) / 10))

  Career.save(career)

  -- Build result summary
  local ratingQuality
  if     gs.rating >= 80 then ratingQuality = "excellent"
  elseif gs.rating >= 60 then ratingQuality = "good"
  elseif gs.rating >= 40 then ratingQuality = "okay"
  else                        ratingQuality = "bad" end

  local trafficMult = 0.25 + (career.shopRating - 1.0) * 0.3125
  local trafficText
  if     trafficMult >= 1.3 then trafficText = "客流大增"
  elseif trafficMult >= 1.0 then trafficText = "客流正常"
  elseif trafficMult >= 0.7 then trafficText = "客流偏少"
  else                           trafficText = "客流稀少" end

  return {
    dayN          = career.dayCount,
    orderCoins    = orderCoins,
    diningTips    = diningTips,
    staffCost     = staffCost,
    totalCoins    = totalCoins,
    totalServed   = gs.totalServed,
    rating        = gs.rating,
    ratingQuality = ratingQuality,
    isNewBest     = isNewBest,
    shopRating    = career.shopRating,
    trafficText   = trafficText,
    walletTips    = career.walletTips,
  }
end

return Settlement
