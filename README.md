# 手忙脚乱快餐店

竖屏单手操作的快餐模拟经营游戏。玩家在每天 2 分钟的营业时间内完成顾客订单，赚取金币，升级厨房、解锁菜单、提升门店评分。

This repository keeps multiple project structures and all related source art assets so Tap/TapTap build agents can reproduce the game from the GitHub link.

## 目录结构

```text
.
├── good-burger-great-rush/        # H5 playable version
│   ├── index.html
│   ├── game.js
│   ├── style.css
│   └── assets/
├── good-burger-great-rush-urhox/  # UrhoX/NanoVG structured version
│   ├── game.json
│   ├── README.md
│   ├── scripts/
│   └── assets/
├── 素材/                          # Raw food/item source assets
├── Lively_NPCs_v3.0/              # Raw NPC sprite assets
├── Pixel_Interiors/               # Raw interior source assets
├── CafeItems/                     # Raw cafe item source assets
└── good-burger-great-rush.zip     # Packaged H5 snapshot
```

## H5 版本运行

无需构建步骤，直接打开：

```text
good-burger-great-rush/index.html
```

也可以在仓库根目录启动本地静态服务：

```bash
python3 -m http.server 8000
```

然后访问：

```text
http://localhost:8000/good-burger-great-rush/
```

## UrhoX 版本运行

UrhoX 结构位于 `good-burger-great-rush-urhox/`，入口见 `game.json`：

```text
good-burger-great-rush-urhox/scripts/main.lua
```

在 UrhoX 环境中运行：

```bash
urhox run scripts/main.lua
```

`scripts/game_all.lua` 是便于迁移和复现的单文件合并版本。

## 给 Tap 制造/复现的提示

可以把本仓库链接交给 Tap 制造，并说明：

```text
请复现这个竖屏 H5 快餐经营游戏。优先参考 good-burger-great-rush/ 作为可运行 H5 版本；
参考 good-burger-great-rush-urhox/ 理解模块化结构、配置、食谱、订单、升级、结算和 UI 逻辑；
素材目录包括 素材/、Lively_NPCs_v3.0/、Pixel_Interiors/、CafeItems/，不要遗漏。
```

## License

MIT License. See `LICENSE`.
