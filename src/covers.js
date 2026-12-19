/* 封面排版与三层画面合成。 */
(function () {
  const W = 1200;
  const H = 1600;
  const PAPER = "#f4efe4";
  const INK = "#211f1b";

  function canvas(w, h) {
    const c = document.createElement("canvas");
    c.width = Math.round(w);
    c.height = Math.round(h);
    return c;
  }

  function fitSize(g, text, maxW, maxSize, minSize, weight) {
    let size = maxSize;
    while (size > minSize) {
      const w = g.measure(text, size, weight || 900, '"Arial", "Helvetica Neue", sans-serif', -2);
      if (w <= maxW) break;
      size -= 2;
    }
    return size;
  }

  function typography(g, city) {
    const accent = city.palette.accent;
    const total = (window.CITIES && window.CITIES.length) || 64;
    g.text(`VOL. 02  /  ${total} CITIES`, 80, 62, { size: 15, weight: 600, tracking: 3, color: "#5f5a4f" });
    g.text("CITY LIVING  ·  2026", 1120, 62, { size: 15, weight: 600, tracking: 3, color: "#5f5a4f", align: "right" });
    g.text("THE GOOD CITY GUIDE", 600, 132, { size: 42, weight: 600, tracking: 8, color: INK, align: "center" });
    g.line(80, 154, 1120, 154, { lw: 1.2, alpha: 0.85, amp: 0.4 });
    const name = city.en;
    const size = fitSize(g, name, 1042, 182, 84, 900);
    g.text(name, 600, 336, { size: size, weight: 900, tracking: -2, color: INK, align: "center" });
    // 小字：本地名 + 国家 + 期号
    g.text(`${city.cn}  ·  ${city.country.toUpperCase()}  ·  NO. ${String(city.index + 1).padStart(2, "0")}`, 600, 386, { size: 18, weight: 600, tracking: 4, color: "#6b6558", align: "center" });
    // 极小的强调点
    g.rect(74, 118, 10, 10, { fill: accent, stroke: false });
  }

  function bottom(g, city) {
    const total = (window.CITIES && window.CITIES.length) || 64;
    g.rect(-10, 1508, 1240, 110, { fill: PAPER, stroke: false });
    g.line(80, 1518, 1120, 1518, { lw: 1.2, alpha: 0.7, amp: 0.4 });
    g.text("A neighborhood issue", 80, 1562, { size: 21, weight: 500, tracking: 2, color: INK });
    g.text(`${String(city.index + 1).padStart(2, "0")} / ${total}`, 1120, 1562, { size: 15, weight: 600, tracking: 3, color: "#6b6558", align: "right" });
  }

  function bus(g, x, y, s) {
    g.rect(x - s * 1.1, y - s * 1.35, s * 2.2, s * 1.1, { fill: "#b54c3f", lw: 2.6, fillOffset: 1.4, fillOffsetY: 1.8 });
    g.rect(x - s * 0.95, y - s * 1.22, s * 1.9, s * 0.34, { fill: "#e8dfc9", lw: 1.6 });
    g.rect(x - s * 0.95, y - s * 0.78, s * 1.9, s * 0.3, { fill: "#e8dfc9", lw: 1.6 });
    for (let i = 0; i < 4; i++) g.line(x - s * 0.95 + i * s * 0.48, y - s * 1.22, x - s * 0.95 + i * s * 0.48, y - s * 0.88, { lw: 1, alpha: 0.6 });
    g.circle(x - s * 0.62, y - s * 0.15, s * 0.2, { fill: "#3c3830", lw: 2 });
    g.circle(x + s * 0.62, y - s * 0.15, s * 0.2, { fill: "#3c3830", lw: 2 });
    g.rect(x + s * 0.5, y - s * 1.15, s * 0.26, s * 0.2, { fill: "#efe4cb", lw: 1.2 });
  }

  function taxi(g, x, y, s) {
    g.path([[x - s, y - s * 0.5], [x - s * 0.78, y - s * 0.95], [x + s * 0.55, y - s * 0.95], [x + s, y - s * 0.5], [x + s, y - s * 0.18], [x - s, y - s * 0.18]], { fill: "#d9ab4e", lw: 2.4 });
    g.rect(x - s * 0.5, y - s * 0.9, s * 0.85, s * 0.3, { fill: "#dfe2d6", lw: 1.4 });
    g.circle(x - s * 0.58, y - s * 0.16, s * 0.19, { fill: "#3c3830", lw: 2 });
    g.circle(x + s * 0.6, y - s * 0.16, s * 0.19, { fill: "#3c3830", lw: 2 });
    g.rect(x - s * 0.15, y - s * 1.12, s * 0.3, s * 0.12, { fill: "#e8dfc9", lw: 1.2 });
  }

  function gondola(g, x, y, s) {
    g.path([[x - s, y - s * 0.1], [x - s * 0.6, y + s * 0.12], [x + s * 0.55, y + s * 0.1], [x + s, y - s * 0.18], [x + s * 0.5, y - s * 0.04], [x - s * 0.5, y - s * 0.02]], { fill: "#2f3230", lw: 2.4 });
    g.line(x + s * 0.55, y - s * 0.1, x + s * 0.95, y - s * 1.1, { lw: 2.4 });
    g.line(x + s * 0.95, y - s * 1.1, x + s * 0.55, y - s * 0.55, { lw: 1.6 });
  }

  function canalBoat(g, x, y, s) {
    g.path([[x - s, y - s * 0.1], [x - s * 0.7, y + s * 0.12], [x + s * 0.7, y + s * 0.12], [x + s, y - s * 0.12], [x + s * 0.5, y - s * 0.02], [x - s * 0.5, y - s * 0.02]], { fill: "#5b4a39", lw: 2.2 });
    g.path([[x - s * 0.55, y - s * 0.1], [x - s * 0.4, y - s * 0.5], [x + s * 0.35, y - s * 0.5], [x + s * 0.55, y - s * 0.1]], { fill: "#d8cdb8", lw: 2 });
    g.line(x + s * 0.9, y - s * 0.2, x + s * 0.6, y + s * 0.5, { lw: 1.6 });
  }

  function extras(g, city) {
    const s = city.slug;
    if (s === "london") {
      bus(g, 880, 1492, 58);
      // 电话亭
      g.rect(1046, 1258, 46, 86, { fill: "#a6473b", lw: 2.2 });
      g.rect(1052, 1266, 34, 34, { fill: "#d9e0d5", lw: 1.4 });
      for (let i = 0; i < 4; i++) g.line(1046 + i * 11, 1268, 1046 + i * 11, 1340, { lw: 0.7, alpha: 0.4 });
    }
    if (s === "new-york") {
      taxi(g, 850, 1478, 56);
      // 热狗伞
      g.line(1040, 1320, 1040, 1250, { lw: 2 });
      g.path([[990, 1252], [1040, 1222], [1090, 1252]], { fill: "#d9b24e", lw: 2 });
      g.rect(1020, 1300, 42, 22, { fill: "#b6b0a0", lw: 1.6 });
    }
    if (s === "venice") gondola(g, 860, 1462, 66);
    if (s === "suzhou" || s === "shaoxing") canalBoat(g, 320, 1468, 58);
    if (s === "tokyo") {
      g.rect(1042, 1264, 54, 96, { fill: "#c8d0cf", lw: 2 });
      for (let i = 0; i < 3; i++) g.rect(1050, 1272 + i * 28, 38, 20, { fill: ["#b45a4e", "#e3d2a0", "#7d8b69"][i], lw: 1 });
      g.line(1070, 1264, 1070, 1254, { lw: 2 });
    }
    if (s === "seoul") {
      for (let i = 0; i < 3; i++) {
        g.line(120 + i * 60, 1290, 120 + i * 60, 1240, { lw: 1.4 });
        g.rect(110 + i * 60, 1252, 20, 30, { fill: "#f1e4c8", lw: 1.6 });
        g.text("灯", 120 + i * 60, 1272, { size: 12, align: "center", weight: 500 });
      }
    }
    if (s === "paris") {
      window.Streets.bicycle(g, 520, 1318, 80, "#5a5549", city.palette.accent);
      for (let i = 0; i < 3; i++) g.line(548, 1268 - i * 8, 570, 1252 - i * 8, { lw: 2 });
    }
    if (s === "berlin") {
      // 咖喱香肠摊
      g.rect(120, 1272, 90, 56, { fill: "#c9bda6", lw: 2 });
      g.path([[112, 1272], [165, 1238], [218, 1272]], { fill: "#a95444", lw: 2 });
      g.text("IMBISS", 165, 1306, { size: 14, align: "center", weight: 700, tracking: 1 });
    }
    if (s === "moscow" || s === "harbin" || s === "saint-petersburg") {
      for (let i = 0; i < 46; i++) {
        const x = 20 + ((i * 197) % 1160);
        const y = 460 + ((i * 113) % 900);
        g.circle(x, y, 2 + (i % 3), { fill: "#fbf7ec", lw: 0.6, n: 7 });
      }
    }
    if (s === "seattle") {
      for (let i = 0; i < 22; i++) {
        const x = 30 + ((i * 211) % 1140);
        const y = 460 + ((i * 97) % 760);
        g.line(x, y, x - 8, y + 34, { lw: 1.2, alpha: 0.35 });
      }
      // 雨伞
      g.path([[740, 1310], [770, 1276], [800, 1310]], { fill: city.palette.accent, lw: 2 });
      g.line(770, 1310, 770, 1340, { lw: 1.6 });
    }
    if (s === "qingdao") {
      for (let i = 0; i < 4; i++) {
        g.path([[760 + i * 60, 520 + (i % 2) * 30], [770 + i * 60, 514 + (i % 2) * 30], [780 + i * 60, 520 + (i % 2) * 30]], { stroke: true, lw: 1.6 });
        g.path([[760 + i * 60, 520 + (i % 2) * 30], [750 + i * 60, 514 + (i % 2) * 30], [740 + i * 60, 520 + (i % 2) * 30]], { stroke: true, lw: 1.6 });
      }
    }
    if (s === "chongqing") {
      // 梯坎
      for (let i = 0; i < 6; i++) g.line(940 - i * 10, 1352 + i * 22, 1140 + i * 6, 1352 + i * 22, { lw: 1.2, alpha: 0.5 });
    }
  }

  function drawPeople(g, city) {
    const accent = city.palette.accent;
    const skin = ["#e3c6a8", "#d8b08d", "#c99a76", "#b78763"];
    const clothes = [accent, "#7d8b69", "#8d8a7e", "#b9a88c", "#5e6b70", "#a06a4c"];
    const spots = [
      [250, 1326, 118], [345, 1338, 108], [515, 1318, 122], [670, 1338, 102],
      [760, 1322, 116], [905, 1340, 106], [1010, 1332, 112], [420, 1300, 96]
    ];
    spots.forEach(([x, y, h], i) => {
      if (i === 7 && !city.scene.props.includes("book")) return;
      Streets.person(g, x, y, h, [clothes[i % clothes.length], skin[i % skin.length], "#3a322b", city.palette.fills[i % 3]], i % 3 === 0 ? "bag" : "walk");
    });
    // 一只小狗
    if (city.scene.props.includes("dog")) {
      g.blob(640, 1364, 16, 10, { fill: "#a98a68", lw: 1.6 });
      g.circle(655, 1354, 8, { fill: "#a98a68", lw: 1.4 });
      g.line(630, 1368, 624, 1378, { lw: 2 });
      g.line(646, 1370, 650, 1378, { lw: 2 });
    }
  }

  function makeInk(cv, seed) {
    return new CoverInk.Ink(cv.getContext("2d"), seed, 1);
  }

  function build(city, size) {
    size = size || 1200;
    const scale = size / W;
    const h = Math.round(size * H / W);
    const back = canvas(size, h);
    const mid = canvas(size, h);
    const front = canvas(size, h);
    for (const cv of [back, mid, front]) {
      cv.getContext("2d").scale(scale, scale);
    }
    const gb = makeInk(back, city.slug + "b");
    const gm = makeInk(mid, city.slug + "m");
    const gf = makeInk(front, city.slug + "f");
    // 纸底只铺在背层，另两层保持透明
    const bg = back.getContext("2d");
    bg.fillStyle = PAPER;
    bg.fillRect(0, 0, W, H);
    typography(gb, city);
    window.Architecture.drawBack(gb, city);
    window.Architecture.drawMid(gm, city);
    Streets.drawFront(gf, city);
    drawPeople(gf, city);
    extras(gf, city);
    bottom(gf, city);
    return { back, mid, front, size: size, h: h };
  }

  function flatten(city, size) {
    const parts = build(city, size);
    const out = canvas(parts.back.width, parts.back.height);
    const c = out.getContext("2d");
    c.drawImage(parts.back, 0, 0);
    // 中景是透明的
    c.drawImage(parts.mid, 0, 0);
    c.drawImage(parts.front, 0, 0);
    return out;
  }

  window.Covers = { build, flatten, W, H };
})();
