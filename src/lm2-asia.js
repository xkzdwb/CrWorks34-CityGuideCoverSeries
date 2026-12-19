/* 2.0 地标：中国与亚洲。 */
(function () {
  const L2 = window.Landmarks2;
  const U = L2.u;
  const { pal, box, line, poly, winGrid, roof, gable, clock, mast } = U;

  /* 上海中心：螺旋上升的玻璃塔 */
  L2.shanghaiTower = function (g, o) {
    const c = pal(o), x = o.x, y = o.y, h = o.h;
    const w = o.w || h * 0.19;
    const pts = [[x - w * 0.55, y], [x - w * 0.42, y - h * 0.85], [x - w * 0.1, y - h], [x + w * 0.38, y - h * 0.8], [x + w * 0.5, y]];
    poly(g, pts, "#aebfc2", { alpha: 0.95 });
    for (let i = 1; i < 9; i++) {
      const t = i / 10;
      const yy = y - h * t;
      const half = w * (0.48 - t * 0.28);
      g.line(x - half, yy, x + half, yy, { lw: 1.2, alpha: 0.55 });
      g.line(x - half, yy, x + half * 0.65, yy - h * 0.08, { lw: 0.9, alpha: 0.35 });
    }
    for (let i = -2; i <= 2; i++) g.line(x + i * w * 0.13, y - 18, x + i * w * 0.08, y - h * 0.94, { lw: 0.9, alpha: 0.4 });
    g.line(x - w * 0.1, y - h, x - w * 0.1, y - h * 1.04, { lw: 2 });
  };

  /* 故宫午门：红墙、三券门、重檐 */
  L2.forbiddenGate = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const w = o.w || 460, h = o.h || 300;
    box(g, x - w / 2, y - h * 0.62, w, h * 0.62, "#a8483e");
    box(g, x - w * 0.62, y - h * 0.7, w * 1.24, h * 0.1, c.base);
    for (let i = -1; i <= 1; i++) {
      const ax = x + i * w * 0.27;
      g.arch(ax - w * 0.09, y - h * 0.4, w * 0.18, h * 0.4, { fill: "#4b3830", lw: 2 });
    }
    g.path([[x - w * 0.58, y - h * 0.7], [x - w * 0.48, y - h * 0.8], [x - w * 0.16, y - h * 0.86], [x, y - h * 0.92], [x + w * 0.16, y - h * 0.86], [x + w * 0.48, y - h * 0.8], [x + w * 0.58, y - h * 0.7], [x + w * 0.4, y - h * 0.68], [x - w * 0.4, y - h * 0.68]], { fill: c.roof, lw: 2.3 });
    for (let i = 0; i < 4; i++) g.circle(x, y - h * 0.88, 4 - i * 0.4, { fill: c.accent, lw: 1 });
  };

  /* 天坛祈年殿：三层蓝瓦圆顶 */
  L2.templeOfHeaven = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 340, w = o.w || 300;
    for (let i = 0; i < 3; i++) box(g, x - w * (0.5 - i * 0.07), y - h * (0.12 + i * 0.07), w * (1 - i * 0.14), h * 0.09, "#ded5c3");
    for (let i = 0; i < 3; i++) {
      const ww = w * (0.7 - i * 0.13);
      const yy = y - h * (0.3 + i * 0.17);
      box(g, x - ww / 2, yy, ww, h * 0.13, "#b14c3f");
      g.path([[x - ww * 0.62, yy + 2], [x - ww * 0.4, yy - 16], [x, yy - 24], [x + ww * 0.4, yy - 16], [x + ww * 0.62, yy + 2], [x + ww * 0.35, yy + 4], [x - ww * 0.35, yy + 4]], { fill: "#4e6f86", lw: 2.1 });
    }
    g.circle(x, y - h * 0.78, 8, { fill: c.accent, lw: 1.4 });
    g.line(x, y - h * 0.78, x, y - h * 0.9, { lw: 2 });
  };

  /* 中山陵：蓝瓦白墙的陵门 */
  L2.sunYatSen = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 300, w = o.w || 360;
    for (let i = 0; i < 5; i++) line(g, x - w * 0.55 - i * 8, y - i * 9, x + w * 0.55 + i * 8, y - i * 9, 1.4, 0.5);
    box(g, x - w * 0.5, y - h * 0.5, w, h * 0.4, "#e5ddcc");
    for (let i = -2; i <= 2; i++) g.arch(x + i * w * 0.17 - w * 0.045, y - h * 0.32, w * 0.09, h * 0.28, { fill: "#6b5a4b", lw: 1.5 });
    g.path([[x - w * 0.58, y - h * 0.5], [x - w * 0.35, y - h * 0.62], [x, y - h * 0.68], [x + w * 0.35, y - h * 0.62], [x + w * 0.58, y - h * 0.5], [x + w * 0.4, y - h * 0.48], [x - w * 0.4, y - h * 0.48]], { fill: "#4b6f95", lw: 2.2 });
  };

  /* 紫峰大厦：阶梯收分的绿色玻璃塔 */
  L2.zifeng = function (g, o) {
    const c = pal(o), x = o.x, y = o.y, h = o.h;
    const w = o.w || h * 0.18;
    const pts = [[x - w / 2, y], [x - w * 0.42, y - h * 0.55], [x - w * 0.3, y - h * 0.72], [x - w * 0.16, y - h * 0.9], [x, y - h], [x + w * 0.16, y - h * 0.9], [x + w * 0.3, y - h * 0.72], [x + w * 0.42, y - h * 0.55], [x + w / 2, y]];
    poly(g, pts, "#9aada3", { alpha: 0.95 });
    for (let i = 0; i < 10; i++) g.line(x - w * 0.34 + i * w * 0.07, y - h * 0.05, x - w * 0.1 + i * w * 0.025, y - h * 0.92, { lw: 0.8, alpha: 0.5 });
    g.line(x, y - h, x, y - h * 1.05, { lw: 2 });
  };

  /* 水乡门楼：白墙黑瓦、河埠头 */
  L2.waterTownGate = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 280, w = o.w || 380;
    box(g, x - w / 2, y - h * 0.58, w, h * 0.58, "#e9e2d3");
    g.path([[x - w * 0.56, y - h * 0.58], [x - w * 0.32, y - h * 0.76], [x, y - h * 0.8], [x + w * 0.32, y - h * 0.76], [x + w * 0.56, y - h * 0.58], [x + w * 0.36, y - h * 0.56], [x - w * 0.36, y - h * 0.56]], { fill: "#4a4d48", lw: 2.2 });
    g.arch(x - w * 0.1, y - h * 0.34, w * 0.2, h * 0.34, { fill: "#8f8678", lw: 2 });
    box(g, x - w * 0.34, y - h * 0.42, w * 0.13, h * 0.2, "#4a4d48");
    box(g, x + w * 0.21, y - h * 0.42, w * 0.13, h * 0.2, "#4a4d48");
    for (let i = 0; i < 4; i++) line(g, x - w * 0.38, y - 6 - i * 13, x - w * 0.08, y - 6 - i * 13, 1, 0.5);
  };

  /* 安顺廊桥：廊桥与重檐 */
  L2.anshunBridge = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 260, w = o.w || 620;
    g.path([[x - w / 2, y], [x - w * 0.32, y - h * 0.42], [x + w * 0.32, y - h * 0.42], [x + w / 2, y], [x + w * 0.36, y + 6], [x - w * 0.36, y + 6]], { fill: c.base, lw: 2.2 });
    g.arch(x - w * 0.16, y - h * 0.3, w * 0.32, h * 0.3, { stroke: true, lw: 2 });
    box(g, x - w * 0.3, y - h * 0.62, w * 0.6, h * 0.2, "#a9584a");
    for (let i = 0; i < 7; i++) box(g, x - w * 0.27 + i * w * 0.078, y - h * 0.58, w * 0.04, h * 0.16, "#6d4a3d");
    roof(g, x - w * 0.34, y - h * 0.62, w * 0.68, 34, c.roof);
    g.path([[x - w * 0.12, y - h * 0.8], [x, y - h * 0.94], [x + w * 0.12, y - h * 0.8], [x + w * 0.08, y - h * 0.72], [x - w * 0.08, y - h * 0.72]], { fill: c.roof, lw: 2 });
  };

  /* 重庆：斜拉桥 */
  L2.cableBridge = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 300, w = o.w || 620;
    box(g, x - w * 0.42, y - h * 0.1, w * 0.84, 18, "#b9b2a4");
    for (const px of [x - w * 0.24, x + w * 0.24]) {
      box(g, px - 5, y - h, 10, h, "#8e8a80");
      for (let i = 0; i < 5; i++) {
        line(g, px, y - h * (0.9 - i * 0.13), px - w * 0.2, y - h * (0.08 + i * 0.02), 1, 0.55);
        line(g, px, y - h * (0.9 - i * 0.13), px + w * 0.2, y - h * (0.08 + i * 0.02), 1, 0.55);
      }
    }
  };

  /* 东京浅草：五重塔 */
  L2.sensoji = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 360, w = o.w || 150;
    box(g, x - w / 2, y - h * 0.1, w, h * 0.1, "#b8ad98");
    for (let i = 0; i < 5; i++) {
      const ww = w * (0.76 - i * 0.1);
      const yy = y - h * (0.18 + i * 0.15);
      box(g, x - ww * 0.32, yy, ww * 0.64, h * 0.1, "#a84e43");
      g.path([[x - ww * 0.62, yy + 2], [x - ww * 0.36, yy - 10], [x, yy - 15], [x + ww * 0.36, yy - 10], [x + ww * 0.62, yy + 2], [x + ww * 0.32, yy + 4], [x - ww * 0.32, yy + 4]], { fill: "#454a45", lw: 2 });
    }
    g.line(x, y - h * 0.92, x, y - h, { lw: 2 });
    g.circle(x, y - h * 0.94, 4, { fill: c.accent, lw: 1 });
  };

  /* 首尔南山塔 */
  L2.namsanTower = function (g, o) {
    const c = pal(o), x = o.x, y = o.y, h = o.h;
    g.path([[x - h * 0.42, y], [x - h * 0.2, y - h * 0.28], [x + h * 0.2, y - h * 0.28], [x + h * 0.42, y]], { fill: "#9eaa90", lw: 2, alpha: 0.9 });
    box(g, x - h * 0.035, y - h * 0.8, h * 0.07, h * 0.52, "#c3c1b5");
    g.circle(x, y - h * 0.82, h * 0.1, { fill: c.body || "#d8d2c2", lw: 2.2 });
    g.rect(x - h * 0.06, y - h * 0.86, h * 0.12, h * 0.06, { fill: c.dark || "#4b463d", lw: 1.4 });
    g.line(x, y - h * 0.92, x, y - h, { lw: 2 });
  };

  /* 新加坡滨海湾金沙 */
  L2.marinaBaySands = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 360, w = o.w || 520;
    for (let i = -1; i <= 1; i++) {
      const tx = x + i * w * 0.27;
      const th = h * (0.74 + (i === 0 ? 0.06 : 0));
      box(g, tx - w * 0.075, y - th, w * 0.15, th, "#b9b6aa");
      for (let f = 0; f < 10; f++) line(g, tx - w * 0.07, y - th + f * th * 0.09, tx + w * 0.07, y - th + f * th * 0.09, 0.8, 0.4);
    }
    g.path([[x - w * 0.52, y - h * 0.8], [x - w * 0.34, y - h * 0.92], [x + w * 0.4, y - h * 0.92], [x + w * 0.56, y - h * 0.8], [x + w * 0.4, y - h * 0.76], [x - w * 0.4, y - h * 0.78]], { fill: c.body || "#dad4c3", lw: 2.4 });
    g.line(x - w * 0.4, y - h * 0.8, x + w * 0.4, y - h * 0.8, { lw: 2 });
  };

  /* 鱼尾狮 */
  L2.merlion = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 180, w = o.w || 170;
    g.blob(x, y - h * 0.35, w * 0.22, h * 0.3, { fill: "#e5ddc9", lw: 2 });
    g.circle(x + w * 0.06, y - h * 0.68, h * 0.15, { fill: "#e5ddc9", lw: 2 });
    g.path([[x + w * 0.12, y - h * 0.7], [x + w * 0.3, y - h * 0.62], [x + w * 0.14, y - h * 0.58]], { fill: "#e5ddc9", lw: 1.8 });
    for (let i = 0; i < 4; i++) g.path([[x - w * 0.15 + i * w * 0.08, y - h * 0.4], [x - w * 0.1 + i * w * 0.08, y - h * 0.52], [x - w * 0.02 + i * w * 0.08, y - h * 0.4]], { fill: c.accent, lw: 1 });
    g.path([[x - w * 0.25, y], [x - w * 0.36, y + h * 0.12], [x + w * 0.3, y + h * 0.12], [x + w * 0.2, y]], { fill: "#b9b2a2", lw: 1.8 });
  };

  /* 香港中银大厦：三角棱柱 + X 撑 */
  L2.bankOfChina = function (g, o) {
    const c = pal(o), x = o.x, y = o.y, h = o.h;
    const w = o.w || h * 0.22;
    const pts = [[x - w / 2, y], [x - w * 0.44, y - h * 0.82], [x - w * 0.18, y - h], [x + w * 0.18, y - h], [x + w * 0.44, y - h * 0.82], [x + w / 2, y]];
    poly(g, pts, "#9fb0b4", { alpha: 0.95 });
    for (let i = 0; i < 5; i++) {
      const yy = y - h * (0.15 + i * 0.17);
      line(g, x - w * 0.45, yy, x + w * 0.45, yy - h * 0.08, 1, 0.6);
      line(g, x - w * 0.45, yy - h * 0.08, x + w * 0.45, yy, 1, 0.6);
    }
    for (let i = -2; i <= 2; i++) line(g, x + i * w * 0.14, y - 10, x + i * w * 0.07, y - h * 0.94, 0.8, 0.45);
    line(g, x - w * 0.18, y - h, x - w * 0.1, y - h * 1.08, 1.6);
    line(g, x + w * 0.18, y - h, x + w * 0.1, y - h * 1.08, 1.6);
  };

  /* 香港 IFC */
  L2.ifcTower = function (g, o) {
    const c = pal(o), x = o.x, y = o.y, h = o.h;
    const w = o.w || h * 0.16;
    const pts = [[x - w / 2, y], [x - w * 0.46, y - h * 0.88], [x - w * 0.28, y - h], [x + w * 0.28, y - h], [x + w * 0.46, y - h * 0.88], [x + w / 2, y]];
    poly(g, pts, "#b9c4c5", { alpha: 0.9 });
    for (let i = 1; i < 8; i++) line(g, x - w * 0.44, y - h * 0.1 * i, x + w * 0.44, y - h * 0.1 * i, 0.9, 0.4);
    g.line(x - w * 0.28, y - h, x, y - h * 1.03, 1.4);
    g.line(x + w * 0.28, y - h, x, y - h * 1.03, 1.4);
  };

  /* 澳门大三巴：巴洛克立面 */
  L2.stPaulsRuins = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 420, w = o.w || 260;
    box(g, x - w / 2, y - h * 0.72, w, h * 0.72, "#c9b79b");
    for (let i = 0; i < 4; i++) box(g, x - w * 0.38 + i * w * 0.25, y - h * 0.55, w * 0.08, h * 0.42, "#eadfc9");
    g.path([[x - w * 0.46, y - h * 0.72], [x - w * 0.24, y - h * 0.8], [x, y - h * 0.84], [x + w * 0.24, y - h * 0.8], [x + w * 0.46, y - h * 0.72], [x + w * 0.28, y - h * 0.68], [x - w * 0.28, y - h * 0.68]], { fill: "#b7a68d", lw: 2 });
    box(g, x - w * 0.1, y - h * 0.95, w * 0.2, h * 0.13, "#c9b79b");
    g.path([[x - w * 0.14, y - h * 0.95], [x, y - h], [x + w * 0.14, y - h * 0.95], [x + w * 0.1, y - h * 0.92], [x - w * 0.1, y - h * 0.92]], { fill: "#b7a68d", lw: 2 });
    for (let i = 0; i < 3; i++) g.arch(x - w * 0.3 + i * w * 0.22, y - h * 0.26, w * 0.16, h * 0.26, { fill: "#6f6558", lw: 1.8 });
    for (let i = 0; i < 5; i++) line(g, x - w * 0.44, y - h * (0.18 + i * 0.12), x + w * 0.44, y - h * (0.18 + i * 0.12), 1, 0.4);
  };

  /* 澳门新葡京：莲花状塔 */
  L2.grandLisboa = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 500, w = o.w || 190;
    box(g, x - w * 0.32, y - h * 0.72, w * 0.64, h * 0.72, "#b8a77f");
    for (let i = 0; i < 5; i++) {
      const a = -0.9 + i * 0.45;
      const px = x + Math.cos(a) * w * 0.35;
      const py = y - h * (0.62 + Math.sin(a) * 0.06);
      g.path([[px - 14, py], [px - 24, py - h * 0.16], [px, py - h * 0.26], [px + 24, py - h * 0.16], [px + 14, py]], { fill: "#c8b78e", lw: 1.8 });
    }
    g.path([[x - w * 0.1, y - h * 0.72], [x, y - h * 0.98], [x + w * 0.1, y - h * 0.72]], { fill: "#c8b78e", lw: 2 });
    for (let i = 0; i < 3; i++) line(g, x - w * 0.28, y - h * (0.2 + i * 0.14), x + w * 0.28, y - h * (0.2 + i * 0.14), 1, 0.4);
  };

  /* 迪拜哈利法塔 */
  L2.burjKhalifa = function (g, o) {
    const c = pal(o), x = o.x, y = o.y, h = o.h;
    const w = o.w || h * 0.18;
    const steps = [
      [1, 0], [0.72, 0.34], [0.52, 0.58], [0.34, 0.78], [0.18, 0.92], [0.07, 1]
    ];
    for (let i = 0; i < steps.length - 1; i++) {
      const [w1, t1] = steps[i], [w2, t2] = steps[i + 1];
      poly(g, [[x - w * w1 / 2, y - h * t1], [x - w * w1 * 0.42, y - h * t1 - h * (t2 - t1) * 0.2], [x - w * w2 * 0.5, y - h * t2], [x + w * w2 * 0.5, y - h * t2], [x + w * w1 * 0.42, y - h * t1 - h * (t2 - t1) * 0.2], [x + w * w1 / 2, y - h * t1]], "#cfd8d7", { lw: 1.9 });
    }
    line(g, x, y - h, x, y - h * 1.08, 1.8);
    for (let i = 0; i < 12; i++) line(g, x - w * 0.44 * (1 - i / 16), y - h * (0.08 + i * 0.07), x + w * 0.44 * (1 - i / 16), y - h * (0.08 + i * 0.07), 0.7, 0.18);
  };

  /* 迪拜帆船酒店 */
  L2.burjAlArab = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 420, w = o.w || 230;
    const pts = [[x - w * 0.42, y], [x - w * 0.32, y - h * 0.55], [x - w * 0.1, y - h * 0.9], [x + w * 0.12, y - h], [x + w * 0.34, y - h * 0.55], [x + w * 0.24, y]];
    poly(g, pts, "#d6cdb8", { alpha: 0.95 });
    for (let i = 1; i < 7; i++) {
      const t = i / 8;
      line(g, x - w * 0.34 + t * w * 0.14, y - h * t * 0.85, x + w * 0.3 - t * w * 0.2, y - h * t * 0.8, 0.9, 0.45);
    }
    g.line(x + w * 0.34, y - h * 0.55, x + w * 0.5, y - h * 0.95, { lw: 2 });
  };

  /* 吉隆坡双子塔 */
  L2.petronas = function (g, o) {
    const c = pal(o), x = o.x, y = o.y, h = o.h;
    const w = o.w || h * 0.3;
    for (const s of [-1, 1]) {
      const tx = x + s * w * 0.27;
      const pts = [[tx - w * 0.13, y], [tx - w * 0.11, y - h * 0.55], [tx - w * 0.07, y - h * 0.78], [tx - w * 0.045, y - h * 0.94], [tx, y - h], [tx + w * 0.045, y - h * 0.94], [tx + w * 0.07, y - h * 0.78], [tx + w * 0.11, y - h * 0.55], [tx + w * 0.13, y]];
      poly(g, pts, "#b8c2c3", { alpha: 0.92 });
      for (let i = 0; i < 6; i++) line(g, tx - w * 0.1 * (1 - i * 0.12), y - h * (0.12 + i * 0.14), tx + w * 0.1 * (1 - i * 0.12), y - h * (0.12 + i * 0.14), 0.8, 0.4);
    }
    g.rect(x - w * 0.27, y - h * 0.58, w * 0.54, h * 0.035, { fill: "#9aa6a7", lw: 1.8 });
    g.line(x - w * 0.27, y - h * 0.58, x + w * 0.27, y - h * 0.58, { lw: 2 });
  };

  /* 吉隆坡塔 */
  L2.klTower = function (g, o) {
    const c = pal(o), x = o.x, y = o.y, h = o.h;
    box(g, x - h * 0.022, y - h * 0.82, h * 0.044, h * 0.82, "#c4c0b3");
    g.circle(x, y - h * 0.84, h * 0.075, { fill: c.body || "#d8d1bf", lw: 2 });
    g.rect(x - h * 0.065, y - h * 0.88, h * 0.13, h * 0.05, { fill: c.dark || "#4b463d", lw: 1.4 });
    line(g, x, y - h * 0.91, x, y - h, 1.8);
    for (let i = 0; i < 3; i++) line(g, x - h * 0.04, y - h * (0.2 + i * 0.18), x + h * 0.04, y - h * (0.2 + i * 0.18), 1, 0.5);
  };

  /* 孟买印度门 */
  L2.gatewayIndia = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 320, w = o.w || 360;
    box(g, x - w * 0.5, y - h * 0.58, w * 0.18, h * 0.58, "#c9b18f");
    box(g, x + w * 0.32, y - h * 0.58, w * 0.18, h * 0.58, "#c9b18f");
    g.arch(x - w * 0.18, y - h * 0.48, w * 0.36, h * 0.48, { fill: "#64584b", lw: 2 });
    box(g, x - w * 0.5, y - h * 0.62, w, h * 0.06, "#d2b993");
    for (const tx of [x - w * 0.41, x + w * 0.41]) {
      box(g, tx - w * 0.035, y - h * 0.78, w * 0.07, h * 0.16, "#c9b18f");
      g.path([[tx - w * 0.05, y - h * 0.78], [tx, y - h * 0.88], [tx + w * 0.05, y - h * 0.78]], { fill: "#b8a17f", lw: 1.8 });
    }
    for (let i = 0; i < 4; i++) g.arch(x - w * 0.14 + i * w * 0.08, y - h * 0.2, w * 0.05, h * 0.12, { stroke: true, lw: 1.2 });
  };

  /* 孟买泰姬陵酒店：红穹顶 */
  L2.tajPalace = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 320, w = o.w || 420;
    box(g, x - w / 2, y - h * 0.52, w, h * 0.52, "#c9a47e");
    g.circle(x, y - h * 0.58, h * 0.13, { fill: "#b45a4e", lw: 2 });
    g.path([[x - h * 0.13, y - h * 0.58], [x, y - h * 0.72], [x + h * 0.13, y - h * 0.58]], { fill: "#b45a4e", lw: 2 });
    line(g, x, y - h * 0.72, x, y - h * 0.8, 1.8);
    for (let i = 0; i < 6; i++) g.arch(x - w * 0.42 + i * w * 0.14, y - h * 0.3, w * 0.08, h * 0.2, { stroke: true, lw: 1.3 });
    for (let i = 0; i < 4; i++) g.rect(x - w * 0.4 + i * w * 0.24, y - h * 0.48, w * 0.12, 8, { fill: "#e0c9a5", lw: 1 });
  };

  /* 大阪城：石垣与五重橹 */
  L2.osakaCastle = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 380, w = o.w || 380;
    g.path([[x - w * 0.48, y], [x - w * 0.28, y - h * 0.22], [x + w * 0.28, y - h * 0.22], [x + w * 0.48, y]], { fill: "#9d9689", lw: 2.2 });
    for (let i = 0; i < 4; i++) line(g, x - w * 0.4 + i * w * 0.12, y - 4, x - w * 0.16 + i * w * 0.12, y - h * 0.2, 0.9, 0.4);
    for (let i = 0; i < 4; i++) {
      const ww = w * (0.56 - i * 0.09);
      const yy = y - h * (0.28 + i * 0.14);
      box(g, x - ww / 2, yy, ww, h * 0.1, "#d9d2c0");
      g.path([[x - ww * 0.6, yy + 2], [x - ww * 0.36, yy - 10], [x, yy - 16], [x + ww * 0.36, yy - 10], [x + ww * 0.6, yy + 2], [x + ww * 0.3, yy + 4], [x - ww * 0.3, yy + 4]], { fill: "#3f4a45", lw: 2 });
    }
    g.circle(x, y - h * 0.9, 5, { fill: "#c9a45e", lw: 1.2 });
    line(g, x, y - h * 0.9, x, y - h, 1.6);
  };

  /* 大阪通天阁 */
  L2.tsutenkaku = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 420, w = o.w || 110;
    box(g, x - w * 0.4, y - h * 0.2, w * 0.8, h * 0.2, "#b8b0a0");
    box(g, x - w * 0.08, y - h * 0.78, w * 0.16, h * 0.62, "#d8d2c2");
    box(g, x - w * 0.55, y - h * 0.62, w * 1.1, h * 0.12, "#f0e4c8");
    g.text("通天閣", x, y - h * 0.64, { size: 13, align: "center", weight: 700 });
    g.circle(x, y - h * 0.8, w * 0.2, { fill: "#d8d2c2", lw: 1.8 });
    line(g, x, y - h * 0.82, x, y - h, 1.6);
    for (let i = 0; i < 4; i++) line(g, x - w * 0.3, y - h * (0.28 + i * 0.08), x + w * 0.3, y - h * (0.28 + i * 0.08), 0.9, 0.5);
  };

  /* 曼谷郑王庙：中央塔与四小塔 */
  L2.watArun = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 520, w = o.w || 240;
    for (const s of [-1, 1]) {
      const px = x + s * w * 0.4;
      box(g, px - w * 0.08, y - h * 0.3, w * 0.16, h * 0.3, "#d9d1be");
      g.path([[px - w * 0.1, y - h * 0.3], [px, y - h * 0.46], [px + w * 0.1, y - h * 0.3]], { fill: "#c9bfa9", lw: 1.8 });
    }
    box(g, x - w * 0.2, y - h * 0.24, w * 0.4, h * 0.24, "#d9d1be");
    for (let i = 0; i < 4; i++) {
      const ww = w * (0.52 - i * 0.09);
      const yy = y - h * (0.3 + i * 0.13);
      box(g, x - ww / 2, yy, ww, h * 0.1, "#e0d7c3");
      g.path([[x - ww * 0.55, yy + 2], [x - ww * 0.3, yy - 12], [x, yy - 18], [x + ww * 0.3, yy - 12], [x + ww * 0.55, yy + 2], [x + ww * 0.28, yy + 4], [x - ww * 0.28, yy + 4]], { fill: "#c9bfa9", lw: 2 });
    }
    g.path([[x - w * 0.1, y - h * 0.82], [x, y - h], [x + w * 0.1, y - h * 0.82]], { fill: "#d9d1be", lw: 2 });
  };

  /* 曼谷玛哈那空：像素塔 */
  L2.mahanakhon = function (g, o) {
    const c = pal(o), x = o.x, y = o.y, h = o.h;
    const w = o.w || h * 0.2;
    const rows = 12;
    for (let r = 0; r < rows; r++) {
      const t = r / rows;
      const ww = w * (1 - t * 0.18);
      const yy = y - h * (t + 1 / rows);
      const cells = 5;
      for (let i = 0; i < cells; i++) {
        if ((r * 7 + i * 3) % 4 === 0) continue;
        box(g, x - ww / 2 + i * ww / cells, yy, ww / cells - 2, h / rows - 2, "#b7c0bd", { lw: 0.8 });
      }
    }
    line(g, x, y - h, x, y - h * 1.06, 1.6);
  };
})();
