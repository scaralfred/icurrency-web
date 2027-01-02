import { CRYPTO, FIAT } from "./config.mjs";

const MIN_POINTS = 10;
const TREND_DAYS = 30;

/** Wrap the raw feed and history in the lookups the pages need. */
export function createRates({ feed, history }) {
  const fiat = FIAT.filter((code) => typeof feed.rates[code] === "number");
  const coins = new Map((feed.cryptoTop100 || []).map((coin) => [coin.name, coin]));
  const crypto = CRYPTO.filter((code) => coins.has(code));

  /** Units of `code` that one US dollar buys. */
  const perUsd = (code) => {
    if (code === "USD") return 1;
    return coins.has(code) ? 1 / coins.get(code).price : feed.rates[code];
  };
  const pairRate = (base, target) => perUsd(target) / perUsd(base);

  /** Daily [date, rate] points for a fiat pair, or null when history is missing. */
  const seriesFor = (base, target) => {
    if (coins.has(base) || coins.has(target)) return null;
    const baseDays = base === "USD" ? null : history[base];
    const targetDays = target === "USD" ? null : history[target];
    if ((base !== "USD" && !baseDays) || (target !== "USD" && !targetDays)) return null;

    // Join on the date: the two histories can have different gaps.
    const baseByDate = baseDays && new Map(baseDays);
    const targetByDate = targetDays && new Map(targetDays);
    const points = [];
    for (const [date] of baseDays || targetDays || []) {
      const b = baseByDate ? baseByDate.get(date) : 1;
      const t = targetByDate ? targetByDate.get(date) : 1;
      if (b > 0 && t > 0) points.push([date, t / b]);
    }
    return points.length > MIN_POINTS ? points : null;
  };

  const timestamp = feed.ratesLastUpdate > 1e12 ? feed.ratesLastUpdate : feed.ratesLastUpdate * 1000;
  return { fiat, crypto, pairRate, seriesFor, updatedIso: new Date(timestamp).toISOString() };
}

/** Percentage change of 1 unit of `code` against the dollar, given a USD→code series. */
export function trendAgainstUsd(series) {
  if (!series || series.length <= TREND_DAYS) return null;
  const before = series[series.length - 1 - TREND_DAYS][1];
  const now = series[series.length - 1][1];
  return (before / now - 1) * 100;
}
