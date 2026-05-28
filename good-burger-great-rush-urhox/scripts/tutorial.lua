-- New player tutorial (first day only)
local Recipes = require("scripts/recipes")

local Tutorial = {}

Tutorial.STEPS = {
  { text = "欢迎来到手忙脚乱快餐店！\n让我们来完成第一份订单",       target = nil,       action = "tap" },
  { text = "上方是顾客订单\n看看他们需要什么食材",                   target = "orders",   action = "tap" },
  { text = "点击「面包」工位\n取一个面包放到托盘",                   target = "bun",      action = "wait_tray", waitItem = "bun" },
  { text = "点击「烤肉」工位\n开始烤一块肉饼",                      target = "patty",    action = "wait_tray", waitItem = "patty" },
  { text = "太棒了！托盘上的食材匹配了订单\n点击「出单」交给顾客",    target = "serve",    action = "wait_serve" },
  { text = "完美！你完成了第一单！",                                 target = nil,        action = "tap" },
  { text = "注意右上角的「好评率」\n它代表顾客的满意度",              target = "rating",   action = "tap" },
  { text = "快速完成订单 → 好评率上升\n订单超时或清空托盘 → 好评率下降", target = nil,   action = "tap" },
  { text = "每天结束后，好评率会影响\n你的「门店评分」（1~5分）",      target = nil,        action = "tap" },
  { text = "门店评分越高，明天来的顾客越多\n赚得也越多！",            target = nil,        action = "tap" },
  { text = "赚到的金币可以升级厨房、\n解锁菜单、推广门店",           target = nil,        action = "tap" },
  { text = "好了，开始营业吧！加油！",                               target = nil,        action = "tap" },
}

function Tutorial.new()
  return {
    active    = false,
    step      = 0,
    waitItem  = nil,
    waitServe = false,
    completed = false,
  }
end

function Tutorial.shouldStart(career)
  local dayNum = (career.dayCount or 0) + 1
  return dayNum == 1
end

function Tutorial.start(tut, gs)
  tut.active = true
  tut.step = 0
  gs.tutorialMode = true

  -- Force-spawn a burger order
  local burgerRecipe = Recipes.findById("burger")
  gs.orderSeq = gs.orderSeq + 1
  local order = {
    id = gs.orderSeq,
    recipe = burgerRecipe,
    timeLeft  = 60,
    totalTime = 60,
    dineIn = false,
  }
  table.insert(gs.orders, order)
  return order
end

function Tutorial.advance(tut)
  tut.step = tut.step + 1
  if tut.step > #Tutorial.STEPS then
    tut.active = false
    tut.completed = true
    return nil
  end
  local step = Tutorial.STEPS[tut.step]
  if step.action == "wait_tray" then
    tut.waitItem = step.waitItem
  elseif step.action == "wait_serve" then
    tut.waitServe = true
  end
  return step
end

function Tutorial.checkProgress(tut, gs)
  if not tut.active then return false end
  local step = Tutorial.STEPS[tut.step]
  if not step then return false end

  if step.action == "wait_tray" and tut.waitItem then
    for _, item in ipairs(gs.tray) do
      if item == tut.waitItem then
        tut.waitItem = nil
        return true
      end
    end
  end

  if step.action == "wait_serve" and tut.waitServe then
    if gs.totalServed > 0 then
      tut.waitServe = false
      return true
    end
  end

  return false
end

function Tutorial.getCurrentStep(tut)
  if not tut.active or tut.step < 1 or tut.step > #Tutorial.STEPS then
    return nil
  end
  return Tutorial.STEPS[tut.step]
end

return Tutorial
