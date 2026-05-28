-- Dining area: tables, NPCs, tips, cleaning
local Config = require("scripts/config")

local Dining = {}

local NPC_COUNT = 8

function Dining.initTables(gs)
  gs.tables = {}
  local count = gs.career.upgTableCount or 1
  for i = 1, count do
    table.insert(gs.tables, {
      id      = i,
      status  = "empty",   -- empty | eating | dirty
      npcIdx  = nil,
      eatTimer    = 0,
      totalEatTime = 0,
      dirtyTimer  = 0,
      lastPrice   = 0,
    })
  end
end

function Dining.seatCustomer(gs, orderPrice)
  for _, tbl in ipairs(gs.tables) do
    if tbl.status == "empty" then
      tbl.status = "eating"
      tbl.npcIdx = math.random(1, NPC_COUNT)
      local eatMult = gs.career.upgWaiter and Config.WAITER_EAT_MULT or 1.0
      local eatTime = (Config.EAT_TIME_MIN + math.random() * (Config.EAT_TIME_MAX - Config.EAT_TIME_MIN)) * eatMult
      tbl.eatTimer    = eatTime
      tbl.totalEatTime = eatTime
      tbl.lastPrice   = orderPrice
      return true
    end
  end
  return false
end

function Dining.tick(gs, dt)
  local tipsEarned = 0

  for _, tbl in ipairs(gs.tables) do
    if tbl.status == "eating" then
      tbl.eatTimer = tbl.eatTimer - dt
      if tbl.eatTimer <= 0 then
        -- NPC finishes eating, leave tip, table becomes dirty
        local tipMult = gs.career.upgWaiter and Config.WAITER_TIP_MULT or 1.0
        local tipRatio = Config.TIP_RATIO_MIN + math.random() * (Config.TIP_RATIO_MAX - Config.TIP_RATIO_MIN)
        local tip = math.floor(tbl.lastPrice * tipRatio * tipMult)
        gs.diningTips = gs.diningTips + tip
        gs.coins = gs.coins + tip
        tipsEarned = tipsEarned + tip

        tbl.status = "dirty"
        tbl.npcIdx = nil
        tbl.dirtyTimer = 0
      end
    elseif tbl.status == "dirty" then
      -- Auto-clean by cleaner
      if gs.career.upgCleaner then
        tbl.dirtyTimer = tbl.dirtyTimer + dt
        if tbl.dirtyTimer >= Config.CLEANER_AUTO_DELAY then
          tbl.status = "empty"
          tbl.dirtyTimer = 0
        end
      end
    end
  end

  return tipsEarned
end

function Dining.cleanTable(gs, tableId)
  for _, tbl in ipairs(gs.tables) do
    if tbl.id == tableId and tbl.status == "dirty" then
      tbl.status = "empty"
      tbl.dirtyTimer = 0
      return true
    end
  end
  return false
end

return Dining
