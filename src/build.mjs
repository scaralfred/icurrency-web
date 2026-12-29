// Generatore statico del sito iCurrency (icurrency.app).
// Uso: node src/build.mjs            → scrive public/
//      OFFLINE=1 node src/build.mjs  → usa data/cache.json senza rete
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { tintFor } from "./tints.mjs";
import { DESTINATIONS } from "./travel.mjs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const NAMES = require("./currencyNames.js").en;

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "public");
const SITE = "https://icurrency.app";
const RATES_URL = "https://d117go9j4500bn.cloudfront.net/icurrency/rates.json";
const HISTORY = "https://0aot5x5r1j.execute-api.us-east-1.amazonaws.com/prod/icurrency/history";
const PLAY = (c) => `https://play.google.com/store/apps/details?id=com.currencyapp&referrer=utm_source%3Dicurrency.app%26utm_medium%3Dweb%26utm_campaign%3D${c}`;
const APPSTORE = (c) => `https://apps.apple.com/app/id1440368328?pt=icurrency&ct=${c}&mt=8`;

// Valute fiat in ordine di rilevanza (traffico + viaggio). Solo quelle presenti nel feed.
const FIAT = ["USD","EUR","GBP","JPY","THB","AUD","CAD","CHF","CNY","INR","KRW","MYR","SGD","HKD","IDR","VND","PHP","MXN","BRL","TRY","AED","SAR","ZAR","NZD","SEK","NOK","DKK","PLN","CZK","HUF","RON","ILS","EGP","MAD","TWD","ARS","CLP","COP","PEN","PKR","BDT","LKR","NPR","KHR","LAK","GEL","KZT","UZS","QAR","KWD","BHD","OMR","JOD","NGN","KES","GHS","TZS","ISK","RSD","BGN","UAH","RUB","MUR","MVR","FJD","DOP","CRC","GTQ","JMD","UYU","BOB","PYG","TND","XOF","XAF","ETB","BAM","MKD","ALL"];
const CRYPTO = ["BTC","ETH","USDT","BNB","SOL","XRP","USDC","ADA","DOGE","TRX"];
const CRYPTO_FIAT = ["USD","EUR","GBP","JPY","INR","AUD","CAD","BRL","TRY","NGN","PHP","THB"];
const SYMBOL = { USD:"$",EUR:"€",GBP:"£",JPY:"¥",THB:"฿",AUD:"A$",CAD:"C$",CHF:"CHF",CNY:"¥",INR:"₹",KRW:"₩",MYR:"RM",SGD:"S$",HKD:"HK$",IDR:"Rp",VND:"₫",PHP:"₱",MXN:"MX$",BRL:"R$",TRY:"₺",AED:"د.إ",SAR:"﷼",ZAR:"R",NZD:"NZ$",SEK:"kr",NOK:"kr",DKK:"kr",PLN:"zł",CZK:"Kč",HUF:"Ft",RON:"lei",ILS:"₪",EGP:"E£",TWD:"NT$",ARS:"AR$",CLP:"CL$",COP:"CO$",PEN:"S/",PKR:"Rs",BDT:"৳",LKR:"Rs",NPR:"Rs",KHR:"៛",LAK:"₭",GEL:"₾",KZT:"₸",NGN:"₦",KES:"KSh",GHS:"₵",UAH:"₴",RUB:"₽",ISK:"kr",BTC:"₿",ETH:"Ξ" };

const argv = process.argv.slice(2);
const LIMIT = Number((argv.find((a) => a.startsWith("--limit=")) || "").split("=")[1] || 0);
const OFFLINE = !!process.env.OFFLINE;

// ───────────────────────── dati ─────────────────────────
async function fetchJson(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(25000) });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r.json();
}
async function loadData() {
  const cacheFile = path.join(ROOT, "data", "cache.json");
  if (OFFLINE && fs.existsSync(cacheFile)) return JSON.parse(fs.readFileSync(cacheFile, "utf8"));
  const feed = await fetchJson(RATES_URL);
  const fiat = FIAT.filter((c) => typeof feed.rates[c] === "number");
  const history = {};
  const queue = [...fiat.filter((c) => c !== "USD")];
  const workers = Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const c = queue.shift();
      try {
        const h = await fetchJson(`${HISTORY}?base=USD&baseType=fiat&target=${c}&targetType=fiat&interval=3m`);
        if (Array.isArray(h) && h.length > 10) history[c] = h.map((p) => [p.time, p.conversion]);
      } catch (e) { console.error("history", c, e.message); }
    }
  });
  await Promise.all(workers);
  const data = { feed, fiat, history, fetchedAt: new Date().toISOString() };
  fs.mkdirSync(path.dirname(cacheFile), { recursive: true });
  fs.writeFileSync(cacheFile, JSON.stringify(data));
  return data;
}

// ───────────────────────── util ─────────────────────────
const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const lc = (s) => s.toLowerCase();
const nameOf = (c) => NAMES[c] || c;
const sym = (c) => SYMBOL[c] || c;
function fmt(n, opts = {}) {
  if (!isFinite(n)) return "—";
  const abs = Math.abs(n);
  const d = opts.d ?? (abs >= 1000 ? 2 : abs >= 1 ? 2 : abs >= 0.01 ? 4 : abs >= 0.0001 ? 6 : 8);
  return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}
const fmtInt = (n) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });
function dateLong(iso) { return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); }
function dateShort(ymd) { const [y, m, d] = ymd.split("-"); return new Date(Date.UTC(+y, +m - 1, +d)).toLocaleDateString("en-GB", { day: "numeric", month: "short" }); }
function ensure(dir) { fs.mkdirSync(dir, { recursive: true }); }
function write(rel, html) { const f = path.join(OUT, rel); ensure(path.dirname(f)); fs.writeFileSync(f, html); }
function amountsFor(rate) {
  // importi "tondi" nella valuta di partenza, scalati per far uscire cifre leggibili nella valuta di arrivo
  const base = [1, 5, 10, 20, 50, 100, 200, 500, 1000, 5000];
  return base;
}
function amountsReverse(rate) {
  const k = Math.max(0, Math.round(Math.log10(rate)));
  const m = 10 ** k;
  return [1, 5, 10, 20, 50, 100, 200, 500, 1000, 5000].map((a) => a * m);
}

// ───────────────────────── SVG: guilloché e grafico ─────────────────────────
function rosetteSvg() {
  // tre curve epitrocoidali sovrapposte, tratto sottilissimo: la "rosetta" degli angoli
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
function borderSvg() {
  // motivo a onda intrecciata per la cornice: si ripete in orizzontale
  let a = "", b = "";
  for (let x = 0; x <= 120; x += 2) {
    const y1 = 6 + 4 * Math.sin((x / 120) * Math.PI * 4), y2 = 6 - 4 * Math.sin((x / 120) * Math.PI * 4);
    a += (x ? "L" : "M") + x + " " + y1.toFixed(2); b += (x ? "L" : "M") + x + " " + y2.toFixed(2);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 12"><path d="${a}" fill="none" stroke="#000" stroke-width="0.6"/><path d="${b}" fill="none" stroke="#000" stroke-width="0.6"/></svg>`;
}
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
function chartSvg(series, tint) {
  if (!series || series.length < 5) return "";
  const W = 640, H = 190, px = 8, pt = 10, pb = 10;
  const vals = series.map((p) => p[1]);
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = max - min || max * 0.02 || 1;
  const x = (i) => px + (i / (series.length - 1)) * (W - px * 2);
  const y = (v) => pt + (1 - (v - min) / span) * (H - pt - pb);
  const d = series.map((p, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(p[1]).toFixed(1)).join("");
  const last = series[series.length - 1], first = series[0];
  const iMin = vals.indexOf(min), iMax = vals.indexOf(max);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="90-day chart, low ${fmt(min)} high ${fmt(max)}">
  <line x1="${px}" y1="${(H - pb).toFixed(1)}" x2="${W - px}" y2="${(H - pb).toFixed(1)}" class="axis"/>
  <path d="${d}" class="line"/>
  <circle cx="${x(series.length - 1).toFixed(1)}" cy="${y(last[1]).toFixed(1)}" r="4.5" class="dot"/>
</svg>`;
}

// ───────────────────────── pezzi di pagina ─────────────────────────
function head({ title, desc, canonical, jsonld = [] }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="iCurrency">
<meta name="theme-color" content="#1d2731">
<link rel="icon" href="/assets/icon-256.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/icon-256.png">
<link rel="preload" href="/assets/fonts/Gabarito-ExtraBold.ttf" as="font" type="font/ttf" crossorigin>
<link rel="preload" href="/assets/fonts/Figtree-Regular.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join("\n")}
</head>`;
}
function bar() {
  return `<header class="bar"><a class="wordmark" href="/"><img src="/assets/icon-64.png" width="28" height="28" alt=""><span>iCurrency</span></a><nav><a href="/">Rates</a><a href="/currencies/">Currencies</a><a href="/travel/">Travel money</a><a class="get" id="getapp" href="/get/">Get the app</a></nav></header><script>(function(){var u=navigator.userAgent,a=document.getElementById("getapp");if(/android/i.test(u))a.href="${PLAY("nav")}";else if(/iPhone|iPad|iPod/.test(u))a.href="${APPSTORE("nav")}"})()</script>`;
}
function footer() {
  return `<footer class="foot"><p>Mid-market reference rates from the same feed as the iCurrency app, refreshed through the day. For information only: booths, banks and cards apply their own spread.</p><p>© Katana Tech · <a href="https://katanatechteam.com/privacy_policies/mobile_apps/icurrency-android">Privacy</a> · <a href="https://katanatechteam.com/">Katana Tech</a></p></footer>`;
}
function appPanel(campaign, line) {
  return `<aside class="appbox">
  <img class="appicon" src="/assets/icon-256.png" width="72" height="72" alt="iCurrency app icon">
  <div><h2>${esc(line)}</h2><p>iCurrency keeps these rates offline, photographs the exchange booth board and grades every line against the live rate. Free, 35 languages, 500,000+ downloads on Android.</p>
  <div class="badges"><a href="${PLAY(campaign)}" rel="noopener"><img src="/assets/badges/google-play.png?v=2" alt="Get it on Google Play" width="148" height="44"></a><a href="${APPSTORE(campaign)}" rel="noopener"><img src="/assets/badges/app-store.svg" alt="Download on the App Store" width="132" height="44"></a></div></div>
</aside>`;
}
function portrait(code) { return `<span class="portrait"><img src="/assets/flags/${code}.png" width="56" height="56" alt=""></span>`; }
function numSpan(v) { const s = fmt(v); const cls = s.length > 9 ? "num xlong" : s.length > 6 ? "num long" : "num"; return `<span class="${cls}">${s}</span>`; }
const ARROW = `<svg class="arrow" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 12h16M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const MICRO = `<p class="micro" aria-hidden="true">Mid-market reference rate · for information only · booths, banks and cards apply their own spread · iCurrency by Katana Tech · icurrency.app</p>`;
const wm = () => "";
function changeMark(pct, words) {
  if (pct == null || !isFinite(pct)) return "";
  const up = pct >= 0; const cls = up ? "up" : "down";
  return `<span class="mark ${cls}"><svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="${up ? "M5 1 9 9H1z" : "M5 9 1 1h8z"}" /></svg>${up ? "up" : "down"} ${fmt(Math.abs(pct), { d: 2 })}% ${words}</span>`;
}

// ───────────────────────── pagina coppia ─────────────────────────
function pairPage(ctx, base, target) {
  const { rate, inverse, series, updatedIso, kindBase, kindTarget } = ctx;
  const bName = nameOf(base), tName = nameOf(target);
  const slug = `${lc(base)}-${lc(target)}`;
  const url = `${SITE}/convert/${slug}/`;
  const upd = dateLong(updatedIso);
  const title = `${bName} to ${tName} today: 1 ${base} = ${fmt(rate)} ${target} (${upd})`;
  const desc = `1 ${bName} = ${fmt(rate)} ${tName} (mid-market, ${upd}). Live ${base} to ${target} converter, conversion table, 90-day chart and cash tips for travellers.`;
  const dest = DESTINATIONS[target] || null;
  const destBase = DESTINATIONS[base] || null;
  const country = dest ? dest.country : `countries that use the ${tName}`;
  let pct30 = null;
  if (series && series.length > 30) { const a = series[series.length - 31][1], b = series[series.length - 1][1]; pct30 = ((b - a) / a) * 100; }
  const amts = amountsFor(rate), ramts = amountsReverse(rate);
  const rows = amts.map((a) => `<tr><td>${fmtInt(a)} ${base}</td><td>${fmt(a * rate)} ${target}</td></tr>`).join("");
  const rowsR = ramts.map((a) => `<tr><td>${fmtInt(a)} ${target}</td><td>${fmt(a * inverse)} ${base}</td></tr>`).join("");
  const related = ctx.related.map((r) => `<a href="/convert/${lc(base)}-${lc(r.code)}/"><img src="/assets/flags/${r.code}.png" width="26" height="26" alt=""><b>${base} → ${r.code}</b><span>${esc(nameOf(r.code))}</span><i>${fmt(r.rate)}</i></a>`).join("");
  const tips = (dest ? dest.tips : [
    `Pay in ${tName.toLowerCase()} when a card terminal offers to charge you in ${bName.toLowerCase()}: the conversion offered at the terminal is a markup of several percent.`,
    `Exchange booths in city centres are usually cheaper than airport counters and hotel desks; compare two before changing a large amount.`,
    `Bring clean, undamaged notes if you exchange cash: torn or marked notes are refused or discounted.`,
  ]).map((t) => `<li>${esc(t)}</li>`).join("");
  const faq = [
    { q: `How much is 1 ${bName} in ${tName} today?`, a: `1 ${base} = ${fmt(rate)} ${target} at the mid-market rate on ${upd}. The rate on this page refreshes through the day.` },
    { q: `How much is 100 ${base} in ${target}?`, a: `100 ${base} = ${fmt(100 * rate)} ${target} at the current mid-market rate.` },
    { q: `Where should I exchange ${bName.toLowerCase()} in ${country}?`, a: dest ? dest.tips[0] : `Exchange booths in city centres usually beat airport counters and hotels; pay in ${tName.toLowerCase()} by card where possible.` },
  ];
  const jsonld = [
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "iCurrency", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: bName, item: `${SITE}/currency/${lc(base)}/` }, { "@type": "ListItem", position: 3, name: `${base} to ${target}` }] },
  ];
  const chart = chartSvg(series, ctx.tint);
  const lo = series ? Math.min(...series.map((p) => p[1])) : null, hi = series ? Math.max(...series.map((p) => p[1])) : null;
  return `${head({ title, desc, canonical: url, jsonld })}
<body class="pair" style="--tint:${ctx.tint};--tint2:${ctx.tint2};${wm(base)}">
${bar()}
<main class="sheet">
<article class="note recto">
  <div class="masthead"><div class="who">${portrait(base)}<span class="cap">${esc(bName)}</span></div><h1>${esc(bName)} to ${esc(tName)}</h1><div class="who right"><span class="cap">${esc(tName)}</span>${portrait(target)}</div></div>
  <div class="denom">
    <div class="unit">1 ${base}<span class="eq">=</span></div>
    <div class="big">${numSpan(rate)}<span class="code">${target}</span></div>
    <div class="inv">1 ${target} = ${fmt(inverse)} ${base} ${changeMark(pct30, "over 30 days")}</div>
  </div>
  <form class="panel" onsubmit="return false">
    <label><span class="cap">${esc(bName)} · ${base}</span><input id="amt" type="text" inputmode="decimal" value="100" autocomplete="off" aria-label="Amount in ${base}"></label>
    ${ARROW}
    <label><span class="cap">${esc(tName)} · ${target}</span><output id="res" for="amt">${fmt(100 * rate)}</output></label>
  </form>
  <p class="serial"><span>No. ${base}-${target}</span><span>Printed ${esc(new Date(updatedIso).toUTCString().replace(/:\d\d GMT$/, " UTC"))}</span></p>
  ${chart ? `<section class="hist"><h2>Last 90 days</h2>${chart}<div class="dates"><span>${dateShort(series[0][0])}</span><span>${dateShort(series[series.length - 1][0])}</span></div><p class="legend">Low ${fmt(lo)} · High ${fmt(hi)} · Today ${fmt(rate)}</p></section>` : ""}
  <section class="tables"><div><h2>${esc(bName)} to ${esc(tName)}</h2><table>${rows}</table></div><div><h2>${esc(tName)} to ${esc(bName)}</h2><table>${rowsR}</table></div></section>
  ${appPanel(slug, `Going to ${esc(country)}? Take this rate with you.`)}
  ${MICRO}
</article>
<article class="note verso">
  <h2 class="versohead">Changing ${esc(bName.toLowerCase())} in ${esc(country)}</h2>
  <ul class="tips">${tips}</ul>
  ${destBase && destBase !== dest ? `<p class="also">Travelling the other way? <a href="/convert/${lc(target)}-${lc(base)}/">${esc(tName)} to ${esc(bName)}</a> has the notes for ${esc(destBase.country)}.</p>` : `<p class="also">Reverse rate: <a href="/convert/${lc(target)}-${lc(base)}/">${esc(tName)} to ${esc(bName)}</a>.</p>`}
  <section class="faq"><h2>Questions</h2>${faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</section>
  <section class="related"><h2>Other ${esc(bName)} rates</h2><div class="grid">${related}</div><p class="more"><a href="/currency/${lc(base)}/">All ${base} rates</a> · <a href="/currency/${lc(target)}/">All ${target} rates</a></p></section>
</article>
</main>
${footer()}
<script>
(function(){var R=${rate};var a=document.getElementById('amt'),o=document.getElementById('res');function f(n){var d=Math.abs(n)>=1?2:Math.abs(n)>=0.01?4:6;return n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})}
a.addEventListener('input',function(){var v=parseFloat(a.value.replace(/[^0-9.]/g,''))||0;o.textContent=f(v*R)});})();
</script>
</body></html>`;
}

// ───────────────────────── pagina valuta ─────────────────────────
function currencyPage(ctx, code) {
  const name = nameOf(code);
  const url = `${SITE}/currency/${lc(code)}/`;
  const dest = DESTINATIONS[code];
  const upd = dateLong(ctx.updatedIso);
  const title = `${name} (${code}) exchange rates today, ${upd} | iCurrency`;
  const desc = `Today's ${name} rates against the dollar, euro, pound and ${ctx.rows.length - 3} more currencies, with 90-day trend${dest ? ` and cash tips for ${dest.country}` : ""}.`;
  const rows = ctx.rows.map((r) => `<tr><td><a href="/convert/${lc(code)}-${lc(r.code)}/"><img src="/assets/flags/${r.code}.png" width="22" height="22" alt="">${esc(nameOf(r.code))}</a></td><td>${fmt(r.rate)} ${r.code}</td><td>${fmt(r.inverse)} ${code}</td></tr>`).join("");
  const chart = chartSvg(ctx.seriesUsd, ctx.tint);
  const jsonld = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "iCurrency", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: name }] }];
  return `${head({ title, desc, canonical: url, jsonld })}
<body class="currency" style="--tint:${ctx.tint};--tint2:${ctx.tint};${wm(code)}">
${bar()}
<main class="sheet">
<article class="note recto">
  <div class="masthead"><div class="who">${portrait(code)}<span class="cap">${code}</span></div><h1>${esc(name)}</h1><div class="who right"><span class="cap">${esc(sym(code))}</span></div></div>
  <div class="denom"><div class="unit">1 ${code}<span class="eq">=</span></div><div class="big">${numSpan(ctx.usd)}<span class="code">USD</span></div><div class="inv">1 USD = ${fmt(1 / ctx.usd)} ${code} ${changeMark(ctx.pct30, "over 30 days")}</div></div>
  ${chart ? `<section class="hist"><h2>${code} per US dollar, last 90 days</h2>${chart}</section>` : ""}
  <section class="tables one"><div><h2>1 ${code} in other currencies</h2><table class="wide"><thead><tr><th>Currency</th><th>1 ${code} buys</th><th>1 unit in ${code}</th></tr></thead><tbody>${rows}</tbody></table></div></section>
  ${appPanel(`currency-${lc(code)}`, dest ? `Going to ${esc(dest.country)}? Take the ${code} rate with you.` : `Take the ${code} rate with you.`)}
  ${MICRO}
</article>
${dest ? `<article class="note verso"><h2 class="versohead">Cash and cards in ${esc(dest.country)}</h2><ul class="tips">${dest.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></article>` : ""}
</main>
${footer()}
</body></html>`;
}

// ───────────────────────── home, indici, extra ─────────────────────────
function getPage() {
  return `${head({ title: "Get iCurrency for iPhone and Android", desc: "Download the free iCurrency app from the App Store or Google Play.", canonical: `${SITE}/get/` })}
<body>
${bar()}
<main class="sheet"><article class="note recto"><h1>Get iCurrency</h1><p class="lead">Free for iPhone and Android.</p>
  ${appPanel("get", "Choose your store.")}
</article></main>
${footer()}
</body></html>`;
}
function homePage(ctx) {
  const url = `${SITE}/`;
  const upd = dateLong(ctx.updatedIso);
  const title = `iCurrency: today's exchange rates for 170 currencies, made for travellers`;
  const desc = `Live mid-market rates, conversion tables, 90-day charts and cash tips for every destination. The web edition of the iCurrency app (500,000+ downloads).`;
  const popular = [["EUR","USD"],["USD","EUR"],["GBP","EUR"],["EUR","THB"],["USD","JPY"],["USD","MXN"],["EUR","GBP"],["USD","THB"],["AUD","USD"],["USD","INR"],["EUR","TRY"],["USD","VND"],["GBP","THB"],["EUR","JPY"],["USD","PHP"],["EUR","CHF"],["USD","IDR"],["CAD","USD"],["USD","KRW"],["EUR","MAD"]];
  const notes = popular.map(([b, t]) => { const r = ctx.pairRate(b, t); return `<a class="mini" href="/convert/${lc(b)}-${lc(t)}/" style="--tint:${tintFor(b)}"><span class="flags"><img src="/assets/flags/${b}.png" width="26" height="26" alt=""><img src="/assets/flags/${t}.png" width="26" height="26" alt=""></span><b>${b} → ${t}</b><span class="r">${fmt(r)}</span><span class="n">${esc(nameOf(b))} to ${esc(nameOf(t))}</span></a>`; }).join("");
  const travel = Object.entries(DESTINATIONS).slice(0, 12).map(([c, d]) => `<a href="/currency/${lc(c)}/"><img src="/assets/flags/${c}.png" width="22" height="22" alt="">${esc(d.country)}</a>`).join("");
  return `${head({ title, desc, canonical: url })}
<body class="home" style="--tint:#e07a2f;--tint2:#3f7a4e;${wm("EUR")}">
${bar()}
<main class="sheet">
<article class="note recto hero">
  <div class="masthead"><div class="who">${portrait("EUR")}<span class="cap">Euro</span></div><h1>Today's exchange rates</h1><div class="who right"><span class="cap">US Dollar</span>${portrait("USD")}</div></div>
  <div class="denom"><div class="unit">1 EUR<span class="eq">=</span></div><div class="big">${numSpan(ctx.pairRate("EUR","USD"))}<span class="code">USD</span></div><div class="inv">Mid-market, ${esc(upd)} · 170 currencies · the same feed as the app</div></div>
  <form class="panel" action="/convert/" onsubmit="return go(event)">
    <label><span class="cap">From</span><select id="from" aria-label="From currency">${ctx.fiat.map((c) => `<option value="${c}"${c === "EUR" ? " selected" : ""}>${c} · ${esc(nameOf(c))}</option>`).join("")}</select></label>
    ${ARROW}
    <label><span class="cap">To</span><select id="to" aria-label="To currency">${ctx.fiat.map((c) => `<option value="${c}"${c === "USD" ? " selected" : ""}>${c} · ${esc(nameOf(c))}</option>`).join("")}</select></label>
    <button class="go" type="submit">Open rate</button>
  </form>
  <p class="serial"><span>No. 000001</span><span>Printed ${esc(new Date(ctx.updatedIso).toUTCString().replace(/:\d\d GMT$/, " UTC"))}</span></p>
  <section class="popular"><h2>Popular today</h2><div class="minis">${notes}</div></section>
  ${appPanel("home", "The rates in your pocket, even offline.")}
  ${MICRO}
</article>
<article class="note verso">
  <h2 class="versohead">Travel money, country by country</h2>
  <p>Where cash still rules, which ATMs to use, and the one terminal button that costs you 5%. Practical notes for the places people actually travel to.</p>
  <div class="grid travelgrid">${travel}</div>
  <p class="more"><a href="/travel/">All destinations</a> · <a href="/currencies/">All currencies</a></p>
</article>
</main>
${footer()}
<script>function go(e){e.preventDefault();var f=document.getElementById('from').value,t=document.getElementById('to').value;if(f===t){t=f==='USD'?'EUR':'USD'}location.href='/convert/'+f.toLowerCase()+'-'+t.toLowerCase()+'/';return false}</script>
</body></html>`;
}
function currenciesIndex(ctx) {
  const url = `${SITE}/currencies/`;
  const items = ctx.fiat.map((c) => `<a href="/currency/${lc(c)}/"><img src="/assets/flags/${c}.png" width="22" height="22" alt=""><b>${c}</b><span>${esc(nameOf(c))}</span></a>`).join("");
  const cr = ctx.crypto.map((c) => `<a href="/convert/${lc(c)}-usd/"><img src="/assets/flags/${c}.png" width="22" height="22" alt="" onerror="this.style.visibility='hidden'"><b>${c}</b><span>${esc(nameOf(c))}</span></a>`).join("");
  return `${head({ title: "All currencies: today's rates | iCurrency", desc: `${ctx.fiat.length} currencies and ${ctx.crypto.length} crypto assets with live mid-market rates.`, canonical: url })}
<body class="index" style="--tint:#3a63a8;--tint2:#3a63a8">${bar()}<main class="sheet"><article class="note recto"><h1>All currencies</h1><p class="lead">Every currency in the feed, with its rate against the dollar, euro and pound and the 90-day trend.</p><div class="grid list">${items}</div><h2>Crypto</h2><div class="grid list">${cr}</div></article></main>${footer()}</body></html>`;
}
function travelIndex(ctx) {
  const url = `${SITE}/travel/`;
  const items = Object.entries(DESTINATIONS).map(([c, d]) => `<a href="/currency/${lc(c)}/"><img src="/assets/flags/${c}.png" width="22" height="22" alt=""><b>${esc(d.country)}</b><span>${esc(nameOf(c))} · cash use ${d.cash}</span></a>`).join("");
  return `${head({ title: "Travel money by destination: cash, cards and exchange tips | iCurrency", desc: `Practical money notes for ${Object.keys(DESTINATIONS).length} destinations: where cash still rules, which ATMs to use, how to avoid conversion markups.`, canonical: url })}
<body class="index" style="--tint:#2f8a7a;--tint2:#2f8a7a">${bar()}<main class="sheet"><article class="note recto"><h1>Travel money</h1><p class="lead">Short, practical notes per destination, written by the team behind the app: nothing promoted, nothing sponsored.</p><div class="grid list">${items}</div></article></main>${footer()}</body></html>`;
}
function notFound() {
  return `${head({ title: "Not found | iCurrency", desc: "This page does not exist.", canonical: SITE + "/404.html" })}<body class="index" style="--tint:#6e4b8f;--tint2:#6e4b8f">${bar()}<main class="sheet"><article class="note recto"><h1>Not a note we print</h1><p class="lead">That pair is not on this site. Try the <a href="/">converter</a> or the <a href="/currencies/">list of currencies</a>.</p></article></main>${footer()}</body></html>`;
}

// ───────────────────────── CSS ─────────────────────────
const CSS = `
@font-face{font-family:Gabarito;src:url(/assets/fonts/Gabarito-ExtraBold.ttf) format("truetype");font-weight:800;font-display:swap}
@font-face{font-family:Gabarito;src:url(/assets/fonts/Gabarito-Bold.ttf) format("truetype");font-weight:700;font-display:swap}
@font-face{font-family:Figtree;src:url(/assets/fonts/Figtree-Regular.ttf) format("truetype");font-weight:400;font-display:swap}
@font-face{font-family:Figtree;src:url(/assets/fonts/Figtree-Medium.ttf) format("truetype");font-weight:500;font-display:swap}
@font-face{font-family:Figtree;src:url(/assets/fonts/Figtree-SemiBold.ttf) format("truetype");font-weight:600;font-display:swap}
@font-face{font-family:Figtree;src:url(/assets/fonts/Figtree-Bold.ttf) format("truetype");font-weight:700;font-display:swap}
:root{--ink:#1a2230;--ink-70:rgba(26,34,48,.72);--ink-45:rgba(26,34,48,.45);--ink-20:rgba(26,34,48,.2);--counter:#1d2731;--amber:#f5a623;--tint:#e07a2f;--tint2:#3f7a4e;
 --paper:color-mix(in oklab,var(--tint) 11%,#fbf7ef);--paper2:color-mix(in oklab,var(--tint2) 7%,#fbf7ef);--line:color-mix(in oklab,var(--tint) 55%,var(--ink-20))}
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth}html,body{overflow-x:hidden}
body{margin:0;background:var(--counter);color:#f3f0e9;font:17px/1.55 Figtree,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.note{color:var(--ink)}
::selection{background:var(--amber);color:var(--ink)}:focus-visible{outline:2px solid var(--amber);outline-offset:3px;border-radius:4px}
a{color:inherit}h1,h2,h3{font-family:Gabarito,Figtree,sans-serif;letter-spacing:-.01em;line-height:1.1;margin:0}
.cap{font-variant-caps:all-small-caps;letter-spacing:.14em;font-weight:600;font-size:14px;color:var(--ink-70)}
.bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px clamp(16px,4vw,40px);color:#f3f0e9}
.wordmark{display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:Gabarito;font-weight:800;font-size:19px;letter-spacing:-.01em}.wordmark img{border-radius:7px}
.bar nav{display:flex;gap:4px 18px;flex-wrap:wrap;justify-content:flex-end;align-items:center}.bar nav a{color:#cfd6df;text-decoration:none;font-size:15px;font-weight:500}.bar nav a:not(.get):hover{color:#fff}
.bar .get{color:var(--ink);background:var(--amber);padding:7px 12px;border-radius:999px;font-weight:600}.bar .get:hover{background:#ffb94a}
.sheet{max-width:780px;margin:0 auto;padding:8px clamp(10px,3vw,28px) 40px;display:grid;gap:22px}
.note{position:relative;background:linear-gradient(var(--ink-45),var(--ink-45)) 0 3px/16px 1px no-repeat,linear-gradient(var(--ink-45),var(--ink-45)) 3px 0/1px 16px no-repeat,linear-gradient(var(--ink-45),var(--ink-45)) 100% 3px/16px 1px no-repeat,linear-gradient(var(--ink-45),var(--ink-45)) calc(100% - 3px) 0/1px 16px no-repeat,linear-gradient(var(--ink-45),var(--ink-45)) 0 calc(100% - 3px)/16px 1px no-repeat,linear-gradient(var(--ink-45),var(--ink-45)) 3px 100%/1px 16px no-repeat,linear-gradient(var(--ink-45),var(--ink-45)) 100% calc(100% - 3px)/16px 1px no-repeat,linear-gradient(var(--ink-45),var(--ink-45)) calc(100% - 3px) 100%/1px 16px no-repeat,var(--paper);border-radius:4px;padding:clamp(22px,4vw,40px) clamp(18px,4vw,44px);box-shadow:0 30px 50px -28px rgba(0,0,0,.75),0 6px 14px -8px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.55);isolation:isolate}
.note::before{content:"";position:absolute;inset:9px;border:1px solid var(--line);outline:1px solid var(--line);outline-offset:3px;pointer-events:none;border-radius:2px}
.note::after{content:"";position:absolute;inset:0;pointer-events:none;background:var(--ink);opacity:.14;
 -webkit-mask:url(/assets/rosette.svg) -40px -40px/180px 180px no-repeat,url(/assets/rosette.svg) calc(100% + 40px) -40px/180px 180px no-repeat,url(/assets/rosette.svg) -40px calc(100% + 40px)/180px 180px no-repeat,url(/assets/rosette.svg) calc(100% + 40px) calc(100% + 40px)/180px 180px no-repeat,url(/assets/border.svg) 50% 13px/180px 18px repeat-x,url(/assets/border.svg) 50% calc(100% - 13px)/180px 18px repeat-x;
 mask:url(/assets/rosette.svg) -40px -40px/180px 180px no-repeat,url(/assets/rosette.svg) calc(100% + 40px) -40px/180px 180px no-repeat,url(/assets/rosette.svg) -40px calc(100% + 40px)/180px 180px no-repeat,url(/assets/rosette.svg) calc(100% + 40px) calc(100% + 40px)/180px 180px no-repeat,url(/assets/border.svg) 50% 13px/180px 18px repeat-x,url(/assets/border.svg) 50% calc(100% - 13px)/180px 18px repeat-x}
.verso{background:var(--paper2)}.verso::after{opacity:.09}
.note>*{position:relative;z-index:1}
.masthead{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px;padding-bottom:18px;border-bottom:1px solid var(--line);margin-bottom:22px}
.masthead h1{text-align:center;font-size:clamp(20px,3.6vw,30px);font-weight:800;text-wrap:balance}
.who{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}.who .cap{font-size:12px;max-width:92px;line-height:1.2}
.portrait{display:inline-grid;place-items:center;width:64px;height:64px;border-radius:50%;background:var(--paper);box-shadow:0 0 0 1px var(--line),0 0 0 4px var(--paper),0 0 0 5px var(--line)}.portrait img{border-radius:50%;width:54px;height:54px}
.denom{text-align:center;margin:8px 0 22px}
.unit{font-family:Gabarito;font-weight:700;font-size:clamp(18px,3vw,22px);color:var(--ink-70)}.unit .eq{margin-left:10px;color:var(--amber)}
.big{display:flex;align-items:baseline;justify-content:center;gap:10px;flex-wrap:wrap}
.num{font-family:Gabarito;font-weight:800;font-size:clamp(5rem,15vw,6rem);letter-spacing:-.035em;line-height:1;font-variant-numeric:tabular-nums;color:var(--ink);animation:print .7s cubic-bezier(.19,1,.22,1) both}
.num.long{font-size:clamp(3rem,10.5vw,4.6rem)}.num.xlong{font-size:clamp(2.2rem,8vw,3.6rem)}
.code{font-family:Gabarito;font-weight:800;font-size:clamp(1.1rem,3vw,1.5rem);color:var(--ink-70)}
@keyframes print{from{transform:translateY(8px)}to{transform:none}}
.denom{position:relative}
.micro{font-size:9.5px;letter-spacing:.2em;font-variant-caps:all-small-caps;color:var(--ink-45);text-align:center;margin:26px 0 -10px;white-space:nowrap;overflow:hidden}
@media(prefers-reduced-motion:reduce){.num{animation:none}}
.inv{margin-top:8px;color:var(--ink-70);font-variant-numeric:tabular-nums}
.mark{display:inline-flex;align-items:center;gap:6px;margin-left:10px;font-weight:600;color:var(--ink)}.mark svg{fill:currentColor}
.panel{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:10px;align-items:end;margin:0 auto;max-width:560px}
.panel label{display:grid;gap:6px}.panel .cap{font-size:12px}
.panel input,.panel output,.panel select{width:100%;font:700 24px/1.2 Gabarito,sans-serif;font-variant-numeric:tabular-nums;padding:12px 14px;border:1px solid var(--line);border-radius:6px;background:color-mix(in oklab,var(--tint) 5%,#fff);color:var(--ink);box-shadow:inset 0 1px 2px rgba(0,0,0,.08)}
.panel output{display:block}.panel select{font-size:16px;font-family:Figtree;font-weight:600;appearance:none}
.panel .arrow{color:var(--amber);font-size:26px;padding-bottom:10px;font-family:Gabarito}
.panel .go{grid-column:1/-1;justify-self:center;background:var(--ink);color:#fff;border:0;border-radius:999px;padding:11px 20px;font:600 16px Figtree;cursor:pointer}
.serial{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:16px 0 0;font-family:Gabarito;font-weight:700;font-size:13px;letter-spacing:.1em;font-variant-caps:all-small-caps;color:var(--ink-70);font-variant-numeric:tabular-nums}
h2{font-size:clamp(18px,2.6vw,21px);margin:30px 0 10px;font-weight:800}
.hist .chart{width:100%;height:auto;display:block}.chart .line{fill:none;stroke:var(--ink);stroke-width:1.6;stroke-linejoin:round;vector-effect:non-scaling-stroke}.chart .axis{stroke:var(--line);vector-effect:non-scaling-stroke}.chart .dot{fill:var(--amber);stroke:var(--paper);stroke-width:2}
.dates{display:flex;justify-content:space-between;font-size:13px;font-weight:600;color:var(--ink-70);margin-top:4px}
.legend{margin:6px 0 0;color:var(--ink-70);font-size:14px;font-variant-numeric:tabular-nums}
.panel .arrow{color:var(--amber);align-self:center;margin-bottom:6px}
.panel select{text-overflow:ellipsis;overflow:hidden;white-space:nowrap}
@media(max-width:600px){table.wide th:nth-child(3),table.wide td:nth-child(3){display:none}.grid.two,.minis,.grid.list{grid-template-columns:1fr}}
.tables{display:grid;grid-template-columns:1fr 1fr;gap:0 28px}.tables.one{grid-template-columns:1fr}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}td,th{padding:9px 0;border-bottom:1px solid var(--line);text-align:left}td:last-child,th:last-child{text-align:right;font-weight:600}
table.wide td:nth-child(2){text-align:right}table.wide th{font-variant-caps:all-small-caps;letter-spacing:.1em;font-weight:600;color:var(--ink-70)}
td a{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-weight:500}td a img{border-radius:50%}
.appbox{display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:start;margin-top:30px;padding:18px;border:1px dashed var(--line);border-radius:8px;background:color-mix(in oklab,var(--amber) 10%,transparent)}
.appbox h2{margin:0 0 4px;font-size:19px}.appbox p{margin:0 0 12px;font-size:15px;color:var(--ink-70)}.appicon{border-radius:16px;box-shadow:0 6px 14px -6px rgba(0,0,0,.5)}
.badges{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.badges img{height:44px;width:auto;display:block}
.versohead{margin-top:0}.tips{padding-left:20px;margin:0}.tips li{margin:8px 0}.also{margin:16px 0 0;color:var(--ink-70)}
.faq details{border-bottom:1px solid var(--line);padding:10px 0}.faq summary{cursor:pointer;font-weight:600}.faq p{margin:8px 0 0;color:var(--ink-70)}
.grid{display:grid;grid-template-columns:1fr}.grid a{display:grid;grid-template-columns:26px minmax(92px,auto) 1fr auto;gap:12px;align-items:center;text-decoration:none;padding:9px 0;border-bottom:1px solid var(--line)}
.grid a img{border-radius:50%;width:26px;height:26px}.grid a b{font-family:Gabarito;font-weight:700;white-space:nowrap}.grid a span{font-size:14px;color:var(--ink-70);line-height:1.25}.grid a i{font-style:normal;font-family:Gabarito;font-weight:700;font-variant-numeric:tabular-nums;text-align:right}.grid a:hover b{text-decoration:underline;text-underline-offset:3px}
.grid.two{grid-template-columns:1fr 1fr;column-gap:28px}.grid.list a{grid-template-columns:26px 64px 1fr}.grid.list{grid-template-columns:1fr 1fr;column-gap:28px}.more{margin:14px 0 0;color:var(--ink-70)}
.lead{font-size:19px;color:var(--ink-70);max-width:60ch}
.minis{display:grid;grid-template-columns:1fr 1fr;column-gap:28px}
.mini{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:2px 12px;align-items:center;padding:9px 0;border-bottom:1px solid var(--line);text-decoration:none}
.mini .flags{display:flex;grid-row:span 2}.mini .flags img{border-radius:50%;width:26px;height:26px;box-shadow:0 0 0 2px var(--paper)}.mini .flags img+img{margin-left:-8px}
.mini b{font-family:Gabarito;font-weight:700;white-space:nowrap}.mini .r{font-family:Gabarito;font-weight:800;font-size:19px;font-variant-numeric:tabular-nums;grid-row:span 2;text-align:right}.mini .n{font-size:13px;color:var(--ink-70);line-height:1.2}
.foot{max-width:780px;margin:0 auto;padding:10px clamp(16px,4vw,40px) 40px;color:#aeb6c0;font-size:14px}.foot a{color:#dfe4ea}
@media(max-width:600px){.minis,.grid.two,.grid.list{grid-template-columns:1fr}.mini{grid-template-columns:44px minmax(0,1fr) auto}}
@media(max-width:600px){.tables{grid-template-columns:1fr}.panel{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)}.masthead{gap:8px}.who .cap{display:none}.portrait{width:50px;height:50px}.portrait img{width:42px;height:42px}.appbox{grid-template-columns:1fr}.appicon{width:56px;height:56px}.bar nav a:not(.get){display:none}}
`;

// ───────────────────────── main ─────────────────────────
async function main() {
  const data = await loadData();
  const { feed, history } = data;
  const fiat = FIAT.filter((c) => typeof feed.rates[c] === "number");
  const cryptoMap = new Map((feed.cryptoTop100 || []).map((c) => [c.name, c]));
  const crypto = CRYPTO.filter((c) => cryptoMap.has(c));
  const updatedIso = new Date(feed.ratesLastUpdate * (feed.ratesLastUpdate > 1e12 ? 1 : 1000)).toISOString();
  const usdPer = (c) => (c === "USD" ? 1 : feed.rates[c]); // unità di c per 1 USD
  const cryptoUsd = (c) => cryptoMap.get(c).price; // USD per 1 coin
  const pairRate = (b, t) => {
    const bUsd = cryptoMap.has(b) ? 1 / cryptoUsd(b) : usdPer(b); // unità di b per 1 USD
    const tUsd = cryptoMap.has(t) ? 1 / cryptoUsd(t) : usdPer(t);
    return tUsd / bUsd;
  };
  const seriesFor = (b, t) => {
    const hb = b === "USD" ? null : history[b], ht = t === "USD" ? null : history[t];
    if ((b !== "USD" && !hb) || (t !== "USD" && !ht)) return null;
    const src = hb || ht; const out = [];
    for (let i = 0; i < src.length; i++) {
      const dayB = hb ? hb[i] : null, dayT = ht ? ht[i] : null;
      const date = (dayB || dayT)[0];
      if (dayB && dayT && dayB[0] !== dayT[0]) continue;
      const vb = dayB ? dayB[1] : 1, vt = dayT ? dayT[1] : 1;
      if (vb > 0 && vt > 0) out.push([date, vt / vb]);
    }
    return out.length > 10 ? out : null;
  };

  // output pulito
  fs.rmSync(OUT, { recursive: true, force: true });
  ensure(path.join(OUT, "assets"));
  fs.cpSync(path.join(ROOT, "assets"), path.join(OUT, "assets"), { recursive: true });
  fs.writeFileSync(path.join(OUT, "assets", "site.css"), CSS);
  fs.writeFileSync(path.join(OUT, "assets", "rosette.svg"), rosetteSvg());
  fs.writeFileSync(path.join(OUT, "assets", "border.svg"), borderSvg());

  const urls = [];
  const add = (p) => urls.push(`${SITE}${p}`);
  let count = 0;
  const pairs = [];
  const fiatN = LIMIT ? fiat.slice(0, LIMIT) : fiat;
  for (const b of fiatN) for (const t of fiatN) if (b !== t) pairs.push([b, t]);
  for (const c of crypto) for (const f of CRYPTO_FIAT) if (fiat.includes(f)) { pairs.push([c, f]); pairs.push([f, c]); }
  for (const [b, t] of pairs) {
    const rate = pairRate(b, t);
    if (!isFinite(rate) || rate <= 0) continue;
    const related = fiatN.filter((c) => c !== b && c !== t).slice(0, 12).map((c) => ({ code: c, rate: pairRate(b, c) }));
    const ctx = { rate, inverse: 1 / rate, series: cryptoMap.has(b) || cryptoMap.has(t) ? null : seriesFor(b, t), updatedIso, tint: tintFor(b), tint2: tintFor(t), related };
    write(`convert/${lc(b)}-${lc(t)}/index.html`, pairPage(ctx, b, t));
    add(`/convert/${lc(b)}-${lc(t)}/`); count++;
  }
  for (const c of fiatN) {
    const rows = fiatN.filter((x) => x !== c).map((x) => ({ code: x, rate: pairRate(c, x), inverse: pairRate(x, c) }));
    const sUsd = c === "USD" ? null : seriesFor("USD", c);
    let pct30 = null; if (sUsd && sUsd.length > 30) { const a = sUsd[sUsd.length - 31][1], z = sUsd[sUsd.length - 1][1]; pct30 = ((1 / z - 1 / a) / (1 / a)) * 100; }
    write(`currency/${lc(c)}/index.html`, currencyPage({ rows, usd: pairRate(c, "USD"), seriesUsd: sUsd, pct30, updatedIso, tint: tintFor(c) }, c));
    add(`/currency/${lc(c)}/`); count++;
  }
  write("get/index.html", getPage());
  write("index.html", homePage({ updatedIso, pairRate, fiat: fiatN }));
  write("currencies/index.html", currenciesIndex({ fiat: fiatN, crypto }));
  write("travel/index.html", travelIndex({}));
  write("404.html", notFound());
  add("/"); add("/currencies/"); add("/travel/");
  write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${u}</loc><lastmod>${updatedIso.slice(0, 10)}</lastmod></url>`).join("\n")}\n</urlset>`);
  write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
  console.log(`pagine: ${count + 4} · valute: ${fiatN.length} · crypto: ${crypto.length} · storico: ${Object.keys(history).length} · aggiornato ${updatedIso}`);
}
main().catch((e) => { console.error(e); process.exit(1); });
