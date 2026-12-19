/* 街区：建筑立面、店铺、树木与行人。全部为平涂色块 + 手绘墨线。 */
(function () {
  const INK = "#211f1b";
  const PAPER = "#f4efe4";
  const BASE_Y = 1248;
  const CURB_Y = 1342;

  function col(city, i) {
    const arr = city.palette.fills;
    return arr[i % arr.length];
  }

  /* ---------- 通用小件 ---------- */

  function tileRoof(g, x, y, w, h, color, lift) {
    lift = lift == null ? 10 : lift;
    g.path([[x - 10, y + 2], [x + 4, y - 4], [x + w * 0.2, y - h * 0.72], [x + w / 2, y - h], [x + w * 0.8, y - h * 0.72], [x + w - 4, y - 4], [x + w + 10, y + 2], [x + w * 0.55, y + 5], [x + w * 0.45, y + 5]], { fill: color, lw: 2.2, fillOffset: 1.3, fillOffsetY: 1.8 });
    for (let i = 1; i < Math.floor(w / 18); i++) {
      const t = i / Math.floor(w / 18);
      const px = x + w * t;
      const py = y - Math.sin(t * Math.PI) * h * 0.9;
      g.line(px, py + 2, px, y + 2, { lw: 0.8, alpha: 0.45 });
    }
    if (lift) {
      g.line(x - 10, y + 2, x - 2, y + lift, { lw: 2 });
      g.line(x + w + 10, y + 2, x + w + 2, y + lift, { lw: 2 });
    }
  }

  function flatRoof(g, x, y, w, color) {
    g.rect(x - 8, y, w + 16, 14, { fill: color, lw: 2 });
    g.line(x - 4, y + 14, x + w + 4, y + 14, { lw: 1.2, alpha: 0.6 });
  }

  function windowRect(g, x, y, w, h, o) {
    o = o || {};
    g.rect(x, y, w, h, { fill: o.glass || "#d9ddd3", lw: 1.7, fillOffset: 1, fillOffsetY: 1.2 });
    if (o.mullion !== false) {
      g.line(x + w / 2, y, x + w / 2, y + h, { lw: 0.9, alpha: 0.7 });
      g.line(x, y + h * 0.42, x + w, y + h * 0.42, { lw: 0.9, alpha: 0.7 });
    }
    if (o.shutter) {
      g.rect(x - w * 0.24, y, w * 0.2, h, { fill: o.shutter, lw: 1.4 });
      g.rect(x + w * 1.04, y, w * 0.2, h, { fill: o.shutter, lw: 1.4 });
    }
    if (o.flower) {
      g.rect(x - 4, y + h + 2, w + 8, 8, { fill: o.flowerBox || "#b98b66", lw: 1.4 });
      for (let i = 0; i < 4; i++) {
        g.blob(x + 4 + i * (w - 8) / 3, y + h - 1, 6, 7, { fill: o.flower, lw: 1, wob: 0.14 });
      }
    }
  }

  function archWindow(g, x, y, w, h, o) {
    o = o || {};
    g.arch(x, y, w, h, { fill: o.glass || "#d9ddd3", lw: 1.8, fillOffset: 1, fillOffsetY: 1.2 });
    g.line(x + w / 2, y + w / 2, x + w / 2, y + h, { lw: 0.9, alpha: 0.65 });
    if (o.shutter) {
      g.rect(x - w * 0.22, y + w / 2, w * 0.18, h - w / 2, { fill: o.shutter, lw: 1.3 });
      g.rect(x + w * 1.04, y + w / 2, w * 0.18, h - w / 2, { fill: o.shutter, lw: 1.3 });
    }
  }

  function awning(g, x, y, w, color, stripe) {
    const n = Math.max(3, Math.round(w / 30));
    const sw = w / n;
    for (let i = 0; i < n; i++) {
      g.rect(x + i * sw, y, sw, 26, { fill: i % 2 ? color : stripe, lw: 1.2, stroke: false });
    }
    g.line(x, y, x + w, y, { lw: 1.4 });
    // 扇形下沿
    for (let i = 0; i < n; i++) {
      const cx = x + sw * (i + 0.5);
      g.path([[cx - sw / 2, y + 26], [cx, y + 36], [cx + sw / 2, y + 26]], { stroke: true, lw: 1.3, fill: i % 2 ? color : stripe, fillOffset: 0, fillOffsetY: 0 });
    }
  }

  function signBoard(g, x, y, w, h, text, color, textColor, size) {
    g.rect(x, y, w, h, { fill: color, lw: 2, fillOffset: 1, fillOffsetY: 1.4 });
    g.text(text, x + w / 2, y + h * 0.72, { size: size || 18, color: textColor || "#f6f0e4", align: "center", weight: 700, tracking: 1 });
  }

  function plantPot(g, x, y, s, leaf, pot) {
    g.path([[x - s * 0.36, y], [x + s * 0.36, y], [x + s * 0.28, y + s * 0.52], [x - s * 0.28, y + s * 0.52]], { fill: pot || "#b1745b", lw: 1.8 });
    for (let i = 0; i < 5; i++) {
      const a = -1.9 + i * 0.65;
      g.blob(x + Math.cos(a) * s * 0.38, y - Math.abs(Math.sin(a)) * s * 0.55, s * 0.24, s * 0.34, { fill: leaf, lw: 1.4, wob: 0.18 });
    }
  }

  function person(g, x, y, h, colors, pose) {
    pose = pose || "walk";
    const headR = h * 0.09;
    const headY = y - h + headR;
    const bodyTop = headY + headR * 0.8;
    const bodyBot = y - h * 0.32;
    // 腿
    const step = pose === "walk" ? h * 0.06 : 0;
    g.line(x - h * 0.035, bodyBot, x - h * 0.06 - step, y, { lw: h * 0.055 });
    g.line(x + h * 0.035, bodyBot, x + h * 0.07 + step, y, { lw: h * 0.055 });
    // 身体
    g.path([[x - h * 0.09, bodyBot], [x - h * 0.07, bodyTop], [x + h * 0.07, bodyTop], [x + h * 0.09, bodyBot]], { fill: colors[0], lw: 1.8 });
    // 手臂
    g.line(x - h * 0.075, bodyTop + h * 0.03, x - h * 0.11, bodyTop + h * 0.2, { lw: h * 0.04 });
    g.line(x + h * 0.075, bodyTop + h * 0.03, x + h * 0.1, bodyTop + h * 0.19, { lw: h * 0.04 });
    // 头
    g.circle(x, headY, headR, { fill: colors[1] || "#e3c6a8", lw: 1.6, n: 10 });
    // 头发
    g.path([[x - headR, headY - headR * 0.2], [x - headR * 0.7, headY - headR * 1.1], [x, headY - headR * 1.25], [x + headR * 0.7, headY - headR * 1.05], [x + headR, headY - headR * 0.15]], { fill: colors[2] || "#3a322b", lw: 1.4, fillOffset: 0.5, fillOffsetY: 0.8 });
    // 包
    if (pose === "bag") g.rect(x + h * 0.08, bodyTop + h * 0.14, h * 0.08, h * 0.1, { fill: colors[3] || "#a06a4c", lw: 1.4 });
  }

  function bicycle(g, x, y, s, frame, accent) {
    const r = s * 0.22;
    g.circle(x - s * 0.3, y - r, r, { stroke: true, lw: 2.2, fill: "none" });
    g.circle(x + s * 0.3, y - r, r, { stroke: true, lw: 2.2, fill: "none" });
    g.line(x - s * 0.3, y - r, x - s * 0.06, y - r * 1.7, { lw: 2 });
    g.line(x - s * 0.06, y - r * 1.7, x + s * 0.17, y - r * 1.7, { lw: 2 });
    g.line(x + s * 0.17, y - r * 1.7, x + s * 0.3, y - r, { lw: 2 });
    g.line(x - s * 0.06, y - r * 1.7, x + s * 0.05, y - r, { lw: 2 });
    g.line(x + s * 0.05, y - r, x + s * 0.3, y - r, { lw: 2 });
    g.line(x + s * 0.17, y - r * 1.7, x + s * 0.17, y - r * 2.0, { lw: 2 });
    g.line(x + s * 0.1, y - r * 2.0, x + s * 0.24, y - r * 2.0, { lw: 2 });
    g.rect(x - s * 0.14, y - r * 1.93, s * 0.13, s * 0.04, { fill: frame, lw: 1.2 });
    g.circle(x + s * 0.17, y - r * 1.72, 2.3, { fill: accent, stroke: false });
  }

  function scooter(g, x, y, s, body, accent) {
    g.circle(x - s * 0.28, y - s * 0.14, s * 0.14, { stroke: true, lw: 2.2 });
    g.circle(x + s * 0.3, y - s * 0.14, s * 0.14, { stroke: true, lw: 2.2 });
    g.path([[x - s * 0.28, y - s * 0.16], [x - s * 0.1, y - s * 0.4], [x + s * 0.18, y - s * 0.4], [x + s * 0.3, y - s * 0.18], [x + s * 0.16, y - s * 0.14], [x - s * 0.1, y - s * 0.14]], { fill: body, lw: 1.8 });
    g.line(x + s * 0.18, y - s * 0.4, x + s * 0.24, y - s * 0.62, { lw: 2 });
    g.line(x + s * 0.16, y - s * 0.62, x + s * 0.32, y - s * 0.62, { lw: 2 });
    g.rect(x - s * 0.04, y - s * 0.5, s * 0.3, s * 0.1, { fill: accent, lw: 1.4 });
  }

  function cat(g, x, y, s, color) {
    g.blob(x, y - s * 0.3, s * 0.5, s * 0.34, { fill: color, lw: 1.6, wob: 0.1 });
    g.circle(x + s * 0.35, y - s * 0.55, s * 0.22, { fill: color, lw: 1.4 });
    g.path([[x + s * 0.2, y - s * 0.68], [x + s * 0.24, y - s * 0.86], [x + s * 0.32, y - s * 0.7]], { fill: color, lw: 1.2 });
    g.path([[x + s * 0.42, y - s * 0.7], [x + s * 0.48, y - s * 0.86], [x + s * 0.52, y - s * 0.68]], { fill: color, lw: 1.2 });
    g.line(x - s * 0.35, y - s * 0.5, x - s * 0.6, y - s * 0.7, { lw: 2 });
  }

  function bird(g, x, y, s) {
    g.path([[x - s, y], [x - s * 0.45, y - s * 0.55], [x, y]], { stroke: true, lw: 2 });
    g.path([[x, y], [x + s * 0.45, y - s * 0.55], [x + s, y]], { stroke: true, lw: 2 });
  }

  function lamp(g, x, y, h, color) {
    g.line(x, y, x, y - h, { lw: 3 });
    g.path([[x, y - h], [x - 4, y - h - 6], [x + 4, y - h - 6]], { stroke: true, lw: 2 });
    g.rect(x - 9, y - h - 34, 18, 24, { fill: "#e7d9ae", lw: 2 });
    g.path([[x - 12, y - h - 34], [x, y - h - 44], [x + 12, y - h - 34]], { fill: color, lw: 2 });
  }

  function wires(g, x1, y1, x2, y2, sag) {
    g.path([[x1, y1], [(x1 + x2) / 2, Math.max(y1, y2) + sag], [x2, y2]], { stroke: true, lw: 1.2, amp: 0.4 });
    for (let i = 0; i < 3; i++) {
      const t = 0.3 + i * 0.2;
      const px = x1 + (x2 - x1) * t;
      const py = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * sag;
      bird(g, px, py - 4, 9);
    }
  }

  /* ---------- 树木 ---------- */

  function tree(g, x, groundY, h, kind, colors) {
    const trunk = colors.trunk || "#7d6650";
    const leaf = colors.leaf || "#7c8b63";
    const leaf2 = colors.leaf2 || "#97a37b";
    const bark = colors.bark || "#5b4c3e";
    if (kind === "willow") {
      g.path([[x - 10, groundY], [x - 5, groundY - h * 0.5], [x + 2, groundY - h * 0.72], [x + 8, groundY - h * 0.5], [x + 10, groundY]], { fill: trunk, lw: 2.4 });
      for (let i = 0; i < 9; i++) {
        const bx = x - h * 0.32 + i * h * 0.08;
        g.path([[x, groundY - h * 0.68], [bx, groundY - h * (0.55 + (i % 3) * 0.08)], [bx + 14, groundY - h * 0.2]], { stroke: true, lw: 1.6, fill: leaf2, fillAlpha: 0.9, fillOffset: 0 });
        for (let k = 0; k < 3; k++) g.line(bx + 4 + k * 3, groundY - h * (0.45 - k * 0.08), bx + 2 + k * 3, groundY - h * (0.28 - k * 0.05), { lw: 0.8, alpha: 0.6 });
      }
      return;
    }
    if (kind === "bamboo") {
      for (let i = 0; i < 7; i++) {
        const bx = x - 45 + i * 15;
        const bh = h * (0.55 + (i % 3) * 0.18);
        g.line(bx, groundY, bx + 4, groundY - bh, { lw: 3 });
        for (let k = 0; k < 4; k++) {
          const yy = groundY - bh + 26 + k * 30;
          g.path([[bx + 3, yy], [bx + 26, yy - 8], [bx + 12, yy - 2]], { stroke: true, lw: 1.2, fill: leaf, fillOffset: 0, fillOffsetY: 0 });
          g.path([[bx + 3, yy + 8], [bx - 20, yy + 2], [bx - 8, yy + 10]], { stroke: true, lw: 1.2, fill: leaf2, fillOffset: 0, fillOffsetY: 0 });
        }
      }
      return;
    }
    if (kind === "palm") {
      g.path([[x - 8, groundY], [x - 2, groundY - h * 0.55], [x + 6, groundY - h * 0.72], [x + 12, groundY - h * 0.55], [x + 10, groundY]], { fill: trunk, lw: 2.4 });
      for (let i = 0; i < 6; i++) {
        const a = -2.7 + i * 0.52;
        g.path([[x, groundY - h * 0.72], [x + Math.cos(a) * h * 0.28, groundY - h * 0.72 + Math.sin(a) * h * 0.2], [x + Math.cos(a) * h * 0.36, groundY - h * 0.62 + Math.sin(a) * h * 0.3]], { stroke: true, lw: 2.4, fill: leaf, fillOffset: 0 });
        for (let k = 0; k < 4; k++) g.line(x + Math.cos(a) * h * 0.1 * k, groundY - h * 0.72 + Math.sin(a) * h * 0.1 * k, x + Math.cos(a + 0.14) * h * 0.14 * k, groundY - h * 0.7 + Math.sin(a + 0.14) * h * 0.14 * k, { lw: 0.8, alpha: 0.5 });
      }
      return;
    }
    if (kind === "pine") {
      g.rect(x - 8, groundY - h * 0.55, 16, h * 0.55, { fill: trunk, lw: 2.2 });
      for (let i = 0; i < 4; i++) {
        const yy = groundY - h * (0.4 + i * 0.16);
        const ww = h * (0.3 - i * 0.055);
        g.path([[x - ww, yy], [x, yy - h * 0.18], [x + ww, yy], [x + ww * 0.4, yy + 6], [x - ww * 0.4, yy + 6]], { fill: i % 2 ? leaf : leaf2, lw: 2 });
      }
      return;
    }
    // 阔叶树：树干 + 枝 + 团状树冠
    const trunkW = h * 0.035;
    g.path([[x - trunkW, groundY], [x - trunkW * 0.55, groundY - h * 0.42], [x - trunkW * 0.2, groundY - h * 0.62], [x + trunkW * 0.3, groundY - h * 0.4], [x + trunkW, groundY]], { fill: trunk, lw: 2.2 });
    g.line(x - trunkW * 0.2, groundY - h * 0.5, x - h * 0.18, groundY - h * 0.68, { lw: 2.6 });
    g.line(x + trunkW * 0.2, groundY - h * 0.48, x + h * 0.2, groundY - h * 0.7, { lw: 2.6 });
    g.line(x, groundY - h * 0.55, x + h * 0.04, groundY - h * 0.78, { lw: 2 });
    const blobs = kind === "ginkgo" ? 7 : 8;
    for (let i = 0; i < blobs; i++) {
      const a = (i / blobs) * Math.PI * 2;
      const rx = h * 0.26 + (i % 2) * h * 0.03;
      const bx = x + Math.cos(a) * h * 0.18;
      const by = groundY - h * 0.72 + Math.sin(a) * h * 0.13;
      g.blob(bx, by, rx * 0.62, rx * 0.55, { fill: i % 2 ? leaf : leaf2, lw: 2, wob: 0.13 });
    }
    g.blob(x, groundY - h * 0.87, h * 0.19, h * 0.13, { fill: leaf, lw: 2, wob: 0.12 });
  }

  /* ---------- 店铺 ---------- */

  function shopFront(g, x, y, w, type, city, idx) {
    const accent = city.palette.accent;
    const wall = col(city, idx);
    const cream = "#f3ead9";
    const glass = "#d8ded3";
    const h = 150;
    g.rect(x, y, w, h, { fill: cream, lw: 2.2, fillOffset: 1.2, fillOffsetY: 1.6 });
    // 橱窗
    g.rect(x + 12, y + 46, w * 0.62, h - 62, { fill: glass, lw: 2 });
    g.line(x + 12 + w * 0.31, y + 46, x + 12 + w * 0.31, y + h - 16, { lw: 1, alpha: 0.7 });
    // 门
    g.rect(x + w * 0.72, y + 46, w * 0.19, h - 46, { fill: type === "book" ? accent : "#8d6a4e", lw: 1.8 });
    g.circle(x + w * 0.72 + w * 0.15, y + 46 + (h - 46) * 0.55, 2.2, { fill: "#e9d9a8", stroke: false });
    // 店里的小东西
    const ix = x + 22;
    const iy = y + h - 30;
    if (type === "book") {
      for (let i = 0; i < 4; i++) g.rect(ix + i * 16, iy - 18 - (i % 2) * 5, 12, 18 + (i % 2) * 5, { fill: [accent, "#6f7d68", "#b07a54", "#8b8d7c"][i % 4], lw: 1.2 });
      g.rect(ix + 70, iy - 14, 26, 14, { fill: "#efe4cb", lw: 1.2 });
      g.line(ix + 70, iy - 11, ix + 96, iy - 11, { lw: 0.8 });
    } else if (type === "flower") {
      for (let i = 0; i < 4; i++) {
        g.line(ix + i * 18, iy, ix + i * 18, iy - 24, { lw: 1.4 });
        g.blob(ix + i * 18, iy - 26, 7, 7, { fill: [accent, "#d9a0a0", "#e8cf8a"][i % 3], lw: 1, wob: 0.2 });
      }
    } else if (type === "bakery") {
      for (let i = 0; i < 4; i++) g.blob(ix + i * 17, iy - 14, 8, 6, { fill: "#d2a15f", lw: 1.2, wob: 0.08 });
      g.rect(ix + 68, iy - 20, 22, 20, { fill: "#e3c994", lw: 1.2 });
    } else if (type === "cafe") {
      for (let i = 0; i < 3; i++) {
        g.rect(ix + i * 20, iy - 10, 11, 10, { fill: "#efe4cb", lw: 1.1 });
        g.line(ix + i * 20 + 5, iy - 10, ix + i * 20 + 5, iy - 16, { lw: 1 });
      }
      g.rect(ix + 66, iy - 24, 30, 4, { fill: "#8a6b4f", lw: 1.2 });
      g.line(ix + 70, iy - 20, ix + 70, iy, { lw: 1 });
      g.line(ix + 92, iy - 20, ix + 92, iy, { lw: 1 });
    } else {
      for (let i = 0; i < 2; i++) g.rect(ix + i * 26, iy - 16, 20, 16, { fill: i ? accent : "#c8b68f", lw: 1.2 });
    }
    // 招牌
    const text = city.scene.signs[(idx + (type === "book" ? 1 : 0)) % city.scene.signs.length];
    signBoard(g, x + 8, y + 8, w - 16, 30, text, type === "book" ? accent : "#f3ead9", type === "book" ? "#f7f1e5" : INK, 17);
    // 雨棚
    if (type === "cafe" || type === "flower" || type === "bakery") {
      awning(g, x + 4, y + 36, w - 8, accent, cream);
    }
  }

  /* ---------- 建筑 ---------- */

  function building(g, b, city, idx, back) {
    const x = b.x;
    const w = b.w;
    const h = b.h;
    const base = b.base;
    const top = base - h;
    const style = b.style;
    const accent = city.palette.accent;
    const wall = back ? "#d9d2c2" : col(city, idx);
    const wall2 = back ? "#cdc5b4" : col(city, idx + 2);
    const roof = city.palette.roof || "#5b5f57";
    const glass = "#d8ded3";
    const floors = Math.max(2, Math.floor((h - 170) / 86));
    const groundY = base - 150;

    // 主体
    g.rect(x, top, w, h, { fill: wall, lw: 2.6, fillOffset: 1.4, fillOffsetY: 1.9 });

    // 屋顶
    if (["shikumen", "hutong", "waterTown", "hanok", "machiya", "qilou", "drum"].includes(style)) {
      tileRoof(g, x, top + 6, w, 26, roof, 12);
    } else if (style === "redRoof" || style === "russian") {
      g.path([[x - 8, top + 8], [x + w * 0.5, top - 34], [x + w + 8, top + 8], [x + w * 0.5, top + 18]], { fill: style === "russian" ? "#7d8a6f" : "#b06a52", lw: 2.4, fillOffset: 1.4, fillOffsetY: 1.8 });
      // 老虎窗
      g.rect(x + w * 0.42, top + 2, w * 0.16, 22, { fill: wall, lw: 1.6 });
    } else if (style === "haussmann" || style === "altbau") {
      g.path([[x - 8, top + 6], [x + 6, top - 18], [x + w - 6, top - 18], [x + w + 8, top + 6], [x + w * 0.5, top + 12]], { fill: "#7d7d70", lw: 2.2 });
      for (let i = 0; i < 4; i++) g.rect(x + 18 + i * (w - 36) / 4, top - 8, 22, 20, { fill: wall, lw: 1.2 });
    } else if (style === "townhouse" || style === "brownstone") {
      g.rect(x - 8, top - 10, w + 16, 18, { fill: roof, lw: 2.2 });
      g.rect(x + w * 0.18, top - 28, 16, 22, { fill: "#9a6b52", lw: 1.6 });
      g.rect(x + w * 0.7, top - 28, 16, 22, { fill: "#9a6b52", lw: 1.6 });
    } else {
      flatRoof(g, x, top - 2, w, roof);
    }

    // 窗与立面细节
    const winW = 34;
    const winH = 46;
    for (let f = 0; f < floors; f++) {
      const wy = groundY - 10 - (f + 1) * 82 + 14;
      if (wy < top + 42) continue;
      const nWin = Math.max(2, Math.floor((w - 34) / 58));
      for (let i = 0; i < nWin; i++) {
        const wx = x + 24 + i * ((w - 36) / nWin);
        if (style === "qilou") {
          archWindow(g, wx, wy, winW * 0.9, winH, { shutter: accent, glass: glass });
        } else if (style === "haussmann" || style === "altbau" || style === "venetian" || style === "russian") {
          archWindow(g, wx, wy, winW, winH, { shutter: style === "venetian" ? "#7d8a6f" : null, glass: glass });
          if (style === "haussmann" || style === "altbau") {
            g.line(wx - 6, wy + winH + 4, wx + winW + 6, wy + winH + 4, { lw: 1.3 });
            for (let k = 0; k < 4; k++) g.line(wx - 6 + k * (winW + 12) / 3, wy + winH + 4, wx - 6 + k * (winW + 12) / 3, wy + winH + 12, { lw: 1 });
          }
        } else if (style === "hanok" || style === "machiya") {
          g.rect(wx, wy, winW, winH, { fill: "#efe4cb", lw: 1.6 });
          for (let k = 1; k < 4; k++) g.line(wx + k * winW / 4, wy, wx + k * winW / 4, wy + winH, { lw: 0.9 });
          for (let k = 1; k < 4; k++) g.line(wx, wy + k * winH / 4, wx + winW, wy + k * winH / 4, { lw: 0.9 });
        } else {
          windowRect(g, wx, wy, winW, winH, { glass: glass, flower: f === floors - 1 && i % 2 === 0 ? accent : null });
        }
      }
      // 层线
      if (style === "shikumen" || style === "hutong" || style === "townhouse") {
        g.line(x + 4, wy + winH + 18, x + w - 4, wy + winH + 18, { lw: 0.9, alpha: 0.35 });
      }
    }

    // 风格化门/底商
    if (b.shop) {
      shopFront(g, x + 6, groundY, w - 12, b.shop, city, idx);
    } else {
      g.rect(x, groundY, w, 150, { fill: wall2, lw: 2.2, fillOffset: 1.2, fillOffsetY: 1.6 });
      const doorX = x + w * 0.42;
      if (style === "shikumen") {
        // 石库门
        g.path([[doorX - 42, base], [doorX - 42, base - 78], [doorX - 30, base - 96], [doorX, base - 104], [doorX + 30, base - 96], [doorX + 42, base - 78], [doorX + 42, base]], { fill: "#9c8f7e", lw: 2.4 });
        g.rect(doorX - 30, base - 94, 60, 94, { fill: "#5c4a3d", lw: 2 });
        g.line(doorX, base - 94, doorX, base, { lw: 1.2, alpha: 0.6 });
        g.rect(doorX - 42, base - 104, 84, 12, { fill: "#8f816e", lw: 1.6 });
      } else if (style === "hutong") {
        g.rect(doorX - 28, base - 80, 56, 80, { fill: accent, lw: 2 });
        g.rect(doorX - 38, base - 88, 76, 10, { fill: "#5c5f55", lw: 1.4 });
      } else if (style === "waterTown") {
        g.rect(doorX - 34, base - 84, 68, 84, { fill: "#6c5b46", lw: 2 });
        g.rect(doorX - 24, base - 74, 48, 44, { fill: "#efe4cb", lw: 1.4 });
      } else {
        g.rect(doorX - 30, base - 86, 60, 86, { fill: style === "altbau" ? accent : "#6d5a47", lw: 2 });
        g.circle(doorX + 18, base - 44, 2.2, { fill: "#e6d5a5", stroke: false });
      }
      // 小窗
      g.rect(x + 18, groundY + 36, 44, 54, { fill: glass, lw: 1.6 });
      g.rect(x + w - 62, groundY + 36, 44, 54, { fill: glass, lw: 1.6 });
      // 店招式小牌
      if (w > 170) signBoard(g, x + w * 0.5 - 40, groundY + 10, 80, 24, city.scene.signs[idx % city.scene.signs.length], "#f3ead9", INK, 14);
    }

    // 侧边管线、空调
    if (idx % 2 === 0) {
      g.line(x + w - 6, top + 20, x + w - 6, base - 10, { lw: 1.2, alpha: 0.55 });
      g.rect(x + w * 0.72, groundY - 60, 26, 18, { fill: "#cfc8b8", lw: 1.2 });
      g.line(x + w * 0.72 + 6, groundY - 60, x + w * 0.72 + 6, groundY - 68, { lw: 1 });
    }
    // 晾衣杆
    if (idx % 3 === 1) {
      const ly = top + 60;
      g.line(x + 10, ly, x + w - 10, ly, { lw: 1.6 });
      for (let i = 0; i < 3; i++) {
        const lx = x + 26 + i * 28;
        g.rect(lx, ly + 2, 18, 26, { fill: [accent, "#e7dcc2", "#9aa6a0"][i % 3], lw: 1.2 });
      }
    }
  }

  /* ---------- 远景 ---------- */

  function hills(g, city) {
    const c = city.palette.fills;
    const h = city.scene.hills;
    if (!h || h === "none") return;
    const baseY = 840;
    const color = c[2] || "#aab4a4";
    if (h === "mountain") {
      g.path([[-40, baseY], [80, baseY - 170], [230, baseY - 60], [360, baseY - 230], [520, baseY - 90], [700, baseY - 200], [860, baseY - 50], [1010, baseY - 160], [1240, baseY]], { fill: "#c4cbbd", lw: 2, fillAlpha: 0.55, stroke: false });
      g.path([[80, baseY - 170], [140, baseY - 120], [200, baseY - 130]], { stroke: true, lw: 1.2, alpha: 0.4 });
    } else {
      for (let i = 0; i < 3; i++) {
        g.blob(180 + i * 420, baseY - 30 - i * 12, 280, 110 + i * 10, { fill: "#c3c9ba", lw: 1.5, fillAlpha: 0.45, stroke: false });
      }
    }
  }

  function farRoofs(g, city) {
    const baseY = 882;
    const roof = city.palette.roof || "#6a6d62";
    let x = -20;
    let i = 0;
    while (x < 1220) {
      const w = 70 + ((i * 53) % 90);
      const h = 40 + ((i * 37) % 55);
      g.rect(x, baseY - h, w, h, { fill: i % 2 ? "#d6cfbf" : "#ded7c8", lw: 1.4, fillAlpha: 0.8 });
      if (city.scene.styles[0] === "waterTown" || city.scene.styles[0] === "shikumen" || city.scene.styles[0] === "hutong") {
        g.path([[x - 5, baseY - h], [x + w * 0.2, baseY - h - 8], [x + w * 0.8, baseY - h - 8], [x + w + 5, baseY - h], [x + w * 0.5, baseY - h + 3]], { fill: roof, lw: 1.4, fillAlpha: 0.8 });
      } else {
        g.rect(x - 3, baseY - h - 7, w + 6, 8, { fill: roof, lw: 1.2, fillAlpha: 0.8 });
      }
      for (let k = 0; k < Math.floor(w / 22); k++) {
        g.rect(x + 8 + k * 20, baseY - h + 14, 8, 10, { fill: "#8d8b7d", stroke: false });
      }
      x += w + 4;
      i++;
    }
  }

  function waterBand(g, city) {
    const w = city.scene.water;
    if (!["lake", "sea", "river"].includes(w)) return;
    const y = 806;
    const color = w === "sea" ? "#a9bfc1" : "#b6c6bd";
    g.rect(-20, y, 1240, 70, { fill: color, lw: 0, stroke: false, fillAlpha: 0.6 });
    for (let i = 0; i < 14; i++) {
      const yy = y + 10 + (i % 5) * 12;
      g.line(30 + (i * 89) % 1100, yy, 90 + (i * 89) % 1100, yy, { lw: 1.1, alpha: 0.4 });
    }
    if (w === "sea") {
      // 远处小帆
      g.path([[980, y + 20], [980, y - 18], [1010, y + 20]], { fill: "#e8dfc9", lw: 1.4 });
      g.line(980, y + 20, 980, y + 32, { lw: 1.2 });
    }
  }

  /* ---------- 前景街道 ---------- */

  function sidewalk(g, city) {
    const accent = city.palette.accent;
    const road = "#c9c2b2";
    const pave = "#ded6c6";
    const yTop = BASE_Y + 8;
    // 人行道
    g.path([[-20, yTop], [300, yTop - 6], [700, yTop + 2], [1220, yTop - 8], [1220, CURB_Y + 6], [700, CURB_Y + 2], [300, CURB_Y - 2], [-20, CURB_Y + 8]], { fill: pave, lw: 2.2 });
    for (let i = 0; i < 12; i++) {
      const x = 20 + i * 100;
      g.line(x, yTop + 18 + (i % 2) * 4, x - 10, CURB_Y - 10, { lw: 0.7, alpha: 0.25 });
    }
    // 路缘
    g.path([[-20, CURB_Y + 6], [300, CURB_Y], [700, CURB_Y + 4], [1220, CURB_Y - 4]], { stroke: true, lw: 3.2 });
    // 马路
    g.rect(-20, CURB_Y + 4, 1240, 1600 - CURB_Y, { fill: road, lw: 0, stroke: false, fillAlpha: 0.9 });
    // 路面接缝与斑马线
    for (let i = 0; i < 7; i++) g.line(40 + i * 180, CURB_Y + 50, 80 + i * 180, 1570, { lw: 0.8, alpha: 0.18 });
    for (let i = 0; i < 7; i++) g.rect(500 + i * 34, CURB_Y + 34, 16, 64, { fill: "#efe8d8", lw: 1, fillAlpha: 0.8 });
    // 井盖
    g.blob(210, 1500, 26, 12, { fill: "#a9a291", lw: 1.6, wob: 0.03 });
    g.line(190, 1500, 230, 1500, { lw: 1 });
  }

  function canalFront(g, city) {
    const y = 1372;
    const water = "#a9bdb4";
    g.rect(-20, y, 1240, 1600 - y, { fill: water, lw: 0, stroke: false });
    for (let i = 0; i < 12; i++) {
      g.line(20 + i * 110, y + 22 + (i % 4) * 16, 80 + i * 110, y + 22 + (i % 4) * 16, { lw: 1.1, alpha: 0.35 });
    }
    // 石驳岸
    g.path([[-20, y], [1220, y - 6]], { stroke: true, lw: 3 });
    for (let i = 0; i < 9; i++) g.line(20 + i * 140, y + 8, 20 + i * 140, y + 36, { lw: 1, alpha: 0.4 });
    // 台阶下水
    for (let i = 0; i < 4; i++) g.line(760 - i * 12, y + 6 + i * 16, 880 + i * 12, y + 2 + i * 16, { lw: 1.2 });
  }

  function foregroundProps(g, city) {
    const p = city.scene.props;
    const accent = city.palette.accent;
    const leaf = city.palette.leaf || "#7d8b69";
    // 自行车
    if (p.includes("bike")) {
      bicycle(g, 300, 1420, 92, "#5a5549", accent);
      bicycle(g, 990, 1315, 74, "#6d6557", accent);
    }
    if (p.includes("scooter")) scooter(g, 1085, 1428, 84, "#b7b0a0", accent);
    // 咖啡座
    if (p.includes("cafe")) {
      const tx = 165;
      const ty = 1292;
      g.circle(tx, ty, 30, { fill: "#efe4ce", lw: 2.2 });
      g.line(tx, ty + 6, tx, ty + 58, { lw: 2.4 });
      g.circle(tx, ty + 60, 8, { fill: "#c9bda8", lw: 1.6 });
      g.circle(tx + 8, ty - 8, 5, { fill: "#8a6b4f", lw: 1.2 });
      g.rect(tx + 10, ty - 14, 12, 8, { fill: "#efe4ce", lw: 1 });
      g.circle(tx + 46, ty + 14, 16, { fill: "#d8cdb8", lw: 1.8 });
      g.line(tx + 46, ty + 26, tx + 46, ty + 54, { lw: 1.6 });
    }
    // 花盆
    for (let i = 0; i < 3; i++) plantPot(g, 420 + i * 46, 1298, 34, leaf, "#b1745b");
    // 猫
    if (p.includes("cat")) cat(g, 1120, 1510, 46, "#b59a7a");
    // 路灯
    lamp(g, 880, 1330, 190, accent);
    // 招牌立牌
    if (p.includes("book")) {
      g.rect(700, 1270, 56, 74, { fill: "#f3ead9", lw: 2 });
      g.text("BOOKS", 728, 1302, { size: 13, align: "center", weight: 700, tracking: 1 });
      g.text("二手", 728, 1324, { size: 14, align: "center", weight: 600 });
    }
    // 落叶
    for (let i = 0; i < 9; i++) {
      const lx = 60 + ((i * 137) % 1060);
      const ly = 1380 + ((i * 71) % 120);
      g.blob(lx, ly, 5, 2.6, { fill: i % 2 ? "#b9a06b" : accent, lw: 0.8, wob: 0.1 });
    }
  }

  /* ---------- 入口 ---------- */

  function drawBack(g, city) {
    hills(g, city);
    waterBand(g, city);
    farRoofs(g, city);
    // 云
    for (let i = 0; i < 3; i++) {
      const x = 160 + i * 420;
      const y = 500 + (i % 2) * 60;
      g.path([[x, y], [x + 30, y - 16], [x + 68, y - 10], [x + 92, y + 4], [x + 60, y + 8], [x + 24, y + 6]], { stroke: true, lw: 1.8, alpha: 0.45 });
    }
    for (let i = 0; i < 4; i++) bird(g, 740 + i * 38, 520 + (i % 2) * 18, 10);
    // 地标
    const lm = city.landmark;
    const fn = window.Landmarks[lm.type];
    if (fn && lm.type !== "stoneBridge") fn(g, { x: lm.x, y: lm.y, h: lm.h, w: lm.w, tiers: lm.tiers, domes: lm.domes, c: city.palette.landmark || { body: city.palette.fills[0], roof: city.palette.roof, accent: city.palette.accent } });
  }

  function drawMid(g, city) {
    const styles = city.scene.styles;
    const shops = city.scene.shops || [];
    const k = city.index || 0;
    // 后排建筑（低，柔）
    let bx = -30;
    let i = 0;
    while (bx < 1220) {
      const w = 150 + ((i * 67 + k * 31) % 80);
      building(g, { x: bx, w: w, h: 180 + ((i * 43 + k * 17) % 120), base: 1220, style: styles[(i + 1) % styles.length], shop: null }, city, i + 1, true);
      bx += w - 6;
      i++;
    }
    // 主排
    bx = -50;
    i = 0;
    while (bx < 1220) {
      const w = 172 + ((i * 59 + k * 37) % 66);
      const h = 300 + ((i * 71 + k * 53) % 210);
      const shop = i < shops.length ? shops[i] : null;
      building(g, { x: bx, w: w, h: h, base: BASE_Y, style: styles[i % styles.length], shop: shop }, city, i, false);
      bx += w - 10;
      i++;
    }
    // 电线
    wires(g, -20, 640, 1220, 600, 80);
  }

  function drawFront(g, city) {
    if (city.scene.water === "canal") canalFront(g, city);
    else sidewalk(g, city);
    if (city.landmark.type === "stoneBridge") {
      window.Landmarks.stoneBridge(g, { x: 620, y: 1460, h: 165, w: 300, c: city.palette.landmark });
    }
    // 行道树
    const t = city.scene.tree;
    const tc = { trunk: city.palette.trunk || "#7d6650", leaf: city.palette.leaf || "#7d8b69", leaf2: city.palette.leaf2 || "#98a37d", bark: "#5b4c3e" };
    const spots = city.scene.treeSpots || [[96, 1330, 540], [1106, 1326, 520]];
    for (const [x, y, h] of spots) tree(g, x, y, h, t, tc);
    // 中景小树
    for (let i = 0; i < 2; i++) tree(g, 400 + i * 400, 1273, 160, t === "bamboo" ? "bamboo" : t, tc);
    foregroundProps(g, city);
  }

  window.Streets = { drawBack, drawMid, drawFront, person, bicycle, cat, tree, plantPot, BASE_Y };
})();
