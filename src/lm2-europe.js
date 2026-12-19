/* 2.0 地标：欧洲。 */
(function () {
  const L2 = window.Landmarks2;
  const U = L2.u;
  const { pal, box, line, poly, winGrid, verticalWindows, roof, gable, dome, minaret, clock, mast } = U;

  /* 米兰大教堂：白色哥特尖塔群 */
  L2.duomoMilan = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 440, w = o.w || 460;
    box(g, x - w / 2, y - h * 0.46, w, h * 0.46, "#ddd3c1");
    g.path([[x - w * 0.5, y - h * 0.46], [x - w * 0.32, y - h * 0.56], [x, y - h * 0.6], [x + w * 0.32, y - h * 0.56], [x + w * 0.5, y - h * 0.46], [x + w * 0.3, y - h * 0.44], [x - w * 0.3, y - h * 0.44]], { fill: "#cfc4b0", lw: 2.2 });
    for (let i = 0; i < 5; i++) g.arch(x - w * 0.4 + i * w * 0.16, y - h * 0.26, w * 0.11, h * 0.26, { fill: "#8b8172", lw: 1.5 });
    g.circle(x, y - h * 0.34, w * 0.06, { fill: "#9f9482", lw: 1.6 });
    const spires = 11;
    for (let i = 0; i < spires; i++) {
      const sx = x - w * 0.46 + i * w * 0.092;
      const sh = h * (0.12 + (i % 3) * 0.08);
      g.path([[sx - 9, y - h * 0.56], [sx, y - h * 0.56 - sh], [sx + 9, y - h * 0.56]], { fill: "#e3dac8", lw: 1.5 });
      line(g, sx, y - h * 0.56 - sh, sx, y - h * 0.56 - sh - 10, 1.2);
    }
    g.path([[x - 12, y - h * 0.6], [x, y - h * 0.82], [x + 12, y - h * 0.6]], { fill: "#e3dac8", lw: 2 });
    g.circle(x, y - h * 0.84, 4, { fill: c.accent, lw: 1 });
  };

  /* 维也纳圣斯蒂芬：尖塔与彩瓦屋顶 */
  L2.stStephens = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 600, w = o.w || 340;
    box(g, x - w * 0.35, y - h * 0.58, w * 0.7, h * 0.58, "#b8a58c");
    g.line(x - w * 0.35, y - h * 0.58, x - w * 0.35, y - h * 0.86, { lw: 2.2 });
    g.path([[x - w * 0.42, y - h * 0.58], [x - w * 0.28, y - h * 0.62], [x - w * 0.16, y - h * 0.6], [x - w * 0.22, y - h * 0.58]], { fill: "#9a8b76", lw: 1.5 });
    for (let i = 0; i < 4; i++) line(g, x - w * 0.32, y - h * (0.62 + i * 0.06), x - w * 0.2, y - h * (0.62 + i * 0.06), 1, 0.4);
    g.path([[x - w * 0.42, y - h * 0.86], [x - w * 0.35, y - h * 1.08], [x - w * 0.28, y - h * 0.86]], { fill: "#8f7d64", lw: 2 });
    g.circle(x - w * 0.35, y - h * 0.92, 5, { fill: c.accent, lw: 1 });
    g.path([[x - w * 0.28, y - h * 0.58], [x - w * 0.05, y - h * 0.64], [x + w * 0.28, y - h * 0.58], [x + w * 0.25, y - h * 0.5], [x - w * 0.25, y - h * 0.5]], { fill: "#7d8f7d", lw: 2 });
    for (let i = 0; i < 5; i++) g.arch(x - w * 0.2 + i * w * 0.1, y - h * 0.4, w * 0.07, h * 0.2, { fill: "#6f6253", lw: 1.3 });
  };

  /* 苏黎世大教堂：双圆塔 */
  L2.grossmunster = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 400, w = o.w || 360;
    box(g, x - w * 0.5, y - h * 0.4, w, h * 0.4, "#b8ad9a");
    for (const s of [-1, 1]) {
      const tx = x + s * w * 0.27;
      box(g, tx - w * 0.09, y - h * 0.7, w * 0.18, h * 0.7, "#c4b9a5");
      dome(g, tx, y - h * 0.7, w * 0.1, "#7f8f7d", { lantern: true, accent: c.accent });
    }
    g.path([[x - w * 0.3, y - h * 0.4], [x, y - h * 0.46], [x + w * 0.3, y - h * 0.4], [x + w * 0.24, y - h * 0.34], [x - w * 0.24, y - h * 0.34]], { fill: "#9a8e7b", lw: 2 });
    for (let i = 0; i < 3; i++) g.arch(x - w * 0.16 + i * w * 0.14, y - h * 0.24, w * 0.08, h * 0.22, { fill: "#6c6052", lw: 1.4 });
  };

  /* 慕尼黑圣母教堂：红砖双塔洋葱顶 */
  L2.frauenkirche = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 480, w = o.w || 400;
    box(g, x - w * 0.5, y - h * 0.46, w, h * 0.46, "#b4836d");
    for (const s of [-1, 1]) {
      const tx = x + s * w * 0.3;
      box(g, tx - w * 0.09, y - h * 0.74, w * 0.18, h * 0.74, "#b4836d");
      g.path([[tx - w * 0.11, y - h * 0.74], [tx - w * 0.06, y - h * 0.82], [tx, y - h * 0.9], [tx + w * 0.06, y - h * 0.82], [tx + w * 0.11, y - h * 0.74]], { fill: "#6f7d6c", lw: 2 });
      g.circle(tx, y - h * 0.92, 3, { fill: c.accent, lw: 1 });
    }
    g.path([[x - w * 0.3, y - h * 0.46], [x, y - h * 0.54], [x + w * 0.3, y - h * 0.46], [x + w * 0.22, y - h * 0.38], [x - w * 0.22, y - h * 0.38]], { fill: "#8e6a58", lw: 2 });
    for (let i = 0; i < 4; i++) g.arch(x - w * 0.22 + i * w * 0.11, y - h * 0.28, w * 0.07, h * 0.24, { fill: "#6f5b4d", lw: 1.3 });
  };

  /* 伊斯坦布尔圣索菲亚：大穹顶与四宣礼塔 */
  L2.hagiaSophia = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 460, w = o.w || 620;
    box(g, x - w * 0.34, y - h * 0.34, w * 0.68, h * 0.34, "#c9a98a");
    dome(g, x, y - h * 0.34, w * 0.19, "#b98e72", { lantern: true, accent: c.accent });
    dome(g, x - w * 0.3, y - h * 0.3, w * 0.12, "#c3a083", { lantern: false });
    dome(g, x + w * 0.3, y - h * 0.3, w * 0.12, "#c3a083", { lantern: false });
    for (const s of [-1, 1]) {
      minaret(g, x + s * w * 0.45, y, h * 0.9, w * 0.035, "#c9b59b", "#8f8a7d");
      minaret(g, x + s * w * 0.36, y, h * 0.74, w * 0.03, "#c9b59b", "#8f8a7d");
    }
    for (let i = 0; i < 7; i++) g.arch(x - w * 0.28 + i * w * 0.093, y - h * 0.26, w * 0.055, h * 0.18, { fill: "#7a6758", lw: 1.2 });
  };

  /* 布拉格查理大桥：石拱与桥塔 */
  L2.charlesBridge = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 300, w = o.w || 640;
    box(g, x - w / 2, y - h * 0.18, w, h * 0.12, "#b7ab96");
    for (let i = 0; i < 5; i++) {
      const ax = x - w * 0.4 + i * w * 0.2;
      g.arch(ax - w * 0.07, y - h * 0.16, w * 0.14, h * 0.16, { stroke: true, lw: 2 });
    }
    box(g, x - w * 0.3, y - h * 0.62, w * 0.06, h * 0.4, "#9e9280");
    box(g, x - w * 0.33, y - h * 0.66, w * 0.12, h * 0.06, "#7d7263");
    for (let i = 0; i < 5; i++) line(g, x - w * 0.4 + i * w * 0.2, y - h * 0.18, x - w * 0.38 + i * w * 0.2, y - h * 0.34, 1.4, 0.6);
    for (let i = 0; i < 6; i++) g.circle(x - w * 0.4 + i * w * 0.16, y - h * 0.38, 4, { fill: "#8d8577", lw: 1 });
  };

  /* 罗马斗兽场 */
  L2.colosseum = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 380, w = o.w || 560;
    g.path([[x - w / 2, y], [x - w * 0.48, y - h * 0.7], [x - w * 0.3, y - h * 0.92], [x + w * 0.3, y - h * 0.92], [x + w * 0.48, y - h * 0.7], [x + w / 2, y]], { fill: "#c6b294", lw: 2.4 });
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i < 8; i++) {
        const aw = w * 0.085;
        const ax = x - w * 0.4 + i * w * 0.1;
        const ay = y - h * (0.16 + r * 0.22);
        g.arch(ax, ay - h * 0.16, aw, h * 0.15, { fill: r === 0 ? "#6f6355" : "#8f806b", lw: 1.2 });
      }
    }
    for (let i = 0; i < 8; i++) line(g, x - w * 0.44, y - h * (0.18 + i * 0.08), x + w * 0.44, y - h * (0.18 + i * 0.08), 0.8, 0.3);
  };

  /* 都柏林半便士桥：白色铸铁拱桥 */
  L2.hapennyBridge = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 240, w = o.w || 520;
    g.path([[x - w / 2, y], [x - w * 0.36, y - h * 0.72], [x, y - h * 0.9], [x + w * 0.36, y - h * 0.72], [x + w / 2, y], [x + w * 0.42, y - h * 0.06], [x - w * 0.42, y - h * 0.06]], { fill: "#e7dfd0", lw: 2.2, alpha: 0.9 });
    for (let i = 0; i < 5; i++) line(g, x - w * 0.38 + i * w * 0.19, y - h * 0.04, x - w * 0.38 + i * w * 0.19, y - h * 0.6, 1.2, 0.5);
    g.line(x - w * 0.4, y - h * 0.72, x + w * 0.4, y - h * 0.72, { lw: 2 });
  };

  /* 里斯本贝伦塔 */
  L2.belemTower = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 400, w = o.w || 300;
    box(g, x - w * 0.4, y - h * 0.12, w * 0.8, h * 0.12, "#c9b79a");
    box(g, x - w * 0.32, y - h * 0.58, w * 0.64, h * 0.46, "#d2c0a2");
    for (const s of [-1, 1]) {
      const tx = x + s * w * 0.38;
      box(g, tx - w * 0.09, y - h * 0.46, w * 0.18, h * 0.46, "#c9b79a");
      g.path([[tx - w * 0.12, y - h * 0.46], [tx, y - h * 0.56], [tx + w * 0.12, y - h * 0.46]], { fill: "#b8a586", lw: 1.8 });
    }
    box(g, x - w * 0.22, y - h * 0.68, w * 0.44, h * 0.1, "#c9b79a");
    for (let i = 0; i < 3; i++) g.arch(x - w * 0.18 + i * w * 0.12, y - h * 0.4, w * 0.07, h * 0.16, { fill: "#6c6052", lw: 1.2 });
    g.path([[x - w * 0.12, y - h * 0.68], [x, y - h * 0.8], [x + w * 0.12, y - h * 0.68]], { fill: "#b8a586", lw: 1.8 });
  };

  /* 马德里阿尔卡拉门 */
  L2.puertaAlcala = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 300, w = o.w || 460;
    box(g, x - w / 2, y - h * 0.7, w, h * 0.7, "#d4c6b0");
    for (let i = -1; i <= 1; i++) g.arch(x + i * w * 0.27 - w * 0.08, y - h * 0.42, w * 0.16, h * 0.42, { fill: "#6e6254", lw: 1.8 });
    for (let i = 0; i < 4; i++) box(g, x - w * 0.4 + i * w * 0.23, y - h * 0.56, w * 0.08, h * 0.4, "#e0d3be");
    g.path([[x - w * 0.48, y - h * 0.7], [x - w * 0.3, y - h * 0.8], [x, y - h * 0.84], [x + w * 0.3, y - h * 0.8], [x + w * 0.48, y - h * 0.7], [x + w * 0.3, y - h * 0.68], [x - w * 0.3, y - h * 0.68]], { fill: "#c4b59e", lw: 2 });
    for (let i = 0; i < 3; i++) g.circle(x - w * 0.2 + i * w * 0.2, y - h * 0.74, 4, { fill: c.accent, lw: 1 });
  };

  /* 墨西哥城美术宫：白大理石穹顶 */
  L2.bellasArtes = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 420, w = o.w || 460;
    box(g, x - w / 2, y - h * 0.4, w, h * 0.4, "#e2d9c8");
    dome(g, x, y - h * 0.4, w * 0.18, "#d9a05e", { lantern: true, accent: c.accent });
    dome(g, x - w * 0.3, y - h * 0.34, w * 0.09, "#c9a06e", { lantern: false });
    dome(g, x + w * 0.3, y - h * 0.34, w * 0.09, "#c9a06e", { lantern: false });
    for (let i = 0; i < 4; i++) g.arch(x - w * 0.32 + i * w * 0.18, y - h * 0.28, w * 0.12, h * 0.24, { fill: "#8a7a67", lw: 1.6 });
    for (let i = 0; i < 3; i++) box(g, x - w * 0.4 + i * w * 0.34, y - h * 0.4, w * 0.06, h * 0.4, "#d4c9b6");
  };

  /* 华沙科学文化宫：斯大林式塔楼 */
  L2.palaceOfCulture = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 620, w = o.w || 380;
    box(g, x - w * 0.5, y - h * 0.26, w, h * 0.26, "#c2b49d");
    box(g, x - w * 0.34, y - h * 0.5, w * 0.68, h * 0.26, "#cbbcA4");
    box(g, x - w * 0.2, y - h * 0.72, w * 0.4, h * 0.24, "#c2b49d");
    for (let i = 0; i < 4; i++) box(g, x - w * 0.16 + i * w * 0.1, y - h * 0.9, w * 0.06, h * 0.2, "#c2b49d");
    g.path([[x - w * 0.06, y - h * 0.9], [x, y - h], [x + w * 0.06, y - h * 0.9]], { fill: "#b6a78f", lw: 2 });
    for (let i = 0; i < 6; i++) winGrid(g, x - w * 0.3 + i * w * 0.1, y - h * 0.46, w * 0.06, h * 0.16, 1, 2, "#8d8271", { lw: 0.8 });
  };

  /* 布鲁塞尔原子球 */
  L2.atomium = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 420, w = o.w || 420;
    const nodes = [[0, -0.72], [-0.38, -0.5], [0.38, -0.5], [-0.2, -0.2], [0.2, -0.2], [0, 0], [-0.4, 0.06], [0.4, 0.06], [0, 0.24]];
    const r = w * 0.09;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i][0] - nodes[j][0], dy = nodes[i][1] - nodes[j][1];
        if (Math.hypot(dx, dy) < 0.45) line(g, x + nodes[i][0] * w, y - h * 0.5 + nodes[i][1] * h, x + nodes[j][0] * w, y - h * 0.5 + nodes[j][1] * h, 2, 0.6);
      }
    }
    for (const [nx, ny] of nodes) g.circle(x + nx * w, y - h * 0.5 + ny * h, r, { fill: "#c7c9c2", lw: 2 });
  };

  /* 巴塞罗那圣家堂 */
  L2.sagradaFamilia = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 700, w = o.w || 460;
    box(g, x - w * 0.4, y - h * 0.36, w * 0.8, h * 0.36, "#c9b79d");
    const sp = [[-0.38, 0.34], [-0.26, 0.48], [-0.12, 0.6], [0, 0.68], [0.12, 0.6], [0.26, 0.48], [0.38, 0.34]];
    for (const [sx, sh] of sp) {
      const tx = x + sx * w;
      g.path([[tx - 18, y - h * 0.36], [tx - 13, y - h * sh], [tx, y - h * (sh + 0.1)], [tx + 13, y - h * sh], [tx + 18, y - h * 0.36]], { fill: "#b7a68d", lw: 2 });
      g.circle(tx, y - h * (sh + 0.16), 5, { fill: c.accent, lw: 1.2 });
      for (let i = 0; i < 3; i++) line(g, tx - 10, y - h * (0.4 + i * 0.08), tx + 10, y - h * (0.4 + i * 0.08), 0.8, 0.4);
    }
    g.arch(x - w * 0.1, y - h * 0.26, w * 0.2, h * 0.26, { fill: "#6f6455", lw: 1.8 });
  };

  /* 爱丁堡城堡：岩山上的堡垒 */
  L2.edinburghCastle = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 460, w = o.w || 520;
    g.path([[x - w * 0.5, y], [x - w * 0.32, y - h * 0.26], [x - w * 0.1, y - h * 0.34], [x + w * 0.12, y - h * 0.3], [x + w * 0.4, y - h * 0.22], [x + w * 0.5, y]], { fill: "#8c8576", lw: 2.2 });
    for (let i = 0; i < 8; i++) line(g, x - w * 0.4 + i * w * 0.1, y - h * 0.04, x - w * 0.26 + i * w * 0.09, y - h * 0.26, 0.9, 0.35);
    box(g, x - w * 0.34, y - h * 0.42, w * 0.68, h * 0.16, "#a89c88");
    for (let i = 0; i < 7; i++) box(g, x - w * 0.32 + i * w * 0.094, y - h * 0.44, w * 0.045, h * 0.025, "#a89c88");
    box(g, x - w * 0.12, y - h * 0.68, w * 0.12, h * 0.28, "#b3a792");
    g.path([[x - w * 0.14, y - h * 0.68], [x - w * 0.06, y - h * 0.76], [x + w * 0.02, y - h * 0.68]], { fill: "#8f8574", lw: 1.8 });
    box(g, x + w * 0.12, y - h * 0.56, w * 0.14, h * 0.16, "#a89c88");
  };

  /* 伦敦塔桥 */
  L2.towerBridge = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 360, w = o.w || 620;
    box(g, x - w / 2, y - h * 0.12, w, h * 0.1, "#b8b0a0");
    for (const s of [-1, 1]) {
      const tx = x + s * w * 0.2;
      box(g, tx - w * 0.06, y - h * 0.62, w * 0.12, h * 0.5, "#c9c1ae");
      g.path([[tx - w * 0.08, y - h * 0.62], [tx - w * 0.06, y - h * 0.72], [tx, y - h * 0.78], [tx + w * 0.06, y - h * 0.72], [tx + w * 0.08, y - h * 0.62]], { fill: "#8f9a94", lw: 2 });
      for (let i = 0; i < 3; i++) g.arch(tx - w * 0.04 + i * w * 0.03, y - h * 0.5, w * 0.02, h * 0.1, { stroke: true, lw: 1 });
    }
    g.line(x - w * 0.5, y - h * 0.48, x - w * 0.26, y - h * 0.62, { lw: 2 });
    g.line(x + w * 0.5, y - h * 0.48, x + w * 0.26, y - h * 0.62, { lw: 2 });
    for (let i = 0; i < 8; i++) line(g, x - w * 0.5 + i * w * 0.0625, y - h * 0.12, x - w * 0.5 + i * w * 0.0625, y - h * 0.48 + Math.sin(i / 8 * Math.PI) * h * 0.08, 0.8, 0.4);
    g.rect(x - w * 0.2, y - h * 0.3, w * 0.4, h * 0.03, { fill: "#a8a090", lw: 1.4 });
  };

  /* 纽约克莱斯勒大厦：装饰艺术冠顶 */
  L2.chrysler = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 560, w = o.w || 140;
    box(g, x - w / 2, y - h * 0.62, w, h * 0.62, "#b9b3a5");
    for (let i = 0; i < 5; i++) {
      const ww = w * (1 - i * 0.13);
      const yy = y - h * (0.62 + i * 0.07);
      g.path([[x - ww / 2, yy], [x - ww * 0.32, yy - h * 0.05], [x, yy - h * 0.09], [x + ww * 0.32, yy - h * 0.05], [x + ww / 2, yy]], { fill: i % 2 ? "#c9c3b3" : "#b9b3a5", lw: 1.8 });
    }
    g.path([[x - 7, y - h * 0.96], [x, y - h], [x + 7, y - h * 0.96]], { fill: "#c9c3b3", lw: 1.4 });
    verticalWindows(g, x - w * 0.38, y - h * 0.58, w * 0.76, h * 0.5, 4, 18, "#7a7568");
  };

  /* 威尼斯圣马可大教堂 */
  L2.stMarks = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 320, w = o.w || 520;
    box(g, x - w / 2, y - h * 0.5, w, h * 0.5, "#d9c9a8");
    for (let i = 0; i < 5; i++) dome(g, x - w * 0.32 + i * w * 0.16, y - h * 0.5, w * 0.07, "#b8a98c", { lantern: true, accent: c.accent });
    for (let i = 0; i < 5; i++) g.arch(x - w * 0.4 + i * w * 0.17, y - h * 0.34, w * 0.1, h * 0.3, { fill: "#7b6d5a", lw: 1.4 });
    for (let i = 0; i < 4; i++) box(g, x - w * 0.4 + i * w * 0.24, y - h * 0.46, w * 0.06, h * 0.3, "#e3d5b6");
  };

  /* 柏林电视塔 */
  L2.fernsehturm = function (g, o) {
    const c = pal(o), x = o.x, y = o.y, h = o.h;
    box(g, x - h * 0.02, y - h * 0.76, h * 0.04, h * 0.76, "#c4c0b3");
    g.circle(x, y - h * 0.8, h * 0.075, { fill: "#d8d1bf", lw: 2.2 });
    g.path([[x - h * 0.07, y - h * 0.8], [x - h * 0.04, y - h * 0.86], [x + h * 0.04, y - h * 0.86], [x + h * 0.07, y - h * 0.8]], { fill: "#b9c2c4", lw: 1.4 });
    line(g, x, y - h * 0.87, x, y - h, 1.8);
    for (let i = 0; i < 4; i++) line(g, x - h * 0.04, y - h * (0.14 + i * 0.16), x + h * 0.04, y - h * (0.14 + i * 0.16), 0.9, 0.4);
  };

  /* 巴黎圣心堂 */
  L2.sacreCoeur = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 300, w = o.w || 360;
    g.path([[x - w * 0.56, y], [x - w * 0.4, y - h * 0.22], [x + w * 0.4, y - h * 0.18], [x + w * 0.56, y]], { fill: "#9aa38c", lw: 2 });
    box(g, x - w * 0.4, y - h * 0.42, w * 0.8, h * 0.24, "#e1d8c6");
    dome(g, x, y - h * 0.42, w * 0.17, "#e6ddcb", { lantern: true, accent: "#c9a45e" });
    dome(g, x - w * 0.24, y - h * 0.38, w * 0.08, "#e6ddcb", { lantern: false });
    dome(g, x + w * 0.24, y - h * 0.38, w * 0.08, "#e6ddcb", { lantern: false });
    for (let i = 0; i < 4; i++) g.arch(x - w * 0.24 + i * w * 0.12, y - h * 0.26, w * 0.08, h * 0.16, { fill: "#8a7e6a", lw: 1.2 });
  };

  /* 日内瓦大喷泉 */
  L2.jetDEau = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 520, w = o.w || 240;
    g.rect(x - w * 0.5, y - 18, w, 36, { fill: "#a9bdb4", lw: 0, stroke: false });
    for (let i = 0; i < 5; i++) g.line(x - w * 0.35 + i * w * 0.15, y - 6, x - w * 0.3 + i * w * 0.15, y + 8, { lw: 1, alpha: 0.4 });
    g.path([[x - 10, y - 10], [x - 5, y - h * 0.55], [x, y - h], [x + 5, y - h * 0.55], [x + 10, y - 10]], { fill: "#cfdcd6", lw: 1.6, alpha: 0.8 });
    for (let i = 0; i < 4; i++) {
      g.path([[x, y - h * (0.5 + i * 0.1)], [x - 20 - i * 8, y - h * (0.34 + i * 0.1)], [x - 4, y - h * (0.36 + i * 0.1)]], { stroke: true, lw: 0.9, alpha: 0.5 });
      g.path([[x, y - h * (0.5 + i * 0.1)], [x + 20 + i * 8, y - h * (0.34 + i * 0.1)], [x + 4, y - h * (0.36 + i * 0.1)]], { stroke: true, lw: 0.9, alpha: 0.5 });
    }
  };

  /* 日内瓦圣皮埃尔教堂 */
  L2.stPierre = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 320, w = o.w || 320;
    box(g, x - w / 2, y - h * 0.46, w, h * 0.46, "#c9c1ae");
    for (let i = 0; i < 4; i++) box(g, x - w * 0.4 + i * w * 0.22, y - h * 0.6, w * 0.06, h * 0.3, "#d8d0bd");
    g.path([[x - w * 0.48, y - h * 0.6], [x - w * 0.3, y - h * 0.68], [x, y - h * 0.72], [x + w * 0.3, y - h * 0.68], [x + w * 0.48, y - h * 0.6], [x + w * 0.3, y - h * 0.58], [x - w * 0.3, y - h * 0.58]], { fill: "#b3ab98", lw: 2 });
    g.path([[x - w * 0.14, y - h * 0.72], [x, y - h * 0.9], [x + w * 0.14, y - h * 0.72]], { fill: "#a89f8c", lw: 1.8 });
  };

  /* 伊斯坦布尔加拉塔 */
  L2.galataTower = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 420, w = o.w || 160;
    box(g, x - w * 0.45, y - h * 0.6, w * 0.9, h * 0.6, "#b8ab95");
    for (let i = 0; i < 4; i++) g.arch(x - w * 0.25 + i * w * 0.13, y - h * 0.5, w * 0.08, h * 0.16, { stroke: true, lw: 1.2 });
    box(g, x - w * 0.55, y - h * 0.7, w * 1.1, h * 0.1, "#c4b9a5");
    g.path([[x - w * 0.55, y - h * 0.7], [x, y - h * 0.98], [x + w * 0.55, y - h * 0.7]], { fill: "#8f8a7d", lw: 2 });
    line(g, x, y - h * 0.98, x, y - h * 1.04, 1.8);
  };

  /* 哥本哈根圆塔 */
  L2.roundTower = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 360, w = o.w || 180;
    box(g, x - w * 0.4, y - h * 0.72, w * 0.8, h * 0.72, "#c9b9a0");
    for (let i = 0; i < 5; i++) line(g, x - w * 0.4, y - h * (0.1 + i * 0.12), x + w * 0.4, y - h * (0.1 + i * 0.12), 0.9, 0.45);
    g.path([[x - w * 0.46, y - h * 0.72], [x, y - h * 0.86], [x + w * 0.46, y - h * 0.72]], { fill: "#6f7d6c", lw: 2 });
    line(g, x, y - h * 0.86, x, y - h * 0.96, 1.6);
  };

  /* 都柏林圣三一学院 */
  L2.trinityCollege = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 320, w = o.w || 440;
    box(g, x - w / 2, y - h * 0.5, w, h * 0.5, "#c9bda6");
    for (let i = 0; i < 6; i++) box(g, x - w * 0.4 + i * w * 0.14, y - h * 0.62, w * 0.06, h * 0.2, "#d8cdb8");
    g.path([[x - w * 0.46, y - h * 0.62], [x - w * 0.3, y - h * 0.68], [x, y - h * 0.72], [x + w * 0.3, y - h * 0.68], [x + w * 0.46, y - h * 0.62], [x + w * 0.28, y - h * 0.6], [x - w * 0.28, y - h * 0.6]], { fill: "#b3a48c", lw: 2 });
    for (let i = 0; i < 5; i++) g.arch(x - w * 0.32 + i * w * 0.15, y - h * 0.34, w * 0.1, h * 0.28, { fill: "#7b6e5c", lw: 1.3 });
  };

  /* 法兰克福天际线 */
  L2.frankfurtSkyline = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 520, w = o.w || 560;
    const towers = [
      [-0.38, 0.5, 0.11, "glass"], [-0.22, 0.72, 0.13, "stone"], [-0.04, 0.88, 0.12, "glass"], [0.16, 0.64, 0.1, "stone"], [0.32, 0.54, 0.12, "glass"], [0.44, 0.42, 0.08, "stone"]
    ];
    for (const [tx, th, tw, kind] of towers) {
      const bx = x + tx * w, bw = w * tw, bh = h * th;
      box(g, bx - bw / 2, y - bh, bw, bh, kind === "glass" ? "#aebfc2" : "#bdb5a6");
      if (kind === "glass") {
        for (let f = 0; f < Math.round(bh / 30); f++) line(g, bx - bw * 0.42, y - bh + 16 + f * 28, bx + bw * 0.42, y - bh + 16 + f * 28, 0.7, 0.35);
      } else {
        winGrid(g, bx - bw * 0.38, y - bh + 12, bw * 0.76, bh - 22, 3, Math.round(bh / 44), "#847b6b", { lw: 0.7 });
      }
      if (th > 0.7) line(g, bx, y - bh, bx, y - bh - 18, 1.4);
    }
  };

  /* 布拉格城堡 */
  L2.pragueCastle = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 360, w = o.w || 580;
    g.path([[x - w * 0.55, y], [x - w * 0.44, y - h * 0.2], [x + w * 0.44, y - h * 0.16], [x + w * 0.55, y]], { fill: "#8f9186", lw: 2 });
    box(g, x - w * 0.44, y - h * 0.4, w * 0.88, h * 0.22, "#b8ac96");
    for (let i = 0; i < 9; i++) box(g, x - w * 0.42 + i * w * 0.1, y - h * 0.42, w * 0.045, h * 0.03, "#b8ac96");
    box(g, x - w * 0.05, y - h * 0.72, w * 0.12, h * 0.34, "#c4b8a2");
    g.path([[x - w * 0.08, y - h * 0.72], [x, y - h * 0.92], [x + w * 0.08, y - h * 0.72]], { fill: "#5f645e", lw: 2 });
    line(g, x, y - h * 0.92, x, y - h, 1.8);
    for (let i = 0; i < 3; i++) g.arch(x - w * 0.32 + i * w * 0.25, y - h * 0.3, w * 0.06, h * 0.12, { fill: "#6f6353", lw: 1.2 });
  };

  /* 阿姆斯特丹运河屋 */
  L2.canalHouse = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 360, w = o.w || 420;
    const n = o.count || 4;
    const uw = w / n;
    const fills = ["#a85a48", "#7d8b69", "#c9a46a", "#8b6f5a", "#b8a88f"];
    for (let i = 0; i < n; i++) {
      const hh = h * (0.85 + (i % 3) * 0.08);
      const x0 = x - w / 2 + i * uw;
      box(g, x0 + 2, y - hh, uw - 4, hh, fills[i % fills.length]);
      gable(g, x0 + 2, y - hh, uw - 4, h * 0.12, "#5d4a3d");
      g.rect(x0 + uw * 0.18, y - hh * 0.65, uw * 0.22, hh * 0.12, { fill: "#e4dccb", lw: 1.1 });
      g.rect(x0 + uw * 0.58, y - hh * 0.65, uw * 0.22, hh * 0.12, { fill: "#e4dccb", lw: 1.1 });
      g.rect(x0 + uw * 0.3, y - hh * 0.26, uw * 0.4, hh * 0.26, { fill: "#4f4033", lw: 1.4 });
      line(g, x0 + uw * 0.5, y - hh, x0 + uw * 0.5, y - hh - 12, 1.2);
    }
  };

  /* 阿姆斯特丹西教堂 */
  L2.westerkerk = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 420, w = o.w || 220;
    box(g, x - w * 0.4, y - h * 0.42, w * 0.8, h * 0.42, "#b8a58c");
    box(g, x - w * 0.22, y - h * 0.72, w * 0.44, h * 0.32, "#c4b09a");
    g.path([[x - w * 0.26, y - h * 0.72], [x, y - h * 0.94], [x + w * 0.26, y - h * 0.72]], { fill: "#6f7d6c", lw: 2 });
    line(g, x, y - h * 0.94, x, y - h, 1.8);
    for (let i = 0; i < 3; i++) g.arch(x - w * 0.2 + i * w * 0.13, y - h * 0.28, w * 0.08, h * 0.18, { fill: "#6f6354", lw: 1.2 });
  };
})();
