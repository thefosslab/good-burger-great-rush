-- Game configuration constants
local Config = {}

-- Screen
Config.DESIGN_WIDTH  = 390
Config.DESIGN_HEIGHT = 844

-- Timing
Config.DAY_DURATION  = 120  -- seconds
Config.PHASE_LUNCH   = 35
Config.PHASE_RUSH    = 90

-- Orders
Config.MAX_ORDERS    = 5
Config.MAX_TRAY      = 4
Config.SPAWN_EARLY   = 2.6
Config.SPAWN_LUNCH   = 2.0
Config.SPAWN_RUSH    = 1.6
Config.MIN_INTERVAL  = 1.3

-- Patty cooking (seconds)
Config.PATTY_COOK    = 1.5
Config.PATTY_PERFECT = 2.5
Config.PATTY_DONE    = 3.5
Config.PATTY_BURNT   = 5.0
Config.PATTY_CLEANUP = 1.5

-- Drink
Config.DRINK_FILL_SPEED   = 50
Config.DRINK_PERFECT_LO   = 70
Config.DRINK_PERFECT_HI   = 85

-- Cooldowns
Config.BUN_CD     = 0.6
Config.TOPPING_CD = 0.6
Config.SAUCE_CD   = 0.8

-- Rating
Config.RATING_ORDER_LOST    = 8
Config.RATING_CLEAR_TRAY    = 3
Config.RATING_CLOSE         = 2
Config.RATING_PERFECT_GAIN  = 3
Config.RATING_PERFECT_COOK  = 1
Config.RATING_STREAK_GAIN   = 5

-- Rush hour
Config.RUSH_COIN_MULT = 2

-- Jam
Config.JAM_CHANCE   = 0.08
Config.JAM_DURATION = 5.0

-- Dining area
Config.TABLE_COSTS     = {80, 200, 400, 800}
Config.CLEANER_COST    = 150
Config.CLEANER_DAILY   = 15
Config.WAITER_COST     = 250
Config.WAITER_DAILY    = 25
Config.EAT_TIME_MIN    = 8
Config.EAT_TIME_MAX    = 12
Config.WAITER_EAT_MULT = 0.7
Config.TIP_RATIO_MIN   = 0.20
Config.TIP_RATIO_MAX   = 0.40
Config.WAITER_TIP_MULT = 1.2
Config.CLEANER_AUTO_DELAY = 2.0
Config.CLEAN_ANIM_SEC  = 0.4

-- Promotions
Config.PROMOS = {
  { id = "flyer",    name = "发传单",   desc = "门口发传单，评分 +0.2",     cost = 100, ratingBoost = 0.2 },
  { id = "social",   name = "社媒推广", desc = "社交媒体宣传，评分 +0.3",   cost = 300, ratingBoost = 0.3 },
  { id = "festival", name = "美食节",   desc = "举办美食节活动，评分 +0.5",  cost = 800, ratingBoost = 0.5 },
}

-- Combo tiers
Config.COMBO_TIERS = {
  { min = 5,  mult = 1.5, label = "x1.5" },
  { min = 10, mult = 2.0, label = "x2"   },
  { min = 15, mult = 3.0, label = "x3"   },
  { min = 20, mult = 5.0, label = "x5!"  },
}

-- Upgrades
Config.UPGRADES = {
  grillSpeed   = { costs = {50, 120, 300},  effects = {"wider", "fast", "dual"} },
  drinkUpgrade = { costs = {50, 120, 300},  effects = {"wider", "fast", "auto"} },
  bunStorage   = { costs = {60, 150},       effects = {2, 3} },
  orderTimer   = { costs = {40, 100, 250},  effects = {1.15, 1.3, 1.5} },
  comboShield  = { costs = {80, 200},       effects = {3, 5} },
  ratingShield = { costs = {60, 150, 350},  effects = {5, 3, 1} },
}

-- Recipe unlock costs
Config.UNLOCK_RECIPES = {
  { id = "meal",    cost = 80  },
  { id = "dlxmeal", cost = 200 },
}

Config.SAUCE_UNLOCKS = {
  { id = "ketchup", cost = 120, recipes = {"kt_snack", "kt_burg", "kt_meal"} },
  { id = "mayo",    cost = 200, recipes = {"mayo_burg", "chef_stack"} },
  { id = "bbq",     cost = 350, recipes = {"bbq_patty", "bbq_burg", "bbq_set"} },
}

return Config
