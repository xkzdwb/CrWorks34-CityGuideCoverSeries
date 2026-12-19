# 34-城市指南封面 2.0

《THE GOOD CITY GUIDE》城市生活方式杂志封面系列，2.0 版共 64 座城市：中国 18、亚洲 8、欧洲 25、北美洲 8、南美洲 1、大洋洲 2、非洲 2。每张为 1200×1600 竖版，延续黑色墨线、平涂丝网色块与暖白纸张质感；每城以本地地标建筑为主景，两侧只留低层街屋作框景。

![64 城封面联系表](preview/contact.png)

![桌面浏览](preview/desktop.png)
![手机预览](preview/mobile.png)

## 打开与操作

双击 `index.html` 即可离线打开，无需服务器，也不联网。

- 左侧按「中国 / 亚洲 / 欧洲 / 北美洲 / 南美洲 / 大洋洲 / 非洲」分组，点击城市切换
- 顶部下拉框同样按组选择城市
- 键盘 `←` / `→` 切换；鼠标移动轻微视差；横向拖动切换
- `E` 或「导出 PNG」下载当前城市 1200×1600 PNG
- `G` 或「全部封面」打开 64 城缩略图墙
- 手机端左右滑动切换，底部按钮导出

## 目录

```
34-城市指南封面/
├─ 1.0/                     27 城旧版（独立可打开）
├─ 2.0/
│  ├─ index.html            单文件成品（Three.js 已内联）
│  ├─ covers/               64 张成品 PNG
│  ├─ preview/              README 引用的预览图
│  ├─ src/
│  │  ├─ index.html         页面骨架与样式
│  │  ├─ app.js             Three.js 场景、分组、切换、导出
│  │  ├─ covers.js          封面构图与排版
│  │  ├─ architecture.js    每城地标总谱与两侧街屋
│  │  ├─ lm2-base.js        2.0 地标公共笔刷
│  │  ├─ lm2-asia.js        亚洲地标
│  │  ├─ lm2-europe.js      欧洲地标
│  │  ├─ lm2-world.js       美洲/大洋洲/非洲地标
│  │  ├─ landmarks.js       旧版地标兜底
│  │  ├─ streets.js         街道与前景人物
│  │  ├─ ink.js             手绘墨线工具
│  │  └─ data/              调研 JSON 与合成数据
├─ tools/                   共享组装、构建、导出、验收脚本
└─ vendor/three.min.js
```

## 重新构建

在项目根目录执行：

```bash
NODE="C:/Users/lzx_x/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/node/bin/node.exe"
PY="C:/Users/lzx_x/.dsh/dsh-runtimes/dsh-primary-runtime/dependencies/python/python.exe"

"$NODE" tools/assemble_v2.mjs --version=2.0
"$PY" tools/build.py --version=2.0
"$NODE" tools/export_covers.mjs --version=2.0
"$PY" tools/verify.py
```

需要重拍预览图时：

```bash
"$NODE" tools/capture_preview.mjs --version=2.0
```

## 验收

- `2.0/index.html` 约 0.95 MB，断网双击可打开，无外部脚本引用
- `2.0/covers/` 下 64 个文件，均为 1200×1600 PNG，顺序与页面侧栏一致
- 侧栏/下拉框覆盖 7 个分组，切换城市与导出正常
- 桌面与 390×844 手机视口下，顶栏、侧栏、导出按钮均不溢出
