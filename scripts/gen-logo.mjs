/**
 * Handmade AMQOR mark: ink A, yellow highlighter bar, teal circle.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function wobble(i, seed, amp, freq = 1) {
  return (
    Math.sin(i * 0.91 * freq + seed) * amp +
    Math.sin(i * 1.63 * freq + seed * 1.7) * amp * 0.35 +
    Math.cos(i * 2.47 * freq + seed * 0.6) * amp * 0.12
  );
}

function catmullToBezier(points, closed = false) {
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

function strokeRibbon(x1, y1, x2, y2, thickness, { samples = 14, seed = 1, amp = 0.8 } = {}) {
  const left = [];
  const right = [];
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    // slight taper at the ends, like a marker
    const cap = t < 0.12 ? t / 0.12 : t > 0.88 ? (1 - t) / 0.12 : 1;
    const thick =
      thickness * (0.72 + 0.28 * cap) + wobble(i, seed, thickness * 0.08, 1.2);
    const j = wobble(i, seed + 1, amp, 0.9);
    const x = x1 + dx * t + nx * j;
    const y = y1 + dy * t + ny * j;
    left.push([x + nx * thick * 0.5, y + ny * thick * 0.5]);
    right.push([x - nx * thick * 0.5, y - ny * thick * 0.5]);
  }
  return catmullToBezier([...left, ...right.reverse()], true);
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
    const ln = Math.hypot(tx, ty) || 1;
    const nx = -ty / ln;
    const ny = tx / ln;
    const thick =
      thickness * (0.78 + 0.28 * (0.5 + 0.5 * Math.sin(i * 0.7 + seed))) +
      wobble(i, seed + 3, thickness * 0.14, 0.8);
    left.push([x + nx * thick * 0.5, y + ny * thick * 0.5]);
    right.push([x - nx * thick * 0.5, y - ny * thick * 0.5]);
  }
  return catmullToBezier([...left, ...right.reverse()], true);
}

const size = 80;
const ink = "#2C2C2C";
const inkDark = "#FAF8FC";
const yellow = "#E8B84A";
const teal = "#3DB8A0";
const tealDark = "#5AD4BC";

const leftLeg = strokeRibbon(28.5, 58, 38.2, 18.5, 7.4, { seed: 1.1, amp: 0.55 });
const rightLeg = strokeRibbon(41.6, 18.2, 52.2, 58.2, 7.4, { seed: 2.4, amp: 0.55 });
const bar = strokeRibbon(23.5, 39.2, 56.8, 37.4, 6.8, { seed: 3.2, amp: 0.7, samples: 16 });
const circle = ovalRibbon(40, 40, 30.5, 31.5, 3.15, {
  steps: 36,
  seed: 2.2,
  overlap: 8,
  amp: 1.85,
});

function markSvg(circleFill, inkFill) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" fill="none" aria-hidden="true">
  <path fill="${circleFill}" d="${circle}"/>
  <path fill="${inkFill}" d="${leftLeg}"/>
  <path fill="${inkFill}" d="${rightLeg}"/>
  <path fill="${yellow}" d="${bar}"/>
</svg>
`;
}

const outDir = join(dirname(fileURLToPath(import.meta.url)), "../public");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "logo-amqor.svg"), markSvg(teal, ink));
writeFileSync(join(outDir, "logo-amqor-dark.svg"), markSvg(tealDark, inkDark));

const appDir = join(dirname(fileURLToPath(import.meta.url)), "../src/app");
writeFileSync(join(appDir, "icon.svg"), markSvg(teal, ink));

const ring = ovalRibbon(40, 40, 35.2, 35.6, 3.35, {
  steps: 36,
  seed: 1.8,
  overlap: 8,
  amp: 1.6,
});
const ringSvg = (fill) => `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="none">
  <path fill="${fill}" d="${ring}"/>
</svg>
`;
mkdirSync(join(outDir, "markers"), { recursive: true });
writeFileSync(join(outDir, "markers/ring.svg"), ringSvg(teal));
writeFileSync(join(outDir, "markers/ring-dark.svg"), ringSvg(tealDark));

console.log("wrote logo-amqor.svg, logo-amqor-dark.svg, src/app/icon.svg, markers/ring.svg");
