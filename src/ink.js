/* 手绘墨线与丝网印刷色块的绘图基底。所有坐标按 1200×1600 设计。 */
(function () {
  const W = 1200;
  const H = 1600;
  const PAPER = "#f4efe4";
  const INK = "#211f1b";

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  class Ink {
    constructor(ctx, seed, scale) {
      this.ctx = ctx;
      this.scale = scale || 1;
      this.rand = mulberry32(typeof seed === "string" ? hash(seed) : seed || 1);
    }
    r(a, b) {
      return a + (b - a) * this.rand();
    }
    pick(arr) {
      return arr[Math.floor(this.rand() * arr.length) % arr.length];
    }
    trace(pts, close) {
      const c = this.ctx;
      c.beginPath();
      if (!pts.length) return;
      c.moveTo(pts[0][0], pts[0][1]);
      if (pts.length === 2) {
        c.lineTo(pts[1][0], pts[1][1]);
      } else {
        for (let i = 1; i < pts.length - 1; i++) {
          const mx = (pts[i][0] + pts[i + 1][0]) / 2;
          const my = (pts[i][1] + pts[i + 1][1]) / 2;
          c.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
        }
        c.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
      }
      if (close) c.closePath();
    }
    jitter(pts, amp, step) {
      amp = amp == null ? 1.15 : amp;
      step = step || 34;
      const out = [pts[0]];
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const dx = b[0] - a[0];
        const dy = b[1] - a[1];
        const len = Math.hypot(dx, dy) || 1;
        const n = Math.max(1, Math.round(len / step));
        for (let k = 1; k <= n; k++) {
          const t = k / n;
          const j = k === n ? 0 : (this.rand() - 0.5) * 2 * amp;
          out.push([a[0] + dx * t + (-dy / len) * j, a[1] + dy * t + (dx / len) * j]);
        }
      }
      return out;
    }
    path(pts, o) {
      o = o || {};
      const c = this.ctx;
      const jittered = this.jitter(pts, o.amp == null ? 1.1 : o.amp, o.step);
      if (o.fill && o.fill !== "none") {
        c.save();
        c.translate(o.fillOffset == null ? 1.6 : o.fillOffset, o.fillOffsetY == null ? 2.2 : o.fillOffsetY);
        this.trace(jittered, true);
        c.fillStyle = o.fill;
        c.globalAlpha = o.fillAlpha == null ? 1 : o.fillAlpha;
        c.fill();
        c.restore();
      }
      if (o.stroke !== false) {
        this.trace(jittered, true);
        c.strokeStyle = o.stroke || INK;
        c.lineWidth = o.lw == null ? 3 : o.lw;
        c.lineJoin = "round";
        c.lineCap = "round";
        c.globalAlpha = o.alpha == null ? 1 : o.alpha;
        c.stroke();
        c.globalAlpha = 1;
      }
    }
    line(x1, y1, x2, y2, o) {
      o = o || {};
      this.path([[x1, y1], [x2, y2]], Object.assign({ stroke: true, lw: 2.4 }, o));
    }
    poly(pts, o) {
      this.path(pts, Object.assign({ stroke: true, lw: 2.6 }, o));
    }
    rect(x, y, w, h, o) {
      o = o || {};
      const r = o.r || 0;
      let pts;
      if (r) {
        pts = [];
        const seg = 6;
        const corners = [
          [x + w - r, y + r, -Math.PI / 2],
          [x + w - r, y + h - r, 0],
          [x + r, y + h - r, Math.PI / 2],
          [x + r, y + r, Math.PI]
        ];
        pts.push([x + r, y]);
        for (const [cx, cy, a0] of corners) {
          for (let i = 0; i <= seg; i++) {
            const a = a0 + (i / seg) * (Math.PI / 2);
            pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
          }
        }
        pts.push([x + r, y]);
      } else {
        pts = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
      }
      this.path(pts, Object.assign({ stroke: true, lw: 2.6 }, o));
    }
    blob(cx, cy, rx, ry, o) {
      o = o || {};
      const n = o.n || 12;
      const pts = [];
      const phase = this.rand() * Math.PI * 2;
      const wob = o.wob == null ? 0.07 : o.wob;
      for (let i = 0; i < n; i++) {
        const a = phase + (i / n) * Math.PI * 2;
        const k = 1 + Math.sin(a * 3 + phase) * wob + (this.rand() - 0.5) * wob * 0.7;
        pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
      }
      this.path(pts, Object.assign({ stroke: true, lw: 2.5 }, o));
    }
    circle(cx, cy, r, o) {
      o = o || {};
      this.blob(cx, cy, r, r, Object.assign({ wob: 0.02, n: o.n || 18 }, o));
    }
    arch(x, y, w, h, o) {
      o = o || {};
      const pts = [
        [x, y + h],
        [x, y + w / 2],
        [x + w / 2, y],
        [x + w, y + w / 2],
        [x + w, y + h]
      ];
      this.path(pts, Object.assign({ stroke: true, lw: 2.4 }, o));
    }
    text(str, x, y, o) {
      o = o || {};
      const c = this.ctx;
      c.save();
      c.fillStyle = o.color || INK;
      c.font = `${o.weight || 700} ${o.size || 24}px ${o.font || '"Arial", "Helvetica Neue", "Microsoft YaHei", sans-serif'}`;
      c.textAlign = o.align || "left";
      c.textBaseline = o.baseline || "alphabetic";
      c.globalAlpha = o.alpha == null ? 1 : o.alpha;
      if (c.letterSpacing !== undefined) c.letterSpacing = `${o.tracking || 0}px`;
      c.fillText(str, x, y);
      c.restore();
    }
    measure(str, size, weight, font, tracking) {
      const c = this.ctx;
      c.save();
      c.font = `${weight || 700} ${size}px ${font || '"Arial", "Helvetica Neue", sans-serif'}`;
      if (c.letterSpacing !== undefined) c.letterSpacing = `${tracking || 0}px`;
      const m = c.measureText(str).width;
      c.restore();
      return m;
    }
    tape(x, y, w, h, color, alpha) {
      const c = this.ctx;
      c.save();
      c.globalAlpha = alpha == null ? 0.5 : alpha;
      c.fillStyle = color;
      c.translate(x + w / 2, y + h / 2);
      c.rotate((this.rand() - 0.5) * 0.06);
      c.fillRect(-w / 2, -h / 2, w, h);
      c.restore();
    }
  }

  window.CoverInk = { Ink, mulberry32, hash, W, H, PAPER, INK };
})();
