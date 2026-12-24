import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { mergeQuantities, parseShoppingInput } from "../src/lib/quantity.ts";

const cases = JSON.parse(readFileSync(new URL("../../tests/fixtures/quantity.json", import.meta.url), "utf8"));

test("parseShoppingInput matches the shared cases", () => {
  for (const [input, name, quantity] of cases.parse_shopping_input) {
    assert.deepEqual(parseShoppingInput(input), { name, quantity }, input);
  }
});

test("mergeQuantities matches the shared cases", () => {
  for (const [a, b, expected] of cases.merge_quantities) {
    assert.equal(mergeQuantities(a, b), expected, `${a} + ${b}`);
  }
});
