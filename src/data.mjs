import fs from "node:fs";
import path from "node:path";
import { CACHE_FILE, FIAT, HISTORY, RATES_URL } from "./config.mjs";

const CONCURRENCY = 6;
const TIMEOUT_MS = 25_000;
const MIN_POINTS = 10;

async function fetchJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
}

async function fetchHistory(codes) {
  const history = {};
  const queue = [...codes];
  const worker = async () => {
    while (queue.length) {
      const code = queue.shift();
      try {
        const points = await fetchJson(`${HISTORY}?base=USD&baseType=fiat&target=${code}&targetType=fiat&interval=3m`);
        if (Array.isArray(points) && points.length > MIN_POINTS) {
          history[code] = points.map((point) => [point.time, point.conversion]);
        }
      } catch (error) {
        // A missing history only hides one chart: keep building.
        console.error("history", code, error.message);
      }
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  return history;
}

/** Load the live feed, or the last saved copy when `offline` is set. */
export async function loadData({ offline = false } = {}) {
  if (offline) return JSON.parse(fs.readFileSync(CACHE_FILE, "utf8"));

  const feed = await fetchJson(RATES_URL);
  const codes = FIAT.filter((code) => code !== "USD" && typeof feed.rates[code] === "number");
  const data = { feed, history: await fetchHistory(codes), fetchedAt: new Date().toISOString() };
  fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
  fs.writeFileSync(CACHE_FILE, JSON.stringify(data));
  return data;
}
