-- Order system: spawning, matching, expiry
local Config  = require("scripts/config")
local Recipes = require("scripts/recipes")
local Career  = require("scripts/career")
local State   = require("scripts/state")

local Orders = {}

-- Pick a random available recipe
function Orders.pickRecipe(gs)
  local career = gs.career
  local baseRecipes = {"burger", "cburgr", "drink", "snack"}
  local pool = {}

  for _, recipe in ipairs(Recipes.ALL) do
    local available = false
    for _, base in ipairs(baseRecipes) do
      if recipe.id == base then available = true; break end
    end
    if not available and recipe.sauceReq then
      available = Career.hasSauce(career, recipe.sauceReq)
    end
    if not available and not recipe.sauceReq then
      available = Career.hasRecipe(career, recipe.id)
    end
    if available then table.insert(pool, recipe) end
  end

  if #pool == 0 then
    return Recipes.ALL[1]  -- fallback to burger
  end
  return pool[math.random(#pool)]
end

function Orders.spawn(gs)
  local recipe = Orders.pickRecipe(gs)
  local rushMult  = gs.rushHour.active and 0.8 or 1.0
  local timerMult = gs.upgOrderTimer or 1.0
  local totalTime = recipe.timeLimit * rushMult * timerMult

  local hasEmptyTable = false
  for _, tbl in ipairs(gs.tables) do
    if tbl.status == "empty" then hasEmptyTable = true; break end
  end

  gs.orderSeq = gs.orderSeq + 1
  local order = {
    id        = gs.orderSeq,
    recipe    = recipe,
    timeLeft  = totalTime,
    totalTime = totalTime,
    dineIn    = hasEmptyTable,
  }
  table.insert(gs.orders, order)
  return order
end

function Orders.tick(gs, dt)
  if gs.tutorialMode then return end

  local toExpire = {}
  for i, o in ipairs(gs.orders) do
    o.timeLeft = math.max(0, o.timeLeft - dt)
    if o.timeLeft <= 0 then
      table.insert(toExpire, i)
    end
  end

  -- Remove expired orders (reverse order)
  for i = #toExpire, 1, -1 do
    local idx = toExpire[i]
    table.remove(gs.orders, idx)
    gs.combo = 0
    gs.perfectStreak = 0
    State.deductRating(gs, gs.upgRatingShield or Config.RATING_ORDER_LOST)
  end
end

-- Check if tray matches any order
function Orders.checkMatch(gs)
  gs.matchId = nil
  if #gs.tray == 0 then return end

  for _, order in ipairs(gs.orders) do
    local items = order.recipe.items
    if #items == #gs.tray then
      -- Sort and compare
      local sortedItems = {}
      for _, v in ipairs(items) do table.insert(sortedItems, v) end
      table.sort(sortedItems)

      local sortedTray = {}
      for _, v in ipairs(gs.tray) do table.insert(sortedTray, v) end
      table.sort(sortedTray)

      local match = true
      for i = 1, #sortedItems do
        if sortedItems[i] ~= sortedTray[i] then match = false; break end
      end
      if match then
        gs.matchId = order.id
        return
      end
    end
  end
end

-- Remove order by id, return it
function Orders.removeById(gs, orderId)
  for i, o in ipairs(gs.orders) do
    if o.id == orderId then
      table.remove(gs.orders, i)
      return o
    end
  end
  return nil
end

return Orders
