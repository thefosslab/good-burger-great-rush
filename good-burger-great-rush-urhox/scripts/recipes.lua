-- Recipe definitions
local Recipes = {}

Recipes.INGREDIENTS = {
  bun     = { id = "bun",     img = "assets/bun.png",          label = "面包" },
  patty   = { id = "patty",   img = "assets/patty_cooked.png", label = "烤肉" },
  topping = { id = "topping", img = "assets/topping.png",      label = "芝士" },
  drink   = { id = "drink",   img = "assets/drink.png",        label = "饮料" },
  ketchup = { id = "ketchup", img = "assets/ketchup.png",      label = "番茄酱" },
  mayo    = { id = "mayo",    img = "assets/mayo.png",         label = "蛋黄酱" },
  bbq     = { id = "bbq",     img = "assets/bbq.png",          label = "BBQ" },
}

Recipes.COOK_IMGS = {
  raw    = "assets/patty_raw.png",
  cooked = "assets/patty_cooked.png",
}

Recipes.ALL = {
  -- Tier 1 (always available)
  { id = "burger",   items = {"bun", "patty"},                       tier = 1, price = 5,  timeLimit = 15 },
  { id = "cburgr",   items = {"bun", "patty", "topping"},            tier = 1, price = 8,  timeLimit = 18 },
  { id = "drink",    items = {"drink"},                               tier = 1, price = 3,  timeLimit = 12 },
  { id = "snack",    items = {"topping"},                             tier = 1, price = 2,  timeLimit = 10 },
  -- Tier 2 (unlock with coins)
  { id = "meal",     items = {"bun", "patty", "drink"},              tier = 2, price = 12, timeLimit = 22 },
  { id = "dlxmeal",  items = {"bun", "patty", "topping", "drink"},   tier = 2, price = 15, timeLimit = 28 },
  -- Tier 3 sauce (ketchup)
  { id = "kt_snack", items = {"topping", "ketchup"},                 tier = 3, sauceReq = "ketchup", price = 4,  timeLimit = 11 },
  { id = "kt_burg",  items = {"bun", "patty", "ketchup"},            tier = 3, sauceReq = "ketchup", price = 10, timeLimit = 18 },
  { id = "kt_meal",  items = {"bun", "patty", "ketchup", "drink"},   tier = 3, sauceReq = "ketchup", price = 15, timeLimit = 24 },
  -- Tier 3 sauce (mayo)
  { id = "mayo_burg",  items = {"bun", "patty", "mayo"},             tier = 3, sauceReq = "mayo", price = 10, timeLimit = 18 },
  { id = "chef_stack", items = {"bun", "patty", "topping", "mayo"},  tier = 3, sauceReq = "mayo", price = 15, timeLimit = 22 },
  -- Tier 3 sauce (bbq)
  { id = "bbq_patty", items = {"patty", "bbq"},                      tier = 3, sauceReq = "bbq", price = 6,  timeLimit = 12 },
  { id = "bbq_burg",  items = {"bun", "patty", "bbq"},               tier = 3, sauceReq = "bbq", price = 12, timeLimit = 18 },
  { id = "bbq_set",   items = {"bun", "patty", "bbq", "drink"},      tier = 3, sauceReq = "bbq", price = 18, timeLimit = 24 },
}

Recipes.NAMES = {
  burger     = "汉堡",
  cburgr     = "芝士堡",
  drink      = "饮料",
  snack      = "芝士小食",
  meal       = "套餐",
  dlxmeal    = "豪华套餐",
  kt_snack   = "番茄小食",
  kt_burg    = "番茄汉堡",
  kt_meal    = "番茄套餐",
  mayo_burg  = "蛋黄酱堡",
  chef_stack = "主厨叠堡",
  bbq_patty  = "BBQ 肉排",
  bbq_burg   = "BBQ 汉堡",
  bbq_set    = "BBQ 套餐",
}

function Recipes.findById(id)
  for _, r in ipairs(Recipes.ALL) do
    if r.id == id then return r end
  end
  return nil
end

return Recipes
