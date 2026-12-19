/* 2.0 地标建筑库：公共笔刷与通用构件。 */
(function () {
  const L2 = (window.Landmarks2 = window.Landmarks2 || {});
  const INK = "#211f1b";

  function pal(o) {
    const c = o.c || {};
    return {
      body: c.body || "#c9c3b7",
      roof: c.roof || "#5d6158",
      accent: c.accent || "#b45a4e",
      light: c.light || "#ece3d2",
      base: c.base || "#b7ad9d",
      dark: c.dark || "#4b463d"
    };
  }

  function box(g, x, y, w, h, fill, o) {
    o = o || {};
    g.rect(x, y, w, h, { fill, lw: o.lw == null ? 2.2 : o.lw, stroke: o.stroke !== false, fillOffset: o.fo == null ? 1.4 : o.fo, fillOffsetY: o.fy == null ? 1.8 : o.fy, fillAlpha: o.alpha });
  }

  function line(g, x1, y1, x2, y2, lw, alpha) {
    g.line(x1, y1, x2, y2, { lw: lw == null ? 2 : lw, alpha: alpha == null ? 1 : alpha });
  }

  function poly(g, pts, fill, o) {
    o = o || {};
    g.path(pts, { fill, lw: o.lw == null ? 2.4 : o.lw, stroke: o.stroke !== false, fillOffset: o.fo == null ? 1.3 : o.fo, fillOffsetY: o.fy == null ? 1.8 : o.fy, fillAlpha: o.alpha });
  }

  function winGrid(g, x, y, w, h, cols, rows, glass, o) {
    o = o || {};
    const gw = w / cols;
    const gh = h / rows;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const wx = x + i * gw + gw * 0.24;
        const wy = y + j * gh + gh * 0.24;
        g.rect(wx, wy, gw * 0.52, gh * 0.5, { fill: glass || "#d9ddd3", lw: o.lw == null ? 1.2 : o.lw, fillOffset: 0.8, fillOffsetY: 1 });
      }
    }
  }

  function verticalWindows(g, x, y, w, h, cols, floorH, glass) {
    const step = w / cols;
    for (let f = 0; f * floorH < h - 14; f++) {
      for (let i = 0; i < cols; i++) {
        g.rect(x + i * step + step * 0.24, y + f * floorH + 10, step * 0.52, floorH * 0.52, { fill: glass || "#d9ddd3", lw: 1.1, fillOffset: 0.6, fillOffsetY: 0.8 });
      }
    }
  }

  function roof(g, x, y, w, h, fill) {
    g.path([[x - 12, y + 3], [x + 4, y - 4], [x + w * 0.2, y - h * 0.7], [x + w / 2, y - h], [x + w * 0.8, y - h * 0.7], [x + w - 4, y - 4], [x + w + 12, y + 3], [x + w * 0.55, y + 6], [x + w * 0.45, y + 6]], { fill, lw: 2.2, fillOffset: 1.2, fillOffsetY: 1.7 });
  }

  function gable(g, x, y, w, h, fill) {
    g.path([[x - 5, y], [x + w / 2, y - h], [x + w + 5, y], [x + w * 0.8, y + 4], [x + w * 0.2, y + 4]], { fill, lw: 2 });
  }

  function dome(g, cx, baseY, r, color, o) {
    o = o || {};
    g.path([[cx - r, baseY], [cx - r * 0.98, baseY - r * 0.55], [cx - r * 0.6, baseY - r * 0.95], [cx, baseY - r * 1.12], [cx + r * 0.6, baseY - r * 0.95], [cx + r * 0.98, baseY - r * 0.55], [cx + r, baseY]], { fill: color, lw: 2.3 });
    g.line(cx - r, baseY, cx + r, baseY, { lw: 2 });
    for (let i = 1; i < 4; i++) {
      g.path([[cx - r * 0.95, baseY - r * 0.1 * i], [cx, baseY - r * 0.18 - r * 0.1 * i], [cx + r * 0.95, baseY - r * 0.1 * i]], { stroke: true, lw: 0.9, alpha: 0.5 });
    }
    if (o.lantern !== false) {
      g.rect(cx - r * 0.12, baseY - r * 1.46, r * 0.24, r * 0.3, { fill: color, lw: 1.8 });
      g.circle(cx, baseY - r * 1.55, r * 0.09, { fill: o.accent || "#c9a45e", lw: 1.4 });
    }
  }

  function minaret(g, x, baseY, h, w, color, roofColor) {
    box(g, x - w / 2, baseY - h, w, h, color);
    for (let i = 1; i < 3; i++) g.line(x - w * 0.62, baseY - h * i / 3, x + w * 0.62, baseY - h * i / 3, { lw: 1.4 });
    g.path([[x - w * 0.8, baseY - h], [x, baseY - h - w * 0.9], [x + w * 0.8, baseY - h], [x + w * 0.45, baseY - h + 5], [x - w * 0.45, baseY - h + 5]], { fill: roofColor, lw: 2 });
    g.line(x, baseY - h - w * 0.9, x, baseY - h - w * 1.5, { lw: 2 });
  }

  function clock(g, cx, cy, r, color) {
    g.circle(cx, cy, r, { fill: color || "#f3ead9", lw: 1.8, n: 16 });
    g.line(cx, cy, cx, cy - r * 0.62, { lw: 1.4 });
    g.line(cx, cy, cx + r * 0.4, cy + r * 0.2, { lw: 1.2 });
  }

  function mast(g, x, y1, y2, lw) {
    g.line(x, y1, x, y2, { lw: lw || 2.4 });
    g.line(x - 5, y2, x + 5, y2, { lw: 1.4 });
  }

  /* 通用现代塔：玻璃 / 石塔 / 装饰艺术 */
  L2.genericTower = function (g, o) {
    const c = pal(o);
    const v = o.variant || "glass";
    const x = o.x, y = o.y, h = o.h;
    const w = o.w || h * 0.2;
    if (v === "deco") {
      const steps = 4;
      for (let i = 0; i < steps; i++) {
        const t = i / steps;
        const ww = w * (1 - t * 0.52);
        const yy = y - h * (0.18 + t * 0.2);
        box(g, x - ww / 2, yy - h * 0.2, ww, h * 0.2, c.body);
      }
      mast(g, x, y - h * 0.78, y - h, 2.2);
      verticalWindows(g, x - w * 0.36, y - h * 0.72, w * 0.72, h * 0.56, 4, 20, c.dark);
      return;
    }
    const pts = [[x - w / 2, y], [x - w * 0.42, y - h * 0.96], [x + w * 0.42, y - h * 0.96], [x + w / 2, y]];
    poly(g, pts, c.body, { alpha: 0.9 });
    winGrid(g, x - w * 0.36, y - h * 0.9, w * 0.72, h * 0.78, 6, Math.max(8, Math.round(h / 48)), c.dark, { lw: 0.9 });
    g.line(x, y - h * 0.96, x, y - h, { lw: 2 });
  };

  /* 通用店屋排：亚洲 / 欧洲 / 北美 / 热带 */
  L2.row = function (g, o) {
    const c = pal(o);
    const style = o.style || "euro";
    const n = o.count || 3;
    const x0 = o.x, base = o.y, total = o.w, hBase = o.h;
    const uw = total / n;
    for (let i = 0; i < n; i++) {
      const x = x0 + i * uw;
      const w = uw - 4;
      const k = (i % 3);
      const h = hBase * (0.82 + k * 0.09);
      const wall = [c.body, c.base, c.light][k % 3];
      if (style === "asian") {
        box(g, x, base - h, w, h, wall);
        roof(g, x, base - h, w, 26, c.roof);
        g.rect(x + w * 0.12, base - h * 0.52, w * 0.76, h * 0.2, { fill: c.dark, lw: 1.4 });
        for (let s = 0; s < 2; s++) g.rect(x + w * 0.14, base - h * (0.3 - s * 0.12), w * 0.72, 7, { fill: c.accent, lw: 1 });
      } else if (style === "japanese") {
        box(g, x, base - h, w, h, "#d9cbb3");
        roof(g, x, base - h, w, 24, c.roof);
        for (let s = 0; s < 4; s++) g.line(x + 8, base - h + 18 + s * 16, x + w - 8, base - h + 18 + s * 16, { lw: 0.9, alpha: 0.5 });
        g.rect(x + w * 0.2, base - h * 0.34, w * 0.6, h * 0.26, { fill: c.dark, lw: 1.4 });
      } else if (style === "canal") {
        box(g, x, base - h, w, h, wall);
        gable(g, x, base - h, w, h * 0.16, c.roof);
        g.rect(x + w * 0.18, base - h * 0.55, w * 0.22, h * 0.12, { fill: c.light, lw: 1.2 });
        g.rect(x + w * 0.58, base - h * 0.55, w * 0.22, h * 0.12, { fill: c.light, lw: 1.2 });
        g.rect(x + w * 0.3, base - h * 0.24, w * 0.4, h * 0.24, { fill: c.dark, lw: 1.4 });
      } else if (style === "brown") {
        box(g, x, base - h, w, h, "#9a6a4f");
        box(g, x - 4, base - h - 6, w + 8, 10, c.roof);
        for (let f = 0; f < 3; f++) {
          g.rect(x + w * 0.18, base - h + 20 + f * h * 0.22, w * 0.26, h * 0.13, { fill: c.dark, lw: 1.2 });
          g.rect(x + w * 0.58, base - h + 20 + f * h * 0.22, w * 0.26, h * 0.13, { fill: c.dark, lw: 1.2 });
        }
        g.rect(x + w * 0.3, base - h * 0.27, w * 0.4, h * 0.27, { fill: c.dark, lw: 1.5 });
      } else if (style === "deco") {
        box(g, x, base - h, w, h, wall);
        g.rect(x, base - h - 10, w, 12, { fill: c.accent, lw: 1.6 });
        for (let f = 0; f < 3; f++) g.rect(x + w * 0.2, base - h + 18 + f * h * 0.23, w * 0.6, h * 0.12, { fill: c.light, lw: 1.1 });
      } else if (style === "modern") {
        box(g, x, base - h, w, h, "#b9c2c4");
        winGrid(g, x + 4, base - h + 8, w - 8, h - 16, 3, Math.max(4, Math.round(h / 40)), "#9aa9ad", { lw: 0.8 });
      } else {
        box(g, x, base - h, w, h, wall);
        box(g, x - 3, base - h - 7, w + 6, 9, c.roof);
        for (let f = 0; f < 3; f++) {
          for (let s = 0; s < 2; s++) g.rect(x + w * (0.14 + s * 0.46), base - h + 22 + f * h * 0.2, w * 0.26, h * 0.11, { fill: c.dark, lw: 1.1 });
        }
        g.rect(x + w * 0.34, base - h * 0.3, w * 0.32, h * 0.3, { fill: c.dark, lw: 1.4 });
      }
    }
  };

  L2.u = { pal, box, line, poly, winGrid, verticalWindows, roof, gable, dome, minaret, clock, mast };
})();
