/* 地标剪影：从纸面远处露出的城市识别点。 */
(function () {
  const L = {};

  function finish(g, pts, fill, lw, close) {
    g.path(pts, { fill, stroke: true, lw: lw || 2.4 });
  }

  /* 中式塔：层层屋檐 + 塔刹 */
  L.pagoda = function (g, o) {
    const n = o.tiers || 7;
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const w0 = o.w || h * 0.42;
    const body = o.c.body || "#d9cfbf";
    const roof = o.c.roof || "#5d6158";
    const plinth = h * 0.09;
    const tierH = (h - plinth - h * 0.12) / n;
    g.rect(x - w0 * 0.62, base - plinth, w0 * 1.24, plinth, { fill: o.c.base || "#cfc6b5", lw: 2.2 });
    // 连续塔身，避免飞檐之间露出空白
    g.path([[x - w0 * 0.35, base - plinth], [x - w0 * 0.2, base - plinth - n * tierH], [x + w0 * 0.2, base - plinth - n * tierH], [x + w0 * 0.35, base - plinth]], { fill: body, lw: 1.8 });
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const w = w0 * (1 - t * 0.5);
      const yTop = base - plinth - (i + 1) * tierH;
      const yBase = base - plinth - i * tierH;
      // 塔身
      g.rect(x - w * 0.34, yTop, w * 0.68, tierH + 2, { fill: body, lw: 1.9, fillOffset: 1.2, fillOffsetY: 1.6 });
      // 窗
      if (i < n - 1) {
        g.rect(x - w * 0.07, yTop + tierH * 0.28, w * 0.14, tierH * 0.4, { fill: o.c.dark || "#4c4a42", stroke: false });
      }
      // 飞檐
      const ey = yBase - tierH * 0.12;
      const ew = w * 0.72;
      const pts = [
        [x - ew - 14, ey + 4],
        [x - ew - 6, ey - 7],
        [x - ew * 0.55, ey - 13],
        [x, ey - 16],
        [x + ew * 0.55, ey - 13],
        [x + ew + 6, ey - 7],
        [x + ew + 14, ey + 4],
        [x + ew * 0.5, ey + 1],
        [x - ew * 0.5, ey + 1]
      ];
      g.path(pts, { fill: roof, lw: 2.1, fillOffset: 1.2, fillOffsetY: 1.8 });
      // 檐下阴影
      g.line(x - ew * 0.5, ey + 1, x + ew * 0.5, ey + 1, { lw: 1.2, alpha: 0.5 });
    }
    const topY = base - plinth - n * tierH;
    g.line(x, topY, x, topY - h * 0.1, { lw: 2.2 });
    for (let k = 0; k < 3; k++) {
      g.circle(x, topY - h * 0.012 - k * 9, 5 - k, { fill: o.c.accent || "#a56445", lw: 1.2, n: 8 });
    }
    g.circle(x, topY - h * 0.108, 6, { fill: o.c.accent || "#a56445", lw: 1.4, n: 9 });
  };

  /* 中式楼阁：宽屋檐、栏杆、多层 */
  L.pavilion = function (g, o) {
    const n = o.tiers || 3;
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const w0 = o.w || h * 0.7;
    const body = o.c.body || "#a55b45";
    const roof = o.c.roof || "#4f554f";
    const plinth = h * 0.1;
    g.rect(x - w0 * 0.68, base - plinth, w0 * 1.36, plinth, { fill: o.c.base || "#cfc5b2", lw: 2.2 });
    const bodyTop = base - plinth;
    const levelH = (h - plinth) / (n + 0.55);
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const w = w0 * (1 - t * 0.22);
      const yTop = bodyTop - (i + 1) * levelH;
      g.rect(x - w * 0.4, yTop, w * 0.8, levelH, { fill: body, lw: 2, fillOffset: 1.2, fillOffsetY: 1.6 });
      // 窗与栏杆
      g.rect(x - w * 0.3, yTop + levelH * 0.22, w * 0.6, levelH * 0.34, { fill: o.c.dark || "#4b433a", stroke: false });
      g.line(x - w * 0.34, yTop + levelH * 0.7, x + w * 0.34, yTop + levelH * 0.7, { lw: 1.4 });
      for (let k = -2; k <= 2; k++) g.line(x + k * w * 0.12, yTop + levelH * 0.7, x + k * w * 0.12, yTop + levelH * 0.86, { lw: 1 });
      // 大屋顶
      const ey = yTop;
      const ew = w * 0.5;
      const pts = [
        [x - ew - 20, ey + 2],
        [x - ew - 10, ey - 14],
        [x - ew * 0.5, ey - 24],
        [x, ey - 30],
        [x + ew * 0.5, ey - 24],
        [x + ew + 10, ey - 14],
        [x + ew + 20, ey + 2],
        [x + ew * 0.55, ey - 1],
        [x - ew * 0.55, ey - 1]
      ];
      g.path(pts, { fill: roof, lw: 2.2, fillOffset: 1.3, fillOffsetY: 1.9 });
    }
    const topY = bodyTop - n * levelH;
    g.line(x, topY - 28, x, topY - h * 0.07, { lw: 2 });
    g.circle(x, topY - h * 0.07, 4, { fill: o.c.accent || "#b26b4c", lw: 1.2 });
  };

  /* 东方明珠：三球 + 斜撑 */
  L.orientalPearl = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const lowerY = base - h * 0.34;
    const upperY = base - h * 0.68;
    const topY = base - h * 0.82;
    g.line(x - h * 0.16, base, x - h * 0.035, lowerY, { lw: 5 });
    g.line(x + h * 0.16, base, x + h * 0.035, lowerY, { lw: 5 });
    g.line(x, base, x, lowerY, { lw: 2 });
    g.circle(x, lowerY, h * 0.13, { fill: c.body || "#c07f72", lw: 2.6 });
    g.line(x - h * 0.02, lowerY - h * 0.13, x - h * 0.02, upperY + h * 0.1, { lw: 4 });
    g.line(x + h * 0.02, lowerY - h * 0.13, x + h * 0.02, upperY + h * 0.1, { lw: 4 });
    g.circle(x, upperY, h * 0.095, { fill: c.body || "#c07f72", lw: 2.4 });
    g.circle(x, topY, h * 0.045, { fill: c.accent || "#b45a4e", lw: 2 });
    g.line(x, topY - h * 0.045, x, base - h * 0.98, { lw: 2 });
    // 球体横带
    g.line(x - h * 0.11, lowerY - h * 0.02, x + h * 0.11, lowerY - h * 0.02, { lw: 1.4, alpha: 0.65 });
    g.line(x - h * 0.08, upperY, x + h * 0.08, upperY, { lw: 1.3, alpha: 0.65 });
  };

  /* 广州塔：双曲塔身 + 天线 */
  L.cantonTower = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const waistY = base - h * 0.64;
    const topY = base - h * 0.92;
    const pts = [
      [x - h * 0.17, base],
      [x - h * 0.05, base - h * 0.3],
      [x - h * 0.035, waistY],
      [x - h * 0.075, topY],
      [x + h * 0.075, topY],
      [x + h * 0.035, waistY],
      [x + h * 0.05, base - h * 0.3],
      [x + h * 0.17, base]
    ];
    g.path(pts, { fill: c.body || "#c9c3b7", lw: 2.6, fillAlpha: 0.85 });
    for (let i = 1; i < 9; i++) {
      const t = i / 10;
      const y = base - h * t * 0.9;
      const w = Math.abs(x - (x - h * 0.17 + (h * 0.135) * Math.sin(t * Math.PI))) * 2;
      const half = h * 0.17 * (1 - t * 0.55) * (0.55 + 0.45 * Math.sin(t * Math.PI));
      g.line(x - half, y, x + half, y, { lw: 1, alpha: 0.55 });
    }
    for (let i = 0; i < 8; i++) {
      const t = i / 8;
      const y1 = base - h * 0.02 - t * h * 0.86;
      const y2 = base - h * 0.02 - (t + 0.12) * h * 0.86;
      g.line(x - h * 0.16 * (1 - t * 0.6), y1, x + h * 0.13 * (1 - t * 0.6), y2, { lw: 0.9, alpha: 0.4 });
    }
    g.line(x, topY, x, base - h * 1.02, { lw: 2.2 });
    g.circle(x, base - h * 0.72, 4, { fill: c.accent || "#b45a4e", lw: 1.2 });
  };

  /* 平安金融中心：渐收的方塔 */
  L.pingan = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const w = h * 0.22;
    const pts = [
      [x - w, base],
      [x - w * 0.83, base - h * 0.94],
      [x + w * 0.83, base - h * 0.94],
      [x + w, base]
    ];
    g.path(pts, { fill: o.c.body || "#b9c2c4", lw: 2.6 });
    for (let i = -3; i <= 3; i++) {
      g.line(x + i * w * 0.22, base, x + i * w * 0.18, base - h * 0.93, { lw: 1, alpha: 0.55 });
    }
    g.line(x, base - h * 0.94, x, base - h, { lw: 2 });
    g.rect(x - w * 0.55, base - h * 0.62, w * 1.1, h * 0.03, { fill: o.c.accent || "#7e9aa6", stroke: false, fillAlpha: 0.5 });
  };

  /* 埃菲尔铁塔 */
  L.eiffel = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const y1 = base - h * 0.28;
    const y2 = base - h * 0.55;
    const y3 = base - h * 0.8;
    const pts = [
      [x - h * 0.2, base],
      [x - h * 0.075, y1],
      [x - h * 0.045, y2],
      [x - h * 0.02, y3],
      [x - h * 0.012, base - h * 0.96],
      [x + h * 0.012, base - h * 0.96],
      [x + h * 0.02, y3],
      [x + h * 0.045, y2],
      [x + h * 0.075, y1],
      [x + h * 0.2, base]
    ];
    g.path(pts, { fill: c.body || "#8c7a66", lw: 2.4, fillAlpha: 0.92 });
    // 拱
    g.path([[x - h * 0.14, base], [x - h * 0.06, base - h * 0.2], [x, base - h * 0.24], [x + h * 0.06, base - h * 0.2], [x + h * 0.14, base]], { stroke: true, lw: 2.2 });
    for (const [yy, ww] of [[y1, 0.085], [y2, 0.055], [y3, 0.035]]) {
      g.line(x - h * ww, yy, x + h * ww, yy, { lw: 2.2 });
    }
    for (let i = 0; i < 8; i++) {
      const t = i / 8;
      g.line(x - h * (0.17 - t * 0.14), base - h * t * 0.5, x + h * (0.12 - t * 0.1), base - h * (t + 0.15) * 0.5, { lw: 0.9, alpha: 0.5 });
    }
    g.line(x, base - h * 0.96, x, base - h * 1.02, { lw: 1.8 });
  };

  /* 东京塔：红白格构 */
  L.tokyoTower = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const pts = [
      [x - h * 0.18, base],
      [x - h * 0.075, base - h * 0.36],
      [x - h * 0.045, base - h * 0.66],
      [x - h * 0.022, base - h * 0.96],
      [x + h * 0.022, base - h * 0.96],
      [x + h * 0.045, base - h * 0.66],
      [x + h * 0.075, base - h * 0.36],
      [x + h * 0.18, base]
    ];
    g.path(pts, { fill: c.body || "#b55a4a", lw: 2.4 });
    for (let i = 0; i < 4; i++) {
      const y = base - h * (0.22 + i * 0.2);
      const w = h * (0.11 - i * 0.022);
      g.rect(x - w, y, w * 2, h * 0.035, { fill: c.light || "#e7ddc9", lw: 1.6 });
    }
    for (let i = 0; i < 10; i++) {
      const t = i / 10;
      g.line(x - h * 0.16 * (1 - t * 0.85), base - h * t * 0.92, x + h * 0.1 * (1 - t * 0.8), base - h * (t + 0.1) * 0.92, { lw: 0.9, alpha: 0.45 });
    }
    g.line(x, base - h * 0.96, x, base - h * 1.02, { lw: 1.6 });
  };

  /* 太空针 */
  L.spaceNeedle = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const y = base - h * 0.6;
    g.line(x - h * 0.12, base, x - h * 0.025, y, { lw: 4 });
    g.line(x + h * 0.12, base, x + h * 0.025, y, { lw: 4 });
    g.line(x, base, x, y, { lw: 3 });
    g.path([[x - h * 0.13, y], [x - h * 0.11, y - h * 0.055], [x + h * 0.11, y - h * 0.055], [x + h * 0.13, y], [x + h * 0.08, y + h * 0.045], [x - h * 0.08, y + h * 0.045]], { fill: c.body || "#b9b3a5", lw: 2.2 });
    g.line(x, y - h * 0.055, x, base - h * 0.98, { lw: 2 });
    g.circle(x, base - h * 0.8, h * 0.018, { fill: c.accent || "#b45a4e", lw: 1.2 });
    g.line(x - h * 0.1, y - h * 0.02, x + h * 0.1, y - h * 0.02, { lw: 1.2 });
  };

  /* 帝国大厦 */
  L.empireState = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const tiers = [
      [0.24, 0.36],
      [0.17, 0.58],
      [0.12, 0.74],
      [0.075, 0.86],
      [0.035, 0.93]
    ];
    let prev = base;
    tiers.forEach(([w, top], i) => {
      const y = base - h * top;
      g.rect(x - h * w, y, h * w * 2, prev - y + 2, { fill: c.body || "#a99b86", lw: 2, fillOffset: 1.2, fillOffsetY: 1.6 });
      prev = y;
    });
    for (let i = 0; i < 9; i++) {
      g.line(x - h * 0.12, base - h * 0.45 - i * h * 0.045, x + h * 0.12, base - h * 0.45 - i * h * 0.045, { lw: 0.9, alpha: 0.35 });
    }
    g.line(x, base - h * 0.93, x, base - h * 1.02, { lw: 2 });
  };

  /* 大本钟 */
  L.bigBen = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const w = h * 0.19;
    g.rect(x - w * 1.35, base - h * 0.12, w * 2.7, h * 0.12, { fill: c.body || "#b7a184", lw: 2 });
    g.rect(x - w, base - h * 0.78, w * 2, h * 0.66, { fill: c.body || "#b7a184", lw: 2.2, fillOffset: 1.3, fillOffsetY: 1.8 });
    // 竖向线脚
    for (const dx of [-0.6, -0.2, 0.2, 0.6]) g.line(x + dx * w, base - h * 0.78, x + dx * w, base - h * 0.14, { lw: 1, alpha: 0.5 });
    // 钟
    g.circle(x, base - h * 0.66, w * 0.62, { fill: c.light || "#efe4cb", lw: 2 });
    g.line(x, base - h * 0.66, x, base - h * 0.66 - w * 0.42, { lw: 2 });
    g.line(x, base - h * 0.66, x + w * 0.3, base - h * 0.66 + w * 0.12, { lw: 2 });
    // 尖顶
    g.path([[x - w, base - h * 0.78], [x - w * 0.7, base - h * 0.86], [x, base - h * 0.98], [x + w * 0.7, base - h * 0.86], [x + w, base - h * 0.78]], { fill: c.roof || "#5b5e57", lw: 2.2 });
    g.line(x, base - h * 0.98, x, base - h * 1.03, { lw: 1.8 });
  };

  /* 威尼斯钟楼 */
  L.campanile = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const w = h * 0.15;
    g.rect(x - w, base - h * 0.82, w * 2, h * 0.82, { fill: c.body || "#a76a4f", lw: 2.4, fillOffset: 1.4, fillOffsetY: 1.8 });
    g.rect(x - w * 1.05, base - h * 0.86, w * 2.1, h * 0.05, { fill: c.light || "#e6dbc4", lw: 1.8 });
    for (let i = 0; i < 4; i++) g.line(x - w + i * w * 0.66, base - h * 0.8, x - w + i * w * 0.66, base - h * 0.04, { lw: 0.8, alpha: 0.35 });
    g.rect(x - w * 0.8, base - h * 0.94, w * 1.6, h * 0.1, { fill: c.light || "#e6dbc4", lw: 2 });
    g.path([[x - w * 1.05, base - h * 0.94], [x, base - h * 1.03], [x + w * 1.05, base - h * 0.94]], { fill: c.roof || "#5c6b5c", lw: 2.2 });
    g.line(x, base - h * 1.03, x, base - h * 1.07, { lw: 1.4 });
  };

  /* 圣彼得大教堂：柱廊 + 穹顶 */
  L.stPeters = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const drumY = base - h * 0.52;
    // 立面
    g.rect(x - h * 0.28, base - h * 0.34, h * 0.56, h * 0.34, { fill: c.body || "#d6c39e", lw: 2.2 });
    for (let i = 0; i < 6; i++) {
      const cx = x - h * 0.22 + i * h * 0.088;
      g.line(cx, base - h * 0.3, cx, base - h * 0.04, { lw: 3 });
    }
    g.line(x - h * 0.26, base - h * 0.34, x + h * 0.26, base - h * 0.34, { lw: 2 });
    // 鼓座
    g.rect(x - h * 0.19, drumY - h * 0.12, h * 0.38, h * 0.16, { fill: c.body || "#d6c39e", lw: 2.2 });
    for (let i = 0; i < 5; i++) g.line(x - h * 0.15 + i * h * 0.075, drumY - h * 0.1, x - h * 0.15 + i * h * 0.075, drumY + h * 0.02, { lw: 1.4, alpha: 0.6 });
    // 穹顶
    g.path([[x - h * 0.19, drumY - h * 0.12], [x - h * 0.16, drumY - h * 0.36], [x, drumY - h * 0.46], [x + h * 0.16, drumY - h * 0.36], [x + h * 0.19, drumY - h * 0.12]], { fill: c.roof || "#a89b82", lw: 2.4 });
    for (let i = -3; i <= 3; i++) {
      g.line(x + i * h * 0.045, drumY - h * 0.22, x + i * h * 0.03, drumY - h * 0.43, { lw: 0.9, alpha: 0.5 });
    }
    g.rect(x - h * 0.035, drumY - h * 0.55, h * 0.07, h * 0.1, { fill: c.light || "#efe4cb", lw: 1.8 });
    g.line(x, drumY - h * 0.55, x, drumY - h * 0.6, { lw: 1.6 });
    // 两侧小穹顶
    for (const dx of [-0.25, 0.25]) {
      g.path([[x + h * dx - h * 0.055, drumY - h * 0.12], [x + h * dx, drumY - h * 0.26], [x + h * dx + h * 0.055, drumY - h * 0.12]], { fill: c.roof || "#a89b82", lw: 1.8 });
    }
  };

  /* 洋葱顶群：莫斯科 / 圣彼得堡 / 哈尔滨 */
  L.onionDomes = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const domes = o.domes || [
      [0, 0.58, 0.16, c.roof],
      [-0.26, 0.4, 0.1, c.body],
      [0.26, 0.42, 0.11, c.body],
      [-0.12, 0.5, 0.09, c.accent],
      [0.14, 0.52, 0.1, c.accent]
    ];
    // 主体
    g.rect(x - h * 0.34, base - h * 0.3, h * 0.68, h * 0.3, { fill: c.body || "#b05b4e", lw: 2.2 });
    for (let i = 0; i < 7; i++) g.line(x - h * 0.3 + i * h * 0.1, base - h * 0.28, x - h * 0.3 + i * h * 0.1, base - h * 0.02, { lw: 0.9, alpha: 0.35 });
    for (const [dx, top, w, col] of domes) {
      const cx = x + h * dx;
      const y0 = base - h * 0.3;
      const dh = h * top * 0.5;
      g.rect(cx - h * w * 0.55, y0 - dh * 0.18, h * w * 1.1, dh * 0.2, { fill: c.light || "#e8dcc2", lw: 1.6 });
      const pts = [
        [cx - h * w * 0.7, y0 - dh * 0.16],
        [cx - h * w * 0.75, y0 - dh * 0.5],
        [cx - h * w * 0.28, y0 - dh * 0.82],
        [cx, y0 - dh],
        [cx + h * w * 0.28, y0 - dh * 0.82],
        [cx + h * w * 0.75, y0 - dh * 0.5],
        [cx + h * w * 0.7, y0 - dh * 0.16]
      ];
      g.path(pts, { fill: col || c.roof || "#5f7a63", lw: 2, fillOffset: 1.1, fillOffsetY: 1.6 });
      g.line(cx, y0 - dh, cx, y0 - dh - h * 0.035, { lw: 1.6 });
      g.line(cx - 3, y0 - dh - h * 0.012, cx + 3, y0 - dh - h * 0.012, { lw: 1.6 });
    }
  };

  /* 圣索菲亚：砖红主体 + 绿色大穹顶 */
  L.sophia = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    g.rect(x - h * 0.32, base - h * 0.34, h * 0.64, h * 0.34, { fill: c.body || "#9d5f4b", lw: 2.2 });
    // 拱窗
    for (let i = 0; i < 5; i++) {
      const cx = x - h * 0.24 + i * h * 0.12;
      g.arch(cx - h * 0.035, base - h * 0.27, h * 0.07, h * 0.2, { fill: c.dark || "#5a4038", lw: 1.6 });
    }
    // 鼓座
    g.rect(x - h * 0.2, base - h * 0.52, h * 0.4, h * 0.2, { fill: c.body || "#9d5f4b", lw: 2 });
    for (let i = 0; i < 6; i++) {
      const a = -0.7 + i * 0.28;
      g.arch(x + Math.sin(a) * h * 0.15 - h * 0.025, base - h * 0.49, h * 0.05, h * 0.12, { fill: c.dark || "#5a4038", lw: 1.2 });
    }
    // 穹顶
    g.path([[x - h * 0.21, base - h * 0.52], [x - h * 0.2, base - h * 0.66], [x, base - h * 0.78], [x + h * 0.2, base - h * 0.66], [x + h * 0.21, base - h * 0.52]], { fill: c.roof || "#5c705c", lw: 2.4 });
    g.line(x, base - h * 0.78, x, base - h * 0.86, { lw: 2 });
    g.line(x - 3, base - h * 0.8, x + 3, base - h * 0.8, { lw: 2 });
    // 两侧小穹顶
    for (const dx of [-0.33, 0.33]) {
      g.path([[x + h * dx - h * 0.055, base - h * 0.34], [x + h * dx, base - h * 0.46], [x + h * dx + h * 0.055, base - h * 0.34]], { fill: c.roof || "#5c705c", lw: 1.8 });
    }
  };

  /* 勃兰登堡门 */
  L.brandenburg = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const w = h * 0.62;
    g.rect(x - w * 0.62, base - h * 0.16, w * 1.24, h * 0.16, { fill: c.body || "#c9bda6", lw: 2 });
    g.rect(x - w * 0.5, base - h * 0.16, w, h * 0.5, { fill: c.body || "#c9bda6", lw: 2.2 });
    for (let i = 0; i < 6; i++) {
      const cx = x - w * 0.42 + i * w * 0.168;
      g.rect(cx - w * 0.022, base - h * 0.66, w * 0.044, h * 0.5, { fill: c.light || "#e8dcc2", lw: 1.4 });
    }
    g.rect(x - w * 0.56, base - h * 0.72, w * 1.12, h * 0.07, { fill: c.roof || "#8b8272", lw: 2 });
    // 四马战车
    g.rect(x - w * 0.12, base - h * 0.82, w * 0.24, h * 0.1, { fill: c.body || "#c9bda6", lw: 1.6 });
    for (let i = 0; i < 4; i++) g.rect(x - w * 0.1 + i * w * 0.04, base - h * 0.9, w * 0.025, h * 0.08, { fill: c.roof || "#5b5b52", stroke: false });
    g.line(x, base - h * 0.9, x, base - h * 0.96, { lw: 1.6 });
    // 侧柱
    for (const dx of [-0.6, 0.6]) g.rect(x + w * dx - w * 0.055, base - h * 0.34, w * 0.11, h * 0.18, { fill: c.body || "#c9bda6", lw: 1.6 });
  };

  /* 光化门 */
  L.gwanghwamun = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const w = h * 0.68;
    g.rect(x - w * 0.5, base - h * 0.3, w, h * 0.3, { fill: c.base || "#b9b09d", lw: 2.2 });
    for (const dx of [-0.24, 0, 0.24]) g.arch(x + w * dx - w * 0.085, base - h * 0.26, w * 0.17, h * 0.24, { fill: c.dark || "#4b443b", lw: 1.6 });
    // 木构
    g.rect(x - w * 0.38, base - h * 0.46, w * 0.76, h * 0.16, { fill: c.body || "#9c5f49", lw: 2 });
    for (let i = 0; i < 7; i++) g.line(x - w * 0.34 + i * w * 0.11, base - h * 0.45, x - w * 0.34 + i * w * 0.11, base - h * 0.31, { lw: 1.4, alpha: 0.7 });
    // 双层屋顶
    for (let i = 0; i < 2; i++) {
      const y = base - h * (0.46 + i * 0.1);
      const rw = w * (0.58 - i * 0.08);
      g.path([[x - rw, y], [x - rw * 0.9, y - 8], [x - rw * 0.4, y - 16], [x, y - 19], [x + rw * 0.4, y - 16], [x + rw * 0.9, y - 8], [x + rw, y], [x + rw * 0.5, y - 3], [x - rw * 0.5, y - 3]], { fill: c.roof || "#4e5952", lw: 2 });
    }
    // 匾额
    g.rect(x - w * 0.1, base - h * 0.52, w * 0.2, h * 0.06, { fill: c.light || "#e8dcc2", lw: 1.4 });
  };

  /* 鼓楼 */
  L.drumTower = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const w = h * 0.62;
    g.rect(x - w * 0.5, base - h * 0.36, w, h * 0.36, { fill: c.base || "#a99f8d", lw: 2.2 });
    // 门洞
    g.arch(x - w * 0.13, base - h * 0.3, w * 0.26, h * 0.3, { fill: c.dark || "#4f4a40", lw: 1.8 });
    g.rect(x - w * 0.44, base - h * 0.58, w * 0.88, h * 0.22, { fill: c.body || "#a45a45", lw: 2.2 });
    for (let i = 0; i < 8; i++) g.line(x - w * 0.4 + i * w * 0.115, base - h * 0.55, x - w * 0.4 + i * w * 0.115, base - h * 0.38, { lw: 1.2, alpha: 0.6 });
    for (let i = 0; i < 2; i++) {
      const y = base - h * (0.58 + i * 0.11);
      const rw = w * (0.56 - i * 0.12);
      g.path([[x - rw, y], [x - rw * 0.88, y - 9], [x - rw * 0.4, y - 18], [x, y - 22], [x + rw * 0.4, y - 18], [x + rw * 0.88, y - 9], [x + rw, y], [x + rw * 0.5, y - 3], [x - rw * 0.5, y - 3]], { fill: c.roof || "#4f5850", lw: 2.2 });
    }
    g.line(x, base - h * 0.8, x, base - h * 0.84, { lw: 1.6 });
  };

  /* 洪崖洞：贴在崖壁上的吊脚楼 */
  L.hongyadong = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const rows = 6;
    for (let r = 0; r < rows; r++) {
      const w = h * (0.62 - r * 0.035);
      const y = base - (r + 1) * h * 0.12;
      const x0 = x - w / 2 + Math.sin(r * 1.3) * h * 0.03;
      g.rect(x0, y, w, h * 0.13, { fill: r % 2 ? c.body || "#8f5b45" : c.wall || "#c7a077", lw: 2, fillOffset: 1.1, fillOffsetY: 1.5 });
      // 每层小屋顶
      g.path([[x0 - 8, y], [x0 + w * 0.15, y - 9], [x0 + w * 0.5, y - 12], [x0 + w * 0.85, y - 9], [x0 + w + 8, y], [x0 + w * 0.5, y + 2]], { fill: c.roof || "#4c4a42", lw: 1.6 });
      // 窗
      const n = Math.max(3, Math.round(w / 34));
      for (let i = 0; i < n; i++) {
        g.rect(x0 + 10 + i * (w - 20) / n, y + h * 0.045, (w - 20) / n - 8, h * 0.045, { fill: c.light || "#e5c98d", lw: 1, fillAlpha: 0.9 });
      }
      // 吊脚柱
      for (const dx of [0.12, 0.88]) g.line(x0 + w * dx, y + h * 0.13, x0 + w * dx, y + h * 0.17, { lw: 1.4 });
    }
    // 崖体
    g.path([[x - h * 0.38, base], [x - h * 0.3, base - h * 0.74], [x - h * 0.18, base - h * 0.8], [x + h * 0.1, base - h * 0.72], [x + h * 0.34, base]], { fill: c.cliff || "#7f7b6a", lw: 2, fillAlpha: 0.35, stroke: false });
  };

  /* 大理三塔 */
  L.threePagodas = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    L.pagoda(g, { x: x, y: base, h: h, tiers: 16, w: h * 0.13, c: Object.assign({}, c, { body: c.light || "#e4dbc6" }) });
    L.pagoda(g, { x: x - h * 0.3, y: base, h: h * 0.66, tiers: 10, w: h * 0.09, c: Object.assign({}, c, { body: c.light || "#e4dbc6" }) });
    L.pagoda(g, { x: x + h * 0.3, y: base, h: h * 0.62, tiers: 10, w: h * 0.085, c: Object.assign({}, c, { body: c.light || "#e4dbc6" }) });
  };

  /* 栈桥回澜阁：水中八角亭 */
  L.pierPavilion = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    // 栈桥
    g.rect(x - h * 0.5, base - h * 0.05, h, h * 0.05, { fill: c.base || "#b8ab93", lw: 1.8 });
    for (let i = -3; i <= 3; i++) g.line(x + i * h * 0.12, base - h * 0.05, x + i * h * 0.12, base, { lw: 1.2 });
    // 亭身
    g.rect(x - h * 0.16, base - h * 0.3, h * 0.32, h * 0.25, { fill: c.body || "#b05f47", lw: 2 });
    for (let i = 0; i < 4; i++) g.line(x - h * 0.12 + i * h * 0.08, base - h * 0.28, x - h * 0.12 + i * h * 0.08, base - h * 0.07, { lw: 1.2, alpha: 0.7 });
    // 双层八角顶
    for (let i = 0; i < 2; i++) {
      const y = base - h * (0.3 + i * 0.09);
      const rw = h * (0.26 - i * 0.05);
      g.path([[x - rw, y], [x - rw * 0.8, y - 8], [x - rw * 0.35, y - 15], [x, y - 18], [x + rw * 0.35, y - 15], [x + rw * 0.8, y - 8], [x + rw, y], [x + rw * 0.45, y - 2], [x - rw * 0.45, y - 2]], { fill: c.roof || "#4e5b58", lw: 2 });
    }
    g.line(x, base - h * 0.48, x, base - h * 0.52, { lw: 1.6 });
  };

  /* 江南石拱桥 */
  L.stoneBridge = function (g, o) {
    const x = o.x;
    const base = o.y;
    const h = o.h;
    const c = o.c;
    const w = h * 1.5;
    g.path([[x - w / 2, base], [x - w * 0.42, base - h * 0.55], [x - w * 0.2, base - h * 0.72], [x, base - h * 0.78], [x + w * 0.2, base - h * 0.72], [x + w * 0.42, base - h * 0.55], [x + w / 2, base]], { fill: c.body || "#b8b0a0", lw: 2.2 });
    g.path([[x - w * 0.15, base], [x - w * 0.12, base - h * 0.4], [x, base - h * 0.5], [x + w * 0.12, base - h * 0.4], [x + w * 0.15, base]], { fill: c.paper || "#f4efe4", lw: 1.8 });
    // 石阶
    for (let i = 0; i < 6; i++) {
      g.line(x - w * 0.4 + i * w * 0.05, base - h * (0.5 - i * 0.08), x - w * 0.34 + i * w * 0.05, base - h * (0.5 - i * 0.08), { lw: 1.2, alpha: 0.6 });
    }
  };

  /* 现代玻璃楼群（远景补白） */
  L.skyline = function (g, o) {
    const x = o.x;
    const base = o.y;
    const w = o.w;
    const h = o.h;
    const c = o.c;
    let cx = x - w / 2;
    while (cx < x + w / 2) {
      const bw = 26 + g.r(0, 34);
      const bh = h * (0.35 + g.r(0, 0.62));
      g.rect(cx, base - bh, bw, bh, { fill: c.body || "#c3c3b6", lw: 1.4, fillAlpha: 0.75, stroke: true });
      for (let i = 0; i < Math.floor(bh / 26); i++) g.line(cx + 6, base - bh + 10 + i * 24, cx + bw - 6, base - bh + 10 + i * 24, { lw: 0.7, alpha: 0.35 });
      cx += bw + 8;
    }
  };

  window.Landmarks = L;
})();
