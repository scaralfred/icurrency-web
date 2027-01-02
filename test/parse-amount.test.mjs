import assert from "node:assert/strict";
import { test } from "node:test";
import { parseAmount } from "../src/parse-amount.mjs";

const cases = {
  "100": 100, "10.50": 10.5, "10,50": 10.5, "0,125": 0.125, "1,5": 1.5,
  "1,000": 1000, "1,234.50": 1234.5, "1.234,50": 1234.5, "1,234,567": 1234567, "1.234.567": 1234567,
  "€ 20": 20, "5.": 5, ".5": 0.5, "": 0, "abc": 0, ",": 0,
};

for (const [input, expected] of Object.entries(cases)) {
  test(`parses "${input}" as ${expected}`, () => assert.equal(parseAmount(input), expected));
}
