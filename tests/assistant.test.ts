import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DEMO, automate, graficoSvg, roundUpToEnding } from "../src/core.ts";
import { PAGE } from "../src/pagina.ts";
import { health } from "../src/servidor.ts";

test("demo adjusts every item", () => {
  const r = automate(DEMO);
  assert.equal(r.items.length, 4);
  assert.ok(r.summary.changed >= 3);
});
test("margin floor wins over percent", () => {
  const r = automate({ rules: { percent: 0, minMarginPct: 50, ending: 0.9 },
    items: [{ name: "X", cost: 10, price: 12 }] });
  assert.equal(r.items[0].newPrice, 20.9);
  assert.equal(r.items[0].floored, true);
});
test("rounding up to ending", () => {
  assert.equal(roundUpToEnding(14.2, 0.9), 14.9);
  assert.equal(roundUpToEnding(14.95, 0.9), 15.9);
});
test("invalid input throws", () => {
  assert.throws(() => automate({ items: [] }));
  assert.throws(() => automate({ rules: { percent: 5, minMarginPct: 100, ending: 0.9 }, items: DEMO.items }));
});
test("grafico deterministic", () => { assert.equal(graficoSvg(), graficoSvg()); });
test("health", () => assert.deepEqual(health(), { ok: true, agente: "ara1253", porta: 12530 }));
test("i18n: three dictionaries, same keys", () => {
  for (const lg of ["en:", "pt:", "es:"]) assert.ok(PAGE.includes(lg), lg);
  for (const k of ["title","subtitle","hero1","hero2","hero3","run","demo","input","result","summary","items","ok","err","note","footer"])
    assert.ok(PAGE.split(`"${k}"`).length - 1 >= 3, k);
});
test("i18n: selector, localStorage, EN default", () => {
  for (const lg of ["en", "pt", "es"]) assert.ok(PAGE.includes(`data-lang="${lg}"`));
  assert.ok(PAGE.includes('localStorage.getItem("ara1253-lang")||"en"'));
  assert.ok(PAGE.includes('localStorage.setItem("ara1253-lang",lang)'));
});
test("readmes exist and link each other", () => {
  for (const name of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const txt = readFileSync(new URL("../" + name, import.meta.url), "utf-8");
    assert.ok(txt.includes("README.pt-BR.md") && txt.includes("README.es.md") && txt.includes("assets/demo.gif"), name);
  }
});
