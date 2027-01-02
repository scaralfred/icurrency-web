import { CRYPTO, FIAT } from "../src/config.mjs";

const DAYS = 90;
const dayOf = (index) => new Date(Date.UTC(2026, 8, 1 + index)).toISOString().slice(0, 10);

/** Deterministic data in the same shape as data/cache.json. Not real rates. */
export function makeData() {
  const rates = Object.fromEntries(FIAT.map((code, i) => [code, code === "USD" ? 1 : 1 + i / 7]));
  const history = Object.fromEntries(FIAT.filter((code) => code !== "USD").map((code) => [
    code,
    Array.from({ length: DAYS }, (_, i) => [dayOf(i), rates[code] * (1 + Math.sin(i) / 50)]),
  ]));
  const cryptoTop100 = CRYPTO.map((name, i) => ({ name, price: 10 + i }));
  return { feed: { rates, ratesLastUpdate: 1_798_500_000, cryptoTop100 }, history };
}
