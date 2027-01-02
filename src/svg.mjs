import { fmt } from "./format.mjs";

export function rosetteSvg() {
  // Three overlaid epitrochoids: the guilloché rosette in the corners of the note.
  const paths = [];
  const cfg = [[60, 12, 22], [52, 8, 14], [40, 16, 30]];
  for (const [R, r, d] of cfg) {
    let dstr = "";
    const steps = 1400;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2 * (r / gcd(R, r));
      const x = (R + r) * Math.cos(t) - d * Math.cos(((R + r) / r) * t);
      const y = (R + r) * Math.sin(t) - d * Math.sin(((R + r) / r) * t);
      dstr += (i ? "L" : "M") + (100 + x * 0.9).toFixed(1) + " " + (100 + y * 0.9).toFixed(1);
    }
    paths.push(`<path d="${dstr}" fill="none" stroke="#000" stroke-width="0.7"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${paths.join("")}</svg>`;
}
export function borderSvg() {
  // Interlaced wave for the note border; tiles horizontally.
  let a = "", b = "";
  for (let x = 0; x <= 120; x += 2) {
    const y1 = 6 + 4 * Math.sin((x / 120) * Math.PI * 4), y2 = 6 - 4 * Math.sin((x / 120) * Math.PI * 4);
    a += (x ? "L" : "M") + x + " " + y1.toFixed(2); b += (x ? "L" : "M") + x + " " + y2.toFixed(2);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 12"><path d="${a}" fill="none" stroke="#000" stroke-width="0.6"/><path d="${b}" fill="none" stroke="#000" stroke-width="0.6"/></svg>`;
}
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
export function chartSvg(series) {
  if (!series || series.length < 5) return "";
  const W = 640, H = 190, px = 8, pt = 10, pb = 10;
  const vals = series.map((p) => p[1]);
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = max - min || max * 0.02 || 1;
  const x = (i) => px + (i / (series.length - 1)) * (W - px * 2);
  const y = (v) => pt + (1 - (v - min) / span) * (H - pt - pb);
  const d = series.map((p, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(p[1]).toFixed(1)).join("");
  const last = series[series.length - 1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="90-day chart, low ${fmt(min)} high ${fmt(max)}">
  <line x1="${px}" y1="${(H - pb).toFixed(1)}" x2="${W - px}" y2="${(H - pb).toFixed(1)}" class="axis"/>
  <path d="${d}" class="line"/>
  <circle cx="${x(series.length - 1).toFixed(1)}" cy="${y(last[1]).toFixed(1)}" r="4.5" class="dot"/>
</svg>`;
}
