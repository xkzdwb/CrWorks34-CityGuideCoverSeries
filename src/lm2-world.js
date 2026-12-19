/* 2.0 地标：美洲、非洲与大洋洲。 */
(function () {
  const L2 = window.Landmarks2;
  const U = L2.u;
  const { pal, box, line, poly, winGrid, roof, gable, dome, clock, mast } = U;

  /* 旧金山金门大桥 */
  L2.goldenGate = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 520, w = o.w || 720;
    g.rect(x - w / 2, y - 18, w, 36, { fill: "#a9bdb4", lw: 0, stroke: false });
    for (const s of [-1, 1]) {
      const tx = x + s * w * 0.3;
      box(g, tx - w * 0.035, y - h * 0.82, w * 0.07, h * 0.82, "#b45a4e");
      box(g, tx - w * 0.06, y - h * 0.6, w * 0.12, h * 0.05, "#b45a4e");
      box(g, tx - w * 0.06, y - h * 0.35, w * 0.12, h * 0.05, "#b45a4e");
      line(g, tx, y - h * 0.82, tx, y - h * 0.92, 1.8);
    }
    g.path([[x - w / 2, y - h * 0.5], [x - w * 0.3, y - h * 0.8], [x - w * 0.18, y - h * 0.78], [x - w * 0.04, y - h * 0.5], [x + w * 0.04, y - h * 0.5], [x + w * 0.18, y - h * 0.78], [x + w * 0.3, y - h * 0.8], [x + w / 2, y - h * 0.5]], { stroke: true, lw: 2.4 });
    g.line(x - w / 2, y - h * 0.5, x + w / 2, y - h * 0.5, { lw: 2 });
    for (let i = 0; i < 12; i++) {
      const t = i / 12;
      const px = x - w * 0.3 + t * w * 0.6;
      const py = y - h * (0.8 - Math.sin(t * Math.PI) * 0.3);
      line(g, px, py, px, y - h * 0.5, 0.8, 0.4);
    }
  };

  /* 洛杉矶好莱坞标志 */
  L2.hollywoodSign = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 300, w = o.w || 620;
    g.path([[x - w * 0.55, y], [x - w * 0.3, y - h * 0.45], [x - w * 0.05, y - h * 0.62], [x + w * 0.24, y - h * 0.5], [x + w * 0.55, y]], { fill: "#9aa38c", lw: 2.2 });
    const letters = "HOLLYWOOD";
    const lw = w * 0.055;
    for (let i = 0; i < letters.length; i++) {
      const px = x - w * 0.26 + i * w * 0.065;
      const py = y - h * 0.52 - (1 - Math.abs(i - 4.5) / 5) * h * 0.08;
      g.text(letters[i], px, py, { size: 30, weight: 900, color: "#e5ddcc", align: "center" });
    }
    for (let i = 0; i < 5; i++) line(g, x - w * 0.3 + i * w * 0.13, y - h * 0.44, x - w * 0.26 + i * w * 0.13, y - h * 0.5, 1.2, 0.7);
  };

  /* 迈阿密装饰艺术酒店 */
  L2.artDecoHotels = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 300, w = o.w || 620;
    const fills = ["#e7cfae", "#b9d2cf", "#e9b6ad", "#d9d3b0"];
    for (let i = 0; i < 4; i++) {
      const bw = w / 4;
      const bx = x - w / 2 + i * bw;
      const bh = h * (0.7 + (i % 2) * 0.18);
      box(g, bx + 2, y - bh, bw - 4, bh, fills[i]);
      g.rect(bx + 2, y - bh - 8, bw - 4, 10, { fill: i % 2 ? "#aabfb9" : "#d8b18a", lw: 1.6 });
      g.rect(bx + bw * 0.2, y - bh * 0.72, bw * 0.6, bh * 0.12, { fill: "#f4ead9", lw: 1.2 });
      g.rect(bx + bw * 0.35, y - bh * 0.3, bw * 0.3, bh * 0.3, { fill: "#5f7a78", lw: 1.5 });
      g.circle(bx + bw * 0.5, y - bh * 0.82, 8, { fill: "#f4ead9", lw: 1.2 });
    }
    // 棕榈
    for (const px of [x - w * 0.56, x + w * 0.54]) {
      line(g, px, y, px - 4, y - h * 0.9, 3);
      for (let i = 0; i < 5; i++) {
        const a = -2.5 + i * 0.5;
        g.path([[px - 4, y - h * 0.9], [px + Math.cos(a) * 70, y - h * 0.9 + Math.sin(a) * 30], [px + Math.cos(a) * 100, y - h * 0.82 + Math.sin(a) * 36]], { stroke: true, lw: 2.4, fill: "#7d8b69", fillOffset: 0 });
      }
    }
  };

  /* 圣保罗美术馆 MASP：红色悬挑体 */
  L2.masp = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 280, w = o.w || 620;
    for (let i = 0; i < 4; i++) box(g, x - w * 0.4 + i * w * 0.24, y - h * 0.5, w * 0.035, h * 0.5, "#b8b0a0");
    box(g, x - w * 0.5, y - h * 0.72, w, h * 0.22, "#b34d3f");
    box(g, x - w * 0.5, y - h * 0.5, w, h * 0.06, "#a84437");
    for (let i = 0; i < 5; i++) g.rect(x - w * 0.42 + i * w * 0.19, y - h * 0.2, w * 0.12, h * 0.14, { fill: "#d8d0c0", lw: 1.2 });
  };

  /* 多伦多 CN 塔 */
  L2.cnTower = function (g, o) {
    const c = pal(o), x = o.x, y = o.y, h = o.h;
    box(g, x - h * 0.018, y - h * 0.82, h * 0.036, h * 0.82, "#c4c0b3");
    g.circle(x, y - h * 0.84, h * 0.07, { fill: "#d8d1bf", lw: 2.2 });
    g.rect(x - h * 0.06, y - h * 0.88, h * 0.12, h * 0.045, { fill: "#b9b3a5", lw: 1.4 });
    line(g, x, y - h * 0.9, x, y - h, 1.8);
    for (let i = 0; i < 3; i++) line(g, x - h * 0.03, y - h * (0.16 + i * 0.18), x + h * 0.03, y - h * (0.16 + i * 0.18), 1, 0.5);
  };

  /* 芝加哥威利斯大厦：束筒结构 */
  L2.willisTower = function (g, o) {
    const c = pal(o), x = o.x, y = o.y, h = o.h;
    const w = o.w || h * 0.22;
    const tubes = [[-0.32, 0.52], [-0.1, 0.72], [0.12, 0.92], [0.34, 0.66]];
    for (const [tx, th] of tubes) {
      box(g, x + tx * w - w * 0.13, y - h * th, w * 0.26, h * th, "#b8b2a4");
    }
    for (let i = 0; i < 2; i++) line(g, x - w * 0.16 + i * w * 0.32, y - h * 0.92, x - w * 0.16 + i * w * 0.32, y - h * 1.02, 1.8);
    for (let f = 0; f < 18; f++) line(g, x - w * 0.45, y - h * 0.08 - f * h * 0.045, x + w * 0.45, y - h * 0.08 - f * h * 0.045, 0.7, 0.3);
  };

  /* 墨尔本弗林德斯街车站：穹顶与钟楼 */
  L2.flindersStreet = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 340, w = o.w || 560;
    box(g, x - w / 2, y - h * 0.46, w, h * 0.46, "#d9b96a");
    for (let i = 0; i < 5; i++) g.arch(x - w * 0.4 + i * w * 0.18, y - h * 0.34, w * 0.12, h * 0.3, { fill: "#7a6448", lw: 1.4 });
    dome(g, x, y - h * 0.46, w * 0.13, "#8f9a8c", { lantern: true, accent: "#c9a45e" });
    box(g, x + w * 0.28, y - h * 0.74, w * 0.12, h * 0.6, "#d9b96a");
    g.path([[x + w * 0.26, y - h * 0.74], [x + w * 0.34, y - h * 0.9], [x + w * 0.42, y - h * 0.74]], { fill: "#8f9a8c", lw: 2 });
    clock(g, x + w * 0.34, y - h * 0.62, w * 0.035, "#f4ead9");
  };

  /* 悉尼歌剧院 */
  L2.sydneyOpera = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 340, w = o.w || 540;
    box(g, x - w * 0.46, y - h * 0.16, w * 0.92, h * 0.16, "#d8cdb8");
    g.path([[x - w * 0.42, y - h * 0.16], [x - w * 0.32, y - h * 0.5], [x - w * 0.16, y - h * 0.82], [x - w * 0.06, y - h * 0.16]], { fill: "#e6dfcf", lw: 2.2 });
    g.path([[x - w * 0.2, y - h * 0.16], [x - w * 0.06, y - h * 0.6], [x + w * 0.08, y - h * 0.9], [x + w * 0.16, y - h * 0.16]], { fill: "#e6dfcf", lw: 2.2 });
    g.path([[x + w * 0.04, y - h * 0.16], [x + w * 0.18, y - h * 0.46], [x + w * 0.32, y - h * 0.68], [x + w * 0.36, y - h * 0.16]], { fill: "#e6dfcf", lw: 2.2 });
    for (let i = 0; i < 4; i++) line(g, x - w * 0.4 + i * w * 0.2, y - h * 0.16, x - w * 0.36 + i * w * 0.2, y - h * 0.3, 0.9, 0.4);
  };

  /* 悉尼海港大桥 */
  L2.harbourBridge = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 380, w = o.w || 680;
    g.rect(x - w / 2, y - 10, w, 22, { fill: "#a9bdb4", lw: 0, stroke: false });
    g.path([[x - w / 2, y - h * 0.1], [x - w * 0.32, y - h * 0.78], [x, y - h * 0.92], [x + w * 0.32, y - h * 0.78], [x + w / 2, y - h * 0.1]], { stroke: true, lw: 3 });
    g.line(x - w / 2, y - h * 0.1, x + w / 2, y - h * 0.1, { lw: 2.4 });
    for (let i = 0; i < 10; i++) {
      const t = i / 10;
      const px = x - w * 0.32 + t * w * 0.64;
      const py = y - h * 0.78 + Math.sin(t * Math.PI) * h * 0.1;
      line(g, px, py, px, y - h * 0.1, 0.9, 0.5);
    }
    for (const s of [-1, 1]) box(g, x + s * w * 0.3 - 5, y - h * 0.78, 10, h * 0.68, "#8f8a7d");
  };

  /* 墨尔本尤利卡塔 */
  L2.eurekaTower = function (g, o) {
    const c = pal(o), x = o.x, y = o.y, h = o.h;
    const w = o.w || h * 0.16;
    box(g, x - w / 2, y - h * 0.92, w, h * 0.92, "#aebfc2");
    for (let i = 0; i < 6; i++) line(g, x - w * 0.5, y - h * (0.08 + i * 0.15), x + w * 0.5, y - h * (0.08 + i * 0.15), 1, 0.45);
    g.path([[x - w * 0.5, y - h * 0.92], [x, y - h], [x + w * 0.5, y - h * 0.92]], { fill: "#c9c3b3", lw: 1.8 });
  };

  /* 开普敦桌山 */
  L2.tableMountain = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 520, w = o.w || 700;
    g.path([[x - w * 0.55, y], [x - w * 0.48, y - h * 0.55], [x - w * 0.34, y - h * 0.82], [x - w * 0.1, y - h * 0.9], [x + w * 0.2, y - h * 0.88], [x + w * 0.38, y - h * 0.7], [x + w * 0.5, y - h * 0.4], [x + w * 0.55, y]], { fill: "#9aa38c", lw: 2.4 });
    for (let i = 0; i < 4; i++) line(g, x - w * 0.36, y - h * (0.3 + i * 0.1), x - w * 0.2, y - h * (0.34 + i * 0.1), 0.9, 0.35);
    g.path([[x - w * 0.1, y - h * 0.9], [x - w * 0.04, y - h * 0.98], [x + w * 0.04, y - h * 0.96], [x + w * 0.1, y - h * 0.88]], { fill: "#e6dfcf", lw: 1.4 });
    for (let i = 0; i < 8; i++) {
      const bx = x - w * 0.44 + i * w * 0.11;
      box(g, bx, y - 40 - (i % 3) * 14, w * 0.05, 40 + (i % 3) * 14, i % 2 ? "#d8cdb8" : "#c9bda6", { lw: 1 });
    }
  };

  /* 内罗毕 KICC */
  L2.kicc = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 480, w = o.w || 220;
    box(g, x - w * 0.5, y - h * 0.16, w, h * 0.16, "#c9bda6");
    box(g, x - w * 0.28, y - h * 0.8, w * 0.56, h * 0.66, "#c4b8a2");
    for (let f = 0; f < 12; f++) line(g, x - w * 0.26, y - h * 0.76 + f * h * 0.052, x + w * 0.26, y - h * 0.76 + f * h * 0.052, 0.9, 0.45);
    g.path([[x - w * 0.28, y - h * 0.8], [x, y - h * 0.98], [x + w * 0.28, y - h * 0.8]], { fill: "#b8ac96", lw: 2 });
    line(g, x, y - h * 0.98, x, y - h * 1.04, 1.8);
    for (let i = 0; i < 4; i++) box(g, x - w * 0.44 + i * w * 0.24, y - h * 0.22, w * 0.08, h * 0.08, "#b8ac96");
  };

  /* 开普敦体育场（可选配角） */
  L2.capeTownStadium = function (g, o) {
    const c = pal(o), x = o.x, y = o.y;
    const h = o.h || 220, w = o.w || 460;
    g.path([[x - w / 2, y], [x - w * 0.44, y - h * 0.55], [x - w * 0.2, y - h * 0.8], [x + w * 0.2, y - h * 0.8], [x + w * 0.44, y - h * 0.55], [x + w / 2, y]], { fill: "#d8d0bd", lw: 2.2 });
    for (let i = 0; i < 7; i++) line(g, x - w * 0.4 + i * w * 0.13, y - h * 0.1, x - w * 0.32 + i * w * 0.13, y - h * 0.62, 1, 0.45);
    g.path([[x - w * 0.3, y - h * 0.8], [x, y - h * 0.96], [x + w * 0.3, y - h * 0.8]], { fill: "#c9c1ae", lw: 1.8 });
  };
})();
