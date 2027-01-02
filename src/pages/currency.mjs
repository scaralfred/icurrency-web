import { MICRO, appPanel, bar, changeMark, footer, head, numSpan, portrait } from "../components.mjs";
import { SITE } from "../config.mjs";
import { dateLong, esc, fmt, lc, nameOf, sym } from "../format.mjs";
import { chartSvg } from "../svg.mjs";
import { DESTINATIONS } from "../travel.mjs";

export function currencyPage(ctx, code) {
  const name = nameOf(code);
  const url = `${SITE}/currency/${lc(code)}/`;
  const dest = DESTINATIONS[code];
  const upd = dateLong(ctx.updatedIso);
  const title = `${name} (${code}) exchange rates today, ${upd} | iCurrency`;
  const desc = `Today's ${name} rates against the dollar, euro, pound and ${ctx.rows.length - 3} more currencies, with 90-day trend${dest ? ` and cash tips for ${dest.country}` : ""}.`;
  const rows = ctx.rows.map((r) => `<tr><td><a href="/convert/${lc(code)}-${lc(r.code)}/"><img src="/assets/flags/${r.code}.png" width="22" height="22" alt="">${esc(nameOf(r.code))}</a></td><td>${fmt(r.rate)} ${r.code}</td><td>${fmt(r.inverse)} ${code}</td></tr>`).join("");
  const chart = chartSvg(ctx.seriesUsd);
  const jsonld = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "iCurrency", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: name }] }];
  return `${head({ title, desc, canonical: url, jsonld })}
<body class="currency" style="--tint:${ctx.tint};--tint2:${ctx.tint}">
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
