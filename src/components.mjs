import { APPSTORE, PLAY } from "./config.mjs";
import { esc, fmt } from "./format.mjs";

export function head({ title, desc, canonical, jsonld = [] }) {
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

export function bar() {
  return `<header class="bar"><a class="wordmark" href="/"><img src="/assets/icon-64.png" width="28" height="28" alt=""><span>iCurrency</span></a><nav><a href="/">Rates</a><a href="/currencies/">Currencies</a><a href="/travel/">Travel money</a><a class="get" id="getapp" href="/get/">Get the app</a></nav></header><script>(function(){var u=navigator.userAgent,a=document.getElementById("getapp");if(/android/i.test(u))a.href="${PLAY("nav")}";else if(/iPhone|iPad|iPod/.test(u))a.href="${APPSTORE("nav")}"})()</script>`;
}

export function footer() {
  return `<footer class="foot"><p>Mid-market reference rates from the same feed as the iCurrency app, refreshed through the day. For information only: booths, banks and cards apply their own spread.</p><p>© Katana Tech · <a href="https://katanatechteam.com/privacy_policies/mobile_apps/icurrency-android">Privacy</a> · <a href="https://katanatechteam.com/">Katana Tech</a></p></footer>`;
}

export function appPanel(campaign, line) {
  return `<aside class="appbox">
  <img class="appicon" src="/assets/icon-256.png" width="72" height="72" alt="iCurrency app icon">
  <div><h2>${esc(line)}</h2><p>iCurrency keeps these rates offline, photographs the exchange booth board and grades every line against the live rate. Free, 35 languages, 500,000+ downloads on Android.</p>
  <div class="badges"><a href="${PLAY(campaign)}" rel="noopener"><img src="/assets/badges/google-play.png?v=2" alt="Get it on Google Play" width="148" height="44"></a><a href="${APPSTORE(campaign)}" rel="noopener"><img src="/assets/badges/app-store.svg" alt="Download on the App Store" width="132" height="44"></a></div></div>
</aside>`;
}

export function portrait(code) { return `<span class="portrait"><img src="/assets/flags/${code}.png" width="56" height="56" alt=""></span>`; }
export function numSpan(v) { const s = fmt(v); const cls = s.length > 9 ? "num xlong" : s.length > 6 ? "num long" : "num"; return `<span class="${cls}">${s}</span>`; }
export const ARROW = `<svg class="arrow" viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 12h16M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
export const MICRO = `<p class="micro" aria-hidden="true">Mid-market reference rate · for information only · booths, banks and cards apply their own spread · iCurrency by Katana Tech · icurrency.app</p>`;
export function changeMark(pct, words) {
  if (pct == null || !isFinite(pct)) return "";
  const up = pct >= 0; const cls = up ? "up" : "down";
  return `<span class="mark ${cls}"><svg viewBox="0 0 10 10" width="10" height="10" aria-hidden="true"><path d="${up ? "M5 1 9 9H1z" : "M5 9 1 1h8z"}" /></svg>${up ? "up" : "down"} ${fmt(Math.abs(pct), { d: 2 })}% ${words}</span>`;
}
