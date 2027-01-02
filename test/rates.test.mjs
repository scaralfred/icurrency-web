import assert from "node:assert/strict";
import { test } from "node:test";
import { createRates, trendAgainstUsd } from "../src/rates.mjs";
import { makeData } from "./fixture.mjs";

test("a pair and its reverse are inverse rates", () => {
  const { pairRate } = createRates(makeData());
  assert.ok(Math.abs(pairRate("EUR", "GBP") * pairRate("GBP", "EUR") - 1) < 1e-12);
});

test("crypto prices are converted through the dollar", () => {
  const { pairRate } = createRates(makeData());
  assert.equal(pairRate("BTC", "USD"), 10);
});

test("a day missing from one history drops only that day", () => {
  const data = makeData();
  data.history.GBP.splice(5, 1);
  assert.equal(createRates(data).seriesFor("EUR", "GBP").length, 89);
});

test("currencies missing from the feed are skipped", () => {
  const data = makeData();
  delete data.feed.rates.EUR;
  assert.ok(!createRates(data).fiat.includes("EUR"));
});

test("the trend is negative when a dollar buys more of the currency", () => {
  const series = Array.from({ length: 40 }, (_, i) => [`day-${i}`, 1 + i / 100]);
  assert.ok(trendAgainstUsd(series) < 0);
  assert.equal(trendAgainstUsd(series.slice(0, 30)), null);
});
