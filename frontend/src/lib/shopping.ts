/** Categories in the walking order of a typical German supermarket (same ids as the backend). */
export const CATEGORIES = [
  { id: "produce", emoji: "🥕" },
  { id: "bakery", emoji: "🥖" },
  { id: "dairy", emoji: "🧀" },
  { id: "meat_fish", emoji: "🥩" },
  { id: "pantry", emoji: "🥫" },
  { id: "frozen", emoji: "🧊" },
  { id: "sweets", emoji: "🍫" },
  { id: "drinks", emoji: "🧃" },
  { id: "toiletries", emoji: "🧴" },
  { id: "household", emoji: "🧽" },
  { id: "other", emoji: "🛒" },
] as const;

export const categoryEmoji = (id: string): string =>
  (CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1]).emoji;

export const categoryRank = (id: string): number => {
  const i = CATEGORIES.findIndex((c) => c.id === id);
  return i === -1 ? CATEGORIES.length : i;
};
