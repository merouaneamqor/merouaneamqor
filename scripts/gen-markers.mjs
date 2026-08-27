/**
 * Generate handmade-looking marker SVGs (highlighter, underline, circle).
 * Deterministic jitter — no Math.random — so the files stay stable.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "../public/markers");
mkdirSync(outDir, { recursive: true });

/** Smooth, repeatable wobble. */
function wobble(i, seed, amp, freq = 1) {
  return (
    Math.sin(i * 0.91 * freq + seed) * amp +
    Math.sin(i * 1.63 * freq + seed * 1.7) * amp * 0.35 +
    Math.cos(i * 2.47 * freq + seed * 0.6) * amp * 0.12
  );
}

function catmullToBezier(points, closed = false) {
  if (points.length < 2) return "";
  const pts = closed
    ? [points[points.length - 1], ...points, points[0], points[1]]
    : [points[0], ...points, points[points.length - 1]];
  let d = `M ${pts[1][0].toFixed(2)} ${pts[1][1].toFixed(2)}`;
  for (let i = 1; i < pts.length - 2; i++) {
    const [p0, p1, p2, p3] = [pts[i - 1], pts[i], pts[i + 1], pts[i + 2]];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  }
  if (closed) d += " Z";
  return d;
}

function ribbon(width, height, { samples, yMid, thickness, tilt, seed, chisel }) {
  const top = [];
  const bot = [];
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = 4 + t * (width - 8);
    const y = yMid + tilt * (t - 0.5) + wobble(t * 10, seed, 2.4, 1.5);
    const thick =
      thickness * (0.82 + 0.18 * Math.sin(t * Math.PI)) +
      wobble(t * 12, seed + 2, thickness * 0.16, 1.5);
    const nx = -tilt / width;
    const ny = 1;
    const len = Math.hypot(nx, ny) || 1;
    // Chisel ends: slant the caps like a highlighter nib
    const cap = t < 0.08 ? (t / 0.08) : t > 0.92 ? (1 - t) / 0.08 : 1;
    const c = 0.55 + 0.45 * cap;
    const hx = chisel * (t < 0.5 ? 1 : -1) * (1 - cap);
    top.push([x + hx, y - (thick / 2) * c * (ny / len)]);
    bot.push([x - hx * 0.3, y + (thick / 2) * c * (ny / len)]);
  }
  const outline = [...top, ...bot.reverse()];
  return catmullToBezier(outline, true);
}

function highlightSvg() {
  const w = 900;
  const h = 70;
  const main = ribbon(w, h, {
    samples: 36,
    yMid: 36,
    thickness: 38,
    tilt: 7,
    seed: 1.2,
    chisel: 7,
  });
  const pass = ribbon(w, h, {
    samples: 28,
    yMid: 33,
    thickness: 22,
    tilt: 4,
    seed: 3.8,
    chisel: 5,
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
  <path fill="#E8B84A" d="${main}"/>
  <path fill="#F2D07A" fill-opacity="0.45" d="${pass}"/>
</svg>
`;
}

function underlineSvg() {
  const w = 500;
  const h = 28;
  const main = ribbon(w, h, {
    samples: 24,
    yMid: 14,
    thickness: 14,
    tilt: -3.5,
    seed: 5.1,
    chisel: 3.5,
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
  <path fill="#8EC5E8" d="${main}"/>
</svg>
`;
}

function ovalRibbon(cx, cy, rx, ry, thickness, { steps, seed, overlap, amp }) {
  const left = [];
  const right = [];
  const total = steps + overlap;
  for (let i = 0; i <= total; i++) {
    const t = (i / steps) * Math.PI * 2 - Math.PI * 0.85;
    const jx = wobble(i, seed, amp, 0.75);
    const jy = wobble(i, seed + 1.4, amp * 0.7, 0.75);
    const x = cx + (rx + jx) * Math.cos(t);
    const y = cy + (ry + jy) * Math.sin(t);
    const tx = -(rx + jx) * Math.sin(t);
    const ty = (ry + jy) * Math.cos(t);
    const len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len;
    const ny = tx / len;
    const thick =
      thickness * (0.72 + 0.38 * (0.5 + 0.5 * Math.sin(i * 0.73 + seed))) +
      wobble(i, seed + 3, thickness * 0.18, 0.8);
    left.push([x + nx * thick * 0.5, y + ny * thick * 0.5]);
    right.push([x - nx * thick * 0.5, y - ny * thick * 0.5]);
  }
  return catmullToBezier([...left, ...right.reverse()], true);
}

function circleSvg(fill) {
  const w = 220;
  const h = 118;
  const cx = 110;
  const cy = 60;
  const main = ovalRibbon(cx, cy, 90, 42, 6.4, {
    steps: 36,
    seed: 2.2,
    overlap: 9,
    amp: 3.4,
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
  <path fill="${fill}" fill-opacity="0.9" d="${main}"/>
</svg>
`;
}

writeFileSync(join(outDir, "highlight.svg"), highlightSvg());
writeFileSync(join(outDir, "underline.svg"), underlineSvg());
writeFileSync(join(outDir, "circle.svg"), circleSvg("#3DB8A0"));
writeFileSync(join(outDir, "circle-dark.svg"), circleSvg("#5AD4BC"));
console.log("wrote", outDir);
