import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { TEXT_KEYS, createTranslator } from "../src/shared/i18n.ts";

test("every text used in the code exists", () => {
  const files = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(`${dir}/${e.name}`) : [`${dir}/${e.name}`]));
  const used = new Set<string>();
  for (const file of files(new URL("../src", import.meta.url).pathname)) {
    for (const m of readFileSync(file, "utf8").matchAll(/\bt\("([a-z_.]+)"/g)) used.add(m[1]);
  }
  const missing = [...used].filter((k) => !TEXT_KEYS.includes(k));
  assert.deepEqual(missing, []);
});

test("placeholders are filled", () => {
  assert.equal(createTranslator("de")("shopping.open_count", { n: 3 }), "3 offen");
  assert.equal(createTranslator("en-GB")("shopping.open_count", { n: 3 }), "3 to get");
});
