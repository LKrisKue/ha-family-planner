/** Parsing, adding up and formatting amounts like "200 g", "1/2 TL", "1,5 l".
 * Mirrors custom_components/family_planner/logic/quantity.py; both are checked against
 * tests/fixtures/quantity.json. */

export interface Parsed {
  amount: number | null;
  unit: string | null;
  name: string;
}

// Canonical unit → spellings that are recognised (lower case)
const UNITS: Record<string, string[]> = {
  g: ["g", "gr", "gramm"],
  kg: ["kg", "kilo"],
  ml: ["ml"],
  l: ["l", "liter"],
  EL: ["el", "essl", "esslöffel", "tbsp"],
  TL: ["tl", "teel", "teelöffel", "tsp"],
  Prise: ["prise", "prisen", "pinch"],
  Msp: ["msp", "messerspitze"],
  Stück: ["stück", "stk", "st"],
  x: ["x"],
  Dose: ["dose", "dosen", "can"],
  Bund: ["bund", "bunch"],
  Zehe: ["zehe", "zehen", "clove", "cloves"],
  Packung: ["packung", "packungen", "pck", "pkg"],
  Becher: ["becher"],
  Glas: ["glas", "gläser"],
  Tasse: ["tasse", "tassen", "cup", "cups"],
  Scheibe: ["scheibe", "scheiben", "slice", "slices"],
  Flasche: ["flasche", "flaschen"],
  Beutel: ["beutel"],
  Netz: ["netz"],
  Tüte: ["tüte", "tüten"],
};

const LOOKUP = new Map(Object.entries(UNITS).flatMap(([unit, spellings]) => spellings.map((s) => [s, unit] as const)));
const UNIT_PATTERN = [...LOOKUP.keys()].sort((a, b) => b.length - a.length).join("|");

/** Units that belong in the pantry rather than on the shopping list. */
export const PANTRY_UNITS = new Set(["EL", "TL", "Prise", "Msp"]);

const FRACTIONS: Record<string, number> = { "½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3 };
const NUMBER = "(\\d+\\s*[½¼¾⅓⅔]|\\d+\\s+\\d+/\\d+|\\d+/\\d+|\\d+(?:[.,]\\d+)?|[½¼¾⅓⅔])";
const FRONT = new RegExp(`^${NUMBER}\\s*(?:(${UNIT_PATTERN})\\.?(?=\\s|$))?\\s*(.+)$`, "i");
const BACK = new RegExp(`^(.+?)\\s+${NUMBER}\\s*(?:(${UNIT_PATTERN})\\.?)?$`, "i");

export function parseNumber(text: string): number | null {
  const s = text.replace(/\s+/g, " ").trim();
  let m = s.match(/^(\d+) ?([½¼¾⅓⅔])$/);
  if (m) return Number(m[1]) + FRACTIONS[m[2]];
  if (FRACTIONS[s]) return FRACTIONS[s];
  m = s.match(/^(?:(\d+) )?(\d+)\/(\d+)$/);
  if (m) return Number(m[3]) === 0 ? null : (m[1] ? Number(m[1]) : 0) + Number(m[2]) / Number(m[3]);
  const n = Number(s.replace(",", "."));
  return s !== "" && Number.isFinite(n) ? n : null;
}

export const canonicalUnit = (unit: string | undefined): string | null =>
  unit ? LOOKUP.get(unit.toLowerCase().replace(/\.$/, "")) ?? unit : null;

/** "200 g Mehl" | "Mehl 200 g" | "3 Eier" | "Salz" → { amount, unit, name } */
export function parseIngredient(line: string): Parsed | null {
  const s = line.trim().replace(/\s+/g, " ").replace(/^[-–•*]\s*/, "");
  if (!s) return null;
  let m = s.match(FRONT);
  if (m && m[3].trim()) return { amount: parseNumber(m[1]), unit: canonicalUnit(m[2]), name: m[3].trim() };
  m = s.match(BACK);
  if (m) return { amount: parseNumber(m[2]), unit: canonicalUnit(m[3]), name: m[1].trim() };
  return { amount: null, unit: null, name: s };
}

/** German formatting: nice fractions below 10, otherwise at most one decimal. */
export function formatAmount(amount: number | null): string {
  if (amount === null) return "";
  const whole = Math.floor(amount);
  const rest = amount - whole;
  if (amount < 10) {
    const fraction = Object.entries(FRACTIONS).find(([, v]) => Math.abs(rest - v) < 0.02);
    if (fraction) return whole ? `${whole} ${fraction[0]}` : fraction[0];
  }
  return new Intl.NumberFormat("de-DE", { maximumFractionDigits: amount >= 100 ? 0 : 1 }).format(amount);
}

// Units are stored in their singular form; German needs the plural above one
const PLURALS: Record<string, string> = {
  Zehe: "Zehen",
  Dose: "Dosen",
  Packung: "Packungen",
  Tasse: "Tassen",
  Scheibe: "Scheiben",
  Flasche: "Flaschen",
  Prise: "Prisen",
  Tüte: "Tüten",
};

export function formatQuantity(amount: number | null, unit: string | null): string | null {
  const a = formatAmount(amount);
  if (!a) return unit || null;
  if (!unit) return a;
  if (unit === "x") return `${a}x`;
  return `${a} ${amount !== null && amount > 1 && PLURALS[unit] ? PLURALS[unit] : unit}`;
}

/** Typed shopping input: "2 l Milch" → { name: "Milch", quantity: "2 l" } */
export function parseShoppingInput(text: string): { name: string; quantity: string | null } {
  const parsed = parseIngredient(text);
  if (!parsed) return { name: "", quantity: null };
  return { name: parsed.name, quantity: formatQuantity(parsed.amount, parsed.unit) };
}

const BASE: Record<string, [string, number]> = { kg: ["g", 1000], l: ["ml", 1000] };
const toBase = (amount: number, unit: string | null): [number, string | null] =>
  unit && BASE[unit] ? [amount * BASE[unit][1], BASE[unit][0]] : [amount, unit];
const fromBase = (amount: number, unit: string | null): [number, string | null] => {
  if (unit === "g" && amount >= 1000) return [amount / 1000, "kg"];
  if (unit === "ml" && amount >= 1000) return [amount / 1000, "l"];
  return [amount, unit];
};

/** "500 g" + "250 g" → "750 g"; otherwise "2 + 1 Bund". */
export function mergeQuantities(a: string | null, b: string | null): string | null {
  if (!a) return b || null;
  if (!b) return a;
  const pa = parseIngredient(`${a} x_`);
  const pb = parseIngredient(`${b} x_`);
  if (pa?.amount != null && pb?.amount != null) {
    const [amountA, unitA] = toBase(pa.amount, pa.unit);
    const [amountB, unitB] = toBase(pb.amount, pb.unit);
    if (unitA === unitB) return formatQuantity(...fromBase(amountA + amountB, unitA));
  }
  return `${a} + ${b}`;
}
