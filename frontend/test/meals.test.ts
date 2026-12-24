import assert from "node:assert/strict";
import { test } from "node:test";
import { combineIngredients, ingredientsFromText, missingIngredients, scaleIngredients, toShoppingEntry } from "../src/lib/meals.ts";
import type { Recipe, ShoppingItem } from "../src/shared/types.ts";

const recipe: Recipe = {
  id: "r", title: "Pfannkuchen", emoji: "🥞", servings: 4, prep_minutes: null, instructions: null, source_url: null,
  is_favorite: false, last_planned_on: null, created_by: null, created_at: "",
  ingredients: ingredientsFromText("500 g Mehl\n3 Eier\n750 ml Milch\n1 Prise Salz\nButter, zum Braten"),
};

test("scaling turns grams into kilograms and rounds counted things up for the list", () => {
  const scaled = scaleIngredients(recipe.ingredients, 4, 10);
  assert.deepEqual(scaled[0], { amount: 1.25, unit: "kg", name: "Mehl" });
  assert.deepEqual(toShoppingEntry(scaled[1]), { name: "Eier", quantity: "8" });
  assert.deepEqual(toShoppingEntry(scaled[3]), { name: "Salz", quantity: null });
});

test("ingredients of several recipes add up", () => {
  const combined = combineIngredients([recipe.ingredients, scaleIngredients(recipe.ingredients, 4, 2)]);
  assert.deepEqual(combined.find((i) => i.name === "Milch"), { name: "Milch", amount: 1.125, unit: "l" });
  assert.ok(combined.some((i) => i.name === "Butter"));
});

test("what's missing ignores pantry staples and what's on the list", () => {
  const items = [{ name: "Milch" }, { name: "eier" }] as ShoppingItem[];
  assert.deepEqual(missingIngredients(recipe, 4, items).map((i) => i.name), ["Mehl", "Butter"]);
});
