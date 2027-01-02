import { ARROW, MICRO, appPanel, bar, footer, head, numSpan, portrait } from "../components.mjs";
import { SITE } from "../config.mjs";
import { dateLong, esc, fmt, lc, nameOf } from "../format.mjs";
import { tintFor } from "../tints.mjs";
import { destinationsIn } from "../travel.mjs";

export function homePage(ctx) {
  const url = `${SITE}/`;
  const upd = dateLong(ctx.updatedIso);
  const title = `iCurrency: today's exchange rates for ${ctx.fiat.length} currencies, made for travellers`;
  const desc = `Live mid-market rates, conversion tables, 90-day charts and cash tips for every destination. The web edition of the iCurrency app (500,000+ downloads).`;
  const popular = [["EUR","USD"],["USD","EUR"],["GBP","EUR"],["EUR","THB"],["USD","JPY"],["USD","MXN"],["EUR","GBP"],["USD","THB"],["AUD","USD"],["USD","INR"],["EUR","TRY"],["USD","VND"],["GBP","THB"],["EUR","JPY"],["USD","PHP"],["EUR","CHF"],["USD","IDR"],["CAD","USD"],["USD","KRW"],["EUR","MAD"]];
  const notes = popular.filter((pair) => pair.every((code) => ctx.fiat.includes(code))).map(([b, t]) => { const r = ctx.pairRate(b, t); return `<a class="mini" href="/convert/${lc(b)}-${lc(t)}/" style="--tint:${tintFor(b)}"><span class="flags"><img src="/assets/flags/${b}.png" width="26" height="26" alt=""><img src="/assets/flags/${t}.png" width="26" height="26" alt=""></span><b>${b} → ${t}</b><span class="r">${fmt(r)}</span><span class="n">${esc(nameOf(b))} to ${esc(nameOf(t))}</span></a>`; }).join("");
  const travel = destinationsIn(ctx.fiat).slice(0, 12).map(([c, d]) => `<a href="/currency/${lc(c)}/"><img src="/assets/flags/${c}.png" width="22" height="22" alt="">${esc(d.country)}</a>`).join("");
  return `${head({ title, desc, canonical: url })}
<body class="home" style="--tint:#e07a2f;--tint2:#3f7a4e">
${bar()}
<main class="sheet">
<article class="note recto hero">
  <div class="masthead"><div class="who">${portrait("EUR")}<span class="cap">Euro</span></div><h1>Today's exchange rates</h1><div class="who right"><span class="cap">US Dollar</span>${portrait("USD")}</div></div>
  <div class="denom"><div class="unit">1 EUR<span class="eq">=</span></div><div class="big">${numSpan(ctx.pairRate("EUR","USD"))}<span class="code">USD</span></div><div class="inv">Mid-market, ${esc(upd)} · ${ctx.fiat.length} currencies · the same feed as the app</div></div>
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
