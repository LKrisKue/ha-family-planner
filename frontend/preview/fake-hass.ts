/* A stand-in for Home Assistant in the preview: answers the family_planner WebSocket commands
 * from memory, so the panel can be looked at and tested in a plain browser. Not shipped. */
import { mergeQuantities, parseShoppingInput } from "../src/lib/quantity.ts";
import type { Member, ShoppingItem, Snapshot, Suggestion } from "../src/shared/types.ts";

const params = new URLSearchParams(location.search);
const now = () => new Date().toISOString();
const id = () => Math.random().toString(36).slice(2, 12);
const ago = (min: number) => new Date(Date.now() - min * 60000).toISOString();

const member = (i: string, name: string, role: "adult" | "child", color: string, avatar: string, user: string | null): Member => ({
  id: i, name, role, color, avatar, user_id: user, created_at: ago(1000),
});
const item = (name: string, category: string, extra: Partial<ShoppingItem> = {}): ShoppingItem => ({
  id: id(), name, category, quantity: null, checked: false, checked_at: null, checked_by: null, added_by: "m1", created_at: ago(60), ...extra,
});
const sug = (name: string, category: string, use_count: number): Suggestion => ({ key: name.toLowerCase(), name, category, use_count, last_used: ago(100) });

const fresh = params.has("fresh");
const data: Snapshot = {
  family: { name: "Familie Berger" },
  members: fresh ? [] : [
    member("m1", "Tom", "adult", "sky", "🐻", "u1"),
    member("m2", "Jana", "adult", "raspberry", "🦊", "u2"),
    member("m3", "Mila", "child", "sun", "🦄", null),
    member("m4", "Paul", "child", "mint", "🐢", null),
  ],
  shopping_items: fresh ? [] : [
    item("Bananen", "produce", { quantity: "6", added_by: "m3" }),
    item("Tomaten", "produce", { quantity: "500 g", added_by: "m2" }),
    item("Brötchen", "bakery", { quantity: "8" }),
    item("Milch", "dairy", { quantity: "2 l", added_by: "m2" }),
    item("Fischstäbchen", "frozen", { added_by: "m4" }),
    item("Zahnpasta", "toiletries"),
    item("Butter", "dairy", { checked: true, checked_at: ago(5), checked_by: "m3" }),
  ],
  shopping_suggestions: [
    sug("Milch", "dairy", 31), sug("Bananen", "produce", 24), sug("Brötchen", "bakery", 22), sug("Eier", "dairy", 18),
    sug("Äpfel", "produce", 15), sug("Joghurt", "dairy", 12), sug("Käse", "dairy", 11), sug("Gurke", "produce", 9),
    sug("Nudeln", "pantry", 8), sug("Toastbrot", "bakery", 7), sug("Kaffee", "pantry", 6),
  ],
};

const tablet = params.has("tablet");
const userId = tablet ? "u9" : "u1";
let listener: ((msg: unknown) => void) | undefined;
const session = () => {
  const me = data.members.find((m) => m.user_id === userId);
  return { user_id: userId, user_name: tablet ? "Küche" : "Tom", is_admin: !tablet, member_id: me?.id ?? null, can_manage: !tablet };
};
const emit = (collection: string, op: string, key: string, item?: unknown) => {
  setTimeout(() => listener?.({ type: "change", collection, op, key, item }), 30);
};
const upsert = <T extends { id: string }>(collection: "members" | "shopping_items", row: T) => {
  const list = data[collection] as unknown as T[];
  const i = list.findIndex((r) => r.id === row.id);
  if (i === -1) list.push(row); else list[i] = row;
  emit(collection, "upsert", row.id, row);
  return row;
};

function add(name: string, quantity: string | null, category: string | null, mode: string, by: string | null) {
  const clean = name.trim().charAt(0).toUpperCase() + name.trim().slice(1);
  const key = clean.toLowerCase();
  const open = data.shopping_items.find((i) => !i.checked && i.name.toLowerCase() === key);
  if (open) return upsert("shopping_items", { ...open, quantity: mode === "merge" ? mergeQuantities(open.quantity, quantity) : quantity ?? open.quantity });
  const done = data.shopping_items.find((i) => i.checked && i.name.toLowerCase() === key);
  if (done) return upsert("shopping_items", { ...done, checked: false, checked_at: null, checked_by: null, quantity: quantity ?? done.quantity });
  const learned = data.shopping_suggestions.find((s) => s.key === key);
  return upsert("shopping_items", item(clean, category ?? learned?.category ?? "other", { quantity, added_by: by, created_at: now() }));
}

type Msg = Record<string, any>;
const handlers: Record<string, (m: Msg) => unknown> = {
  users: () => [{ id: "u1", name: "Tom" }, { id: "u2", name: "Jana" }, { id: "u9", name: "Küche" }],
  "family/save": (m) => { data.family = { name: m.name }; setTimeout(() => listener?.({ type: "change", collection: "family", op: "replace", item: data.family }), 30); },
  "member/save": (m) => {
    const old = data.members.find((x) => x.id === m.member_id);
    const first = !data.members.some((x) => x.role === "adult");
    const row = member(m.member_id ?? id(), m.name, first || m.user_id ? "adult" : m.role, m.color, m.avatar, first ? userId : m.user_id ?? old?.user_id ?? null);
    upsert("members", row);
    setTimeout(() => listener?.({ type: "session", session: session() }), 40);
    return row;
  },
  "member/delete": (m) => { data.members = data.members.filter((x) => x.id !== m.member_id); emit("members", "delete", m.member_id); },
  "shopping/add": (m) => {
    if (m.text) { const p = parseShoppingInput(m.text); return [add(p.name, p.quantity, null, "replace", m.by).id]; }
    return m.entries.map((e: Msg) => add(e.name, e.quantity ?? null, e.category ?? null, m.mode ?? "replace", m.by).id);
  },
  "shopping/update": (m) => {
    const row = data.shopping_items.find((i) => i.id === m.item_id)!;
    upsert("shopping_items", { ...row, ...Object.fromEntries(["name", "quantity", "category"].filter((k) => k in m).map((k) => [k, m[k]])) });
  },
  "shopping/check": (m) => {
    const row = data.shopping_items.find((i) => i.id === m.item_id)!;
    upsert("shopping_items", { ...row, checked: m.checked, checked_at: m.checked ? now() : null, checked_by: m.checked ? m.by : null });
  },
  "shopping/delete": (m) => { for (const k of m.item_ids) { data.shopping_items = data.shopping_items.filter((i) => i.id !== k); emit("shopping_items", "delete", k); } },
  "shopping/clear_checked": () => handlers["shopping/delete"]({ item_ids: data.shopping_items.filter((i) => i.checked).map((i) => i.id) }),
  "shopping/forget_suggestion": (m) => { data.shopping_suggestions = data.shopping_suggestions.filter((s) => s.key !== m.key); emit("shopping_suggestions", "delete", m.key); },
};

export const fakeHass = {
  language: params.get("lang") ?? "de",
  themes: { darkMode: params.has("dark") },
  user: { id: userId, name: "Tom", is_admin: !tablet },
  async callWS(msg: Msg) {
    const handler = handlers[String(msg.type).replace("family_planner/", "")];
    if (!handler) throw new Error(`Unbekannter Befehl ${msg.type}`);
    return handler(msg);
  },
  connection: {
    async subscribeMessage(callback: (msg: unknown) => void) {
      listener = callback;
      setTimeout(() => callback({ type: "snapshot", data: structuredClone(data), session: session() }), 50);
      return async () => { listener = undefined; };
    },
  },
};
