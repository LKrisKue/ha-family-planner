/** Recipes and the meal plan: scaling, adding up, what's missing on the shopping list. */
import type { Ingredient, Recipe, ShoppingItem } from "../shared/types.ts";
import { formatQuantity, parseIngredient, PANTRY_UNITS } from "./quantity.ts";

export const SLOTS = ["lunch", "dinner"] as const;
export type Slot = (typeof SLOTS)[number];

export const RECIPE_EMOJIS = ["🍝", "🍲", "🍛", "🍜", "🥘", "🍕", "🍔", "🌮", "🥗", "🥞", "🍳", "🥪", "🍚", "🐟", "🍗", "🥩", "🥦", "🥔", "🍰", "🥣"];

/** Favourites first (longest not planned on top), then the rest alphabetically */
export function sortForPlanning(recipes: Recipe[]): Recipe[] {
  return [...recipes].sort(
    (a, b) =>
      Number(b.is_favorite) - Number(a.is_favorite) ||
      (a.is_favorite && b.is_favorite ? (a.last_planned_on ?? "").localeCompare(b.last_planned_on ?? "") : 0) ||
      a.title.localeCompare(b.title)
  );
}

export const ingredientsFromText = (text: string): Ingredient[] =>
  text
    .split("\n")
    .map(parseIngredient)
    .filter((i) => i !== null)
    .map((i) => ({ amount: i.amount, unit: i.unit, name: i.name.slice(0, 80) }));

export const ingredientLine = (i: Ingredient): string => [formatQuantity(i.amount, i.unit), i.name].filter(Boolean).join(" ");

export const ingredientsToText = (list: Ingredient[]): string => list.map(ingredientLine).join("\n");

const toBase = (amount: number, unit: string | null): [number, string | null] =>
  unit === "kg" ? [amount * 1000, "g"] : unit === "l" ? [amount * 1000, "ml"] : [amount, unit];
const fromBase = (amount: number, unit: string | null): [number, string | null] =>
  unit === "g" && amount >= 1000 ? [amount / 1000, "kg"] : unit === "ml" && amount >= 1000 ? [amount / 1000, "l"] : [amount, unit];

/** Scales to other servings; 1200 g becomes 1.2 kg again */
export function scaleIngredients(list: Ingredient[], from: number, to: number): Ingredient[] {
  const factor = to / from;
  return list.map((i) => {
    if (i.amount === null) return i;
    const [amount, unit] = fromBase(...toBase(i.amount * factor, i.unit));
    return { ...i, amount, unit };
  });
}

// Salt, pepper & co. are usually at home: unticked by default when adding to the list
const STAPLES = new Set(["salz", "pfeffer", "wasser", "öl", "olivenöl", "zucker", "salt", "pepper", "water", "oil"]);
export const isPantryItem = (i: Ingredient): boolean => PANTRY_UNITS.has(i.unit ?? "") || STAPLES.has(i.name.toLowerCase());

/** "Bergkäse, gerieben" / "Tomaten (passiert)" → the thing you buy: "Bergkäse", "Tomaten" */
export const shoppingName = (name: string): string => name.replace(/\s*[,(].*$/, "").trim() || name;

/** Adds up ingredients of several (scaled) recipes: same name + compatible unit → one row */
export function combineIngredients(lists: Ingredient[][]): Ingredient[] {
  const rows = new Map<string, Ingredient>();
  for (const raw of lists.flat()) {
    const name = shoppingName(raw.name);
    const [amount, unit] = raw.amount === null ? [null, raw.unit] : toBase(raw.amount, raw.unit);
    const key = `${name.toLowerCase()}|${unit ?? ""}`;
    const row = rows.get(key);
    if (!row) rows.set(key, { name, amount, unit });
    else if (row.amount !== null && amount !== null) row.amount += amount;
  }
  return [...rows.values()].map((r) => {
    if (r.amount === null) return r;
    const [amount, unit] = fromBase(r.amount, r.unit);
    return { ...r, amount, unit };
  });
}

// Things you buy by the piece: 3¾ eggs are 4 eggs in the shop
const COUNTED_UNITS = new Set([null, "Stück", "x", "Dose", "Packung", "Becher", "Glas", "Flasche", "Bund", "Beutel", "Netz", "Tüte"]);

/** For the shopping list, spoon units become meaningless: "2 EL Öl" → "Öl" */
export function toShoppingEntry(i: Ingredient): { name: string; quantity: string | null } {
  const name = shoppingName(i.name);
  if (PANTRY_UNITS.has(i.unit ?? "")) return { name, quantity: null };
  const amount = i.amount !== null && COUNTED_UNITS.has(i.unit) ? Math.ceil(i.amount - 0.01) : i.amount;
  return { name, quantity: formatQuantity(amount, i.unit) };
}

/** Ingredients of a planned meal that are neither on the list nor in the trolley (pantry staples don't count) */
export function missingIngredients(recipe: Recipe, servings: number | null, items: ShoppingItem[]): Ingredient[] {
  const onList = new Set(items.map((i) => i.name.toLowerCase()));
  return combineIngredients([scaleIngredients(recipe.ingredients, recipe.servings, servings ?? recipe.servings)]).filter(
    (i) => !isPantryItem(i) && !onList.has(i.name.toLowerCase())
  );
}

// Picture for an imported recipe, guessed from its title
const EMOJI_WORDS: [string, RegExp][] = [
  ["🍝", /spaghetti|pasta|nudel|lasagne|tortellini|penne|spätzle|maultasche/],
  ["🍕", /pizza|flammkuchen/],
  ["🍲", /suppe|eintopf|chili/],
  ["🥗", /salat|bowl/],
  ["🍛", /curry|dal|risotto/],
  ["🍰", /kuchen|torte|muffin|brownie/],
  ["🥞", /pfannkuchen|pancake|crêpe|waffel/],
  ["🐟", /fisch|lachs|forelle|thunfisch/],
  ["🍗", /hähnchen|huhn|hühnchen|chicken|pute/],
  ["🍔", /burger/],
  ["🌮", /taco|wrap|burrito/],
  ["🍚", /reis/],
  ["🥔", /kartoffel|gratin|pommes/],
  ["🍳", /ei |eier|omelett|rührei/],
  ["🥦", /gemüse|brokkoli|auflauf/],
];

export const guessRecipeEmoji = (title: string): string =>
  EMOJI_WORDS.find(([, re]) => re.test(` ${title.toLowerCase()} `))?.[0] ?? "🍲";
