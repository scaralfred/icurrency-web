import { appPanel, bar, footer, head } from "../components.mjs";
import { SITE } from "../config.mjs";
import { esc, lc, nameOf } from "../format.mjs";
import { destinationsIn } from "../travel.mjs";

export function getPage() {
  return `${head({ title: "Get iCurrency for iPhone and Android", desc: "Download the free iCurrency app from the App Store or Google Play.", canonical: `${SITE}/get/` })}
<body>
${bar()}
<main class="sheet"><article class="note recto"><h1>Get iCurrency</h1><p class="lead">Free for iPhone and Android.</p>
  ${appPanel("get", "Choose your store.")}
</article></main>
${footer()}
</body></html>`;
}

export function currenciesIndex(ctx) {
  const url = `${SITE}/currencies/`;
  const items = ctx.fiat.map((c) => `<a href="/currency/${lc(c)}/"><img src="/assets/flags/${c}.png" width="22" height="22" alt=""><b>${c}</b><span>${esc(nameOf(c))}</span></a>`).join("");
  const cr = ctx.crypto.map((c) => `<a href="/convert/${lc(c)}-usd/"><img src="/assets/flags/${c}.png" width="22" height="22" alt="" onerror="this.style.visibility='hidden'"><b>${c}</b><span>${esc(nameOf(c))}</span></a>`).join("");
  return `${head({ title: "All currencies: today's rates | iCurrency", desc: `${ctx.fiat.length} currencies and ${ctx.crypto.length} crypto assets with live mid-market rates.`, canonical: url })}
<body class="index" style="--tint:#3a63a8;--tint2:#3a63a8">${bar()}<main class="sheet"><article class="note recto"><h1>All currencies</h1><p class="lead">Every currency in the feed, with its rate against the dollar, euro and pound and the 90-day trend.</p><div class="grid list">${items}</div><h2>Crypto</h2><div class="grid list">${cr}</div></article></main>${footer()}</body></html>`;
}

export function travelIndex(ctx) {
  const url = `${SITE}/travel/`;
  const destinations = destinationsIn(ctx.fiat);
  const items = destinations.map(([c, d]) => `<a href="/currency/${lc(c)}/"><img src="/assets/flags/${c}.png" width="22" height="22" alt=""><b>${esc(d.country)}</b><span>${esc(nameOf(c))} · cash use ${d.cash}</span></a>`).join("");
  return `${head({ title: "Travel money by destination: cash, cards and exchange tips | iCurrency", desc: `Practical money notes for ${destinations.length} destinations: where cash still rules, which ATMs to use, how to avoid conversion markups.`, canonical: url })}
<body class="index" style="--tint:#2f8a7a;--tint2:#2f8a7a">${bar()}<main class="sheet"><article class="note recto"><h1>Travel money</h1><p class="lead">Short, practical notes per destination, written by the team behind the app: nothing promoted, nothing sponsored.</p><div class="grid list">${items}</div></article></main>${footer()}</body></html>`;
}

export function notFound() {
  return `${head({ title: "Not found | iCurrency", desc: "This page does not exist.", canonical: SITE + "/404.html" })}<body class="index" style="--tint:#6e4b8f;--tint2:#6e4b8f">${bar()}<main class="sheet"><article class="note recto"><h1>Not a note we print</h1><p class="lead">That pair is not on this site. Try the <a href="/">converter</a> or the <a href="/currencies/">list of currencies</a>.</p></article></main>${footer()}</body></html>`;
}
