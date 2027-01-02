import fs from "node:fs";
import path from "node:path";
import { CRYPTO_FIAT, ROOT, SITE } from "./config.mjs";
import { lc } from "./format.mjs";
import { currencyPage } from "./pages/currency.mjs";
import { homePage } from "./pages/home.mjs";
import { pairPage } from "./pages/pair.mjs";
import { currenciesIndex, getPage, notFound, travelIndex } from "./pages/static.mjs";
import { createRates, trendAgainstUsd } from "./rates.mjs";
import { borderSvg, rosetteSvg } from "./svg.mjs";
import { tintFor } from "./tints.mjs";

const RELATED_LIMIT = 12;

function listPairs(fiat, crypto) {
  const pairs = [];
  for (const base of fiat) for (const target of fiat) if (base !== target) pairs.push([base, target]);
  for (const coin of crypto) {
    for (const code of CRYPTO_FIAT) if (fiat.includes(code)) pairs.push([coin, code], [code, coin]);
  }
  return pairs;
}

function sitemap(paths, day) {
  const urls = paths.map((p) => `<url><loc>${SITE}${p}</loc><lastmod>${day}</lastmod></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
}

/** Generate the whole site into `out`. `limit` keeps only the first N fiat currencies. */
export function buildSite(data, { out, limit = 0 }) {
  const rates = createRates(data);
  const { crypto, pairRate, seriesFor, updatedIso } = rates;
  const fiat = limit ? rates.fiat.slice(0, limit) : rates.fiat;
  const write = (file, content) => {
    const target = path.join(out, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
  };

  fs.rmSync(out, { recursive: true, force: true });
  fs.cpSync(path.join(ROOT, "assets"), path.join(out, "assets"), { recursive: true });
  fs.copyFileSync(path.join(ROOT, "src", "site.css"), path.join(out, "assets", "site.css"));
  write("assets/rosette.svg", rosetteSvg());
  write("assets/border.svg", borderSvg());

  const paths = [];
  const addPage = (route, html) => {
    write(`${route}index.html`, html);
    paths.push(route);
  };

  for (const [base, target] of listPairs(fiat, crypto)) {
    const rate = pairRate(base, target);
    if (!Number.isFinite(rate) || rate <= 0) continue;
    // Crypto pages exist only against the main fiat currencies.
    const candidates = crypto.includes(base) ? fiat.filter((code) => CRYPTO_FIAT.includes(code)) : fiat;
    const related = candidates
      .filter((code) => code !== base && code !== target)
      .slice(0, RELATED_LIMIT)
      .map((code) => ({ code, rate: pairRate(base, code) }));
    addPage(`/convert/${lc(base)}-${lc(target)}/`, pairPage({
      rate, inverse: 1 / rate, series: seriesFor(base, target), updatedIso, tint: tintFor(base), tint2: tintFor(target), related,
    }, base, target));
  }

  for (const code of fiat) {
    const rows = fiat.filter((other) => other !== code)
      .map((other) => ({ code: other, rate: pairRate(code, other), inverse: pairRate(other, code) }));
    const seriesUsd = code === "USD" ? null : seriesFor("USD", code);
    addPage(`/currency/${lc(code)}/`, currencyPage({
      rows, usd: pairRate(code, "USD"), seriesUsd, pct30: trendAgainstUsd(seriesUsd), updatedIso, tint: tintFor(code),
    }, code));
  }

  addPage("/", homePage({ updatedIso, pairRate, fiat }));
  addPage("/currencies/", currenciesIndex({ fiat, crypto }));
  addPage("/travel/", travelIndex({ fiat }));
  addPage("/get/", getPage());
  write("404.html", notFound());
  write("sitemap.xml", sitemap(paths, updatedIso.slice(0, 10)));
  write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);

  return { pages: paths.length, fiat: fiat.length, crypto: crypto.length, updatedIso };
}
