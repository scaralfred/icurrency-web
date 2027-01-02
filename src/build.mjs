// Usage: node src/build.mjs [--offline] [--limit=N]
import { parseArgs } from "node:util";
import { OUT } from "./config.mjs";
import { loadData } from "./data.mjs";
import { buildSite } from "./site.mjs";

const { values } = parseArgs({
  options: { offline: { type: "boolean", default: false }, limit: { type: "string", default: "0" } },
});

const data = await loadData({ offline: values.offline });
const result = buildSite(data, { out: OUT, limit: Number(values.limit) });
console.log(`${result.pages} pages · ${result.fiat} currencies · ${result.crypto} crypto · updated ${result.updatedIso}`);
