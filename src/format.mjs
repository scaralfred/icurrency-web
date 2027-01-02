import { createRequire } from "node:module";
import { SYMBOL } from "./config.mjs";

const require = createRequire(import.meta.url);
const NAMES = require("./currencyNames.cjs").en;

export const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
export const lc = (s) => s.toLowerCase();
export const nameOf = (c) => NAMES[c] || c;
export const sym = (c) => SYMBOL[c] || c;
export function fmt(n, opts = {}) {
  if (!isFinite(n)) return "—";
  const abs = Math.abs(n);
  const d = opts.d ?? (abs >= 1 ? 2 : abs >= 0.01 ? 4 : abs >= 0.0001 ? 6 : 8);
  return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}

export const fmtInt = (n) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });
export function dateLong(iso) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function dateShort(ymd) {
  const [y, m, d] = ymd.split("-");
  return new Date(Date.UTC(+y, +m - 1, +d)).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

const AMOUNTS = [1, 5, 10, 20, 50, 100, 200, 500, 1000, 5000];
export const amounts = () => AMOUNTS;

/** Round amounts for the reverse table, scaled so the results stay readable. */
export function reverseAmounts(rate) {
  const scale = 10 ** Math.max(0, Math.round(Math.log10(rate)));
  return AMOUNTS.map((amount) => amount * scale);
}
