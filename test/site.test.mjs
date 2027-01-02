import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import { buildSite } from "../src/site.mjs";
import { makeData } from "./fixture.mjs";

let out;
const read = (file) => fs.readFileSync(path.join(out, file), "utf8");

before(() => {
  out = fs.mkdtempSync(path.join(os.tmpdir(), "icurrency-"));
  // Enough currencies to cover every kind of related link, without building all pairs.
  buildSite(makeData(), { out, limit: 25 });
});
after(() => fs.rmSync(out, { recursive: true, force: true }));

test("every internal link and asset exists", () => {
  const broken = new Set();
  for (const file of fs.readdirSync(out, { recursive: true }).filter((name) => name.endsWith(".html"))) {
    for (const [, url] of read(file).matchAll(/(?:href|src)="(\/[^"?]*)/g)) {
      const target = path.join(out, url.endsWith("/") ? `${url}index.html` : url);
      if (!fs.existsSync(target)) broken.add(`${url} (from ${file})`);
    }
  }
  assert.deepEqual([...broken], []);
});

test("the home page states the real number of currencies", () => {
  assert.match(read("index.html"), /exchange rates for 25 currencies/);
});

test("pair pages ship a working converter", () => {
  const script = read("convert/eur-usd/index.html").match(/<script>\n([\s\S]*?)<\/script>/)[1];
  let onInput;
  const input = { value: "10,50", addEventListener: (_, handler) => { onInput = handler; } };
  const output = {};
  const document = { getElementById: (id) => (id === "amt" ? input : output) };
  new Function("document", script)(document);
  onInput();
  const rate = Number(script.match(/var R=([\d.]+)/)[1]);
  assert.equal(output.textContent, (10.5 * rate).toFixed(2));
});
