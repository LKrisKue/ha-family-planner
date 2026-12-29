/** Member colours: calm but distinct, all readable with dark text. The ids are stored. */
export const COLORS = [
  { id: "sun", hex: "#EFCB78" },
  { id: "tangerine", hex: "#EDA779" },
  { id: "raspberry", hex: "#E9A0B4" },
  { id: "lilac", hex: "#BCAEE3" },
  { id: "sky", hex: "#97C3E6" },
  { id: "mint", hex: "#8DCDBE" },
  { id: "kiwi", hex: "#B4D38F" },
  { id: "sand", hex: "#DCC6A6" },
] as const;

export const colorHex = (id: string): string => (COLORS.find((c) => c.id === id) ?? COLORS[0]).hex;

export const AVATARS = ["🦊", "🐻", "🐼", "🐸", "🦁", "🐰", "🐧", "🦉", "🐯", "🐨", "🦄", "🐢", "🐙", "🦖", "🐝", "🐳"];

export const TABS = ["today", "calendar", "meals", "shopping", "chores"] as const;
export type Tab = (typeof TABS)[number] | "family" | "settings";

/** Path segments in the address bar: /familie/einkauf */
export const TAB_PATHS: Record<Tab, string> = {
  today: "heute",
  calendar: "kalender",
  meals: "essen",
  shopping: "einkauf",
  chores: "aufgaben",
  family: "familie",
  settings: "einstellungen",
};
