import { ARROW, MICRO, appPanel, bar, changeMark, footer, head, numSpan, portrait } from "../components.mjs";
import { CRYPTO, SITE } from "../config.mjs";
import { amounts, dateLong, dateShort, esc, fmt, fmtInt, lc, nameOf, reverseAmounts } from "../format.mjs";
import { parseAmount } from "../parse-amount.mjs";
import { chartSvg } from "../svg.mjs";
import { DESTINATIONS } from "../travel.mjs";

// Crypto assets have no page of their own: send the reader to the index instead.
const currencyHref = (code) => (CRYPTO.includes(code) ? "/currencies/" : `/currency/${lc(code)}/`);
const allRatesLink = (code) => (CRYPTO.includes(code)
  ? `<a href="/currencies/">All crypto rates</a>`
  : `<a href="/currency/${lc(code)}/">All ${code} rates</a>`);

export function pairPage(ctx, base, target) {
  const { rate, inverse, series, updatedIso } = ctx;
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
  const amts = amounts(), ramts = reverseAmounts(rate);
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
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "iCurrency", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: bName, item: `${SITE}${currencyHref(base)}` }, { "@type": "ListItem", position: 3, name: `${base} to ${target}` }] },
  ];
  const chart = chartSvg(series);
  const lo = series ? Math.min(...series.map((p) => p[1])) : null, hi = series ? Math.max(...series.map((p) => p[1])) : null;
  return `${head({ title, desc, canonical: url, jsonld })}
<body class="pair" style="--tint:${ctx.tint};--tint2:${ctx.tint2}">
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
  <section class="related"><h2>Other ${esc(bName)} rates</h2><div class="grid">${related}</div><p class="more">${[base, target].map(allRatesLink).join(" · ")}</p></section>
</article>
</main>
${footer()}
<script>
(function(){var R=${rate};var a=document.getElementById('amt'),o=document.getElementById('res');function f(n){var d=Math.abs(n)>=1?2:Math.abs(n)>=0.01?4:6;return n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})}
${parseAmount}
a.addEventListener('input',function(){o.textContent=f(parseAmount(a.value)*R)});})();
</script>
</body></html>`;
}
