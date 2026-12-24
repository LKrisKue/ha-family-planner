/* A stand-in for Home Assistant in the preview: answers the family_planner WebSocket commands
 * from memory, so the panel can be looked at and tested in a plain browser. Not shipped. */
import { mergeQuantities, parseShoppingInput } from "../src/lib/quantity.ts";
import { addDays, isoDate, localIso, startOfDay } from "../src/lib/dates.ts";
import { ingredientsFromText } from "../src/lib/meals.ts";
import type { FamilyEvent, Member, PlanEntry, Recipe, ShoppingItem, Snapshot, Suggestion } from "../src/shared/types.ts";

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
const today = startOfDay(new Date());
const at = (days: number, h: number, m = 0) => { const d = addDays(today, days); d.setHours(h, m, 0, 0); return d; };
const ev = (title: string, start: Date, end: Date, extra: Partial<FamilyEvent> = {}): FamilyEvent => ({
  id: id(), title, start: localIso(start), end: localIso(end), repeat: "none", until: null, exdates: [], member_ids: [], location: null, notes: null, created_at: now(), ...extra,
});
const recipe = (title: string, emoji: string, servings: number, ingredients: string, extra: Partial<Recipe> = {}): Recipe => ({
  id: id(), title, emoji, servings, prep_minutes: 30, ingredients: ingredientsFromText(ingredients), instructions: "Alles vorbereiten.\nKochen.\nAbschmecken und servieren.",
  source_url: null, is_favorite: false, last_planned_on: null, created_by: "m1", created_at: now(), ...extra,
});
const recipes = fresh ? [] : [
  recipe("Spaghetti Bolognese", "🍝", 4, "500 g Spaghetti\n400 g Hackfleisch\n1 Dose Tomaten\n1 Zwiebel\n2 Zehen Knoblauch\n1 TL Salz", { is_favorite: true }),
  recipe("Pfannkuchen", "🥞", 4, "250 g Mehl\n3 Eier\n500 ml Milch\n1 Prise Salz\nButter, zum Braten", { is_favorite: true, prep_minutes: 20 }),
  recipe("Linsensuppe", "🍲", 4, "250 g Linsen\n2 Möhren\n1 Kartoffel\n1 l Gemüsebrühe"),
  recipe("Ofengemüse mit Feta", "🥦", 3, "1 kg Gemüse\n200 g Feta\n3 EL Olivenöl"),
];
const plan = (days: number, slot: "lunch" | "dinner", r: Recipe | string, servings: number | null = null): PlanEntry => ({
  id: id(), date: isoDate(addDays(today, days)), slot, recipe_id: typeof r === "string" ? null : r.id, title: typeof r === "string" ? r : r.title,
  servings: typeof r === "string" ? null : servings ?? r.servings, created_by: "m1", created_at: now(),
});
const data: Snapshot = {
  recipes,
  meal_plan: fresh ? [] : [
    plan(0, "dinner", recipes[1], 4), plan(1, "dinner", recipes[0], 4), plan(2, "lunch", "Reste"), plan(3, "dinner", recipes[2], 6), plan(-7, "dinner", recipes[3]), plan(-6, "dinner", "Pizza"),
  ],
  own_calendar: "calendar.familie_berger_kalender",
  events: fresh ? [] : [
    ev("Schwimmkurs", at(0, 16), at(0, 17), { member_ids: ["m3"], location: "Stadtbad", repeat: "weekly" }),
    ev("Elternabend Kita", at(2, 19, 30), at(2, 21), { member_ids: ["m1", "m2"] }),
    ev("Oma kommt zum Kaffee", at(5, 15), at(5, 17)),
  ],
  family: {
    name: "Familie Berger",
    calendars: params.has("nocal") ? [] : [
      { entity_id: "calendar.cloud_familie", member_id: null, holidays: false },
      { entity_id: "calendar.cloud_paul", member_id: "m4", holidays: false },
      { entity_id: "calendar.feiertage", member_id: null, holidays: true },
    ],
  },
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
const upsertAny = (collection: "recipes" | "meal_plan", row: { id: string }) => {
  const list = data[collection] as { id: string }[];
  const i = list.findIndex((r) => r.id === row.id);
  if (i === -1) list.push(row); else list[i] = row;
  emit(collection, "upsert", row.id, row);
  return row;
};
const handlers: Record<string, (m: Msg) => unknown> = {
  "recipe/save": (m) => {
    const old = data.recipes.find((r) => r.id === m.recipe_id);
    return upsertAny("recipes", { ...(old ?? recipe(m.title, m.emoji, m.servings, "")), title: m.title, emoji: m.emoji, servings: m.servings, prep_minutes: m.prep_minutes, ingredients: m.ingredients, instructions: m.instructions, source_url: m.source_url });
  },
  "recipe/delete": (m) => { data.recipes = data.recipes.filter((r) => r.id !== m.recipe_id); emit("recipes", "delete", m.recipe_id); },
  "recipe/favorite": (m) => upsertAny("recipes", { ...data.recipes.find((r) => r.id === m.recipe_id)!, is_favorite: m.favorite }),
  "recipe/import": () => ({ title: "Kartoffelsuppe", servings: 4, prep_minutes: 40, ingredients: ["1 kg Kartoffeln", "2 Möhren", "1 Stange Lauch", "1 l Brühe"], steps: ["Gemüse schälen.", "Kochen und pürieren."], source_url: "https://example.org/kartoffelsuppe" }),
  "plan/set": (m) => {
    const old = data.meal_plan.find((e) => e.date === m.date && e.slot === m.slot);
    const r = data.recipes.find((x) => x.id === m.recipe_id);
    return upsertAny("meal_plan", { ...(old ?? plan(0, m.slot, "x")), date: m.date, slot: m.slot, recipe_id: r?.id ?? null, title: r?.title ?? m.title, servings: r ? m.servings : null });
  },
  "plan/remove": (m) => { data.meal_plan = data.meal_plan.filter((e) => e.id !== m.entry_id); emit("meal_plan", "delete", m.entry_id); },
  "plan/copy_week": () => ({ copied: 2 }),
  "calendar/settings": (m) => {
    data.family = { ...data.family, calendars: m.calendars.map((c: Msg) => ({ member_id: null, holidays: false, ...c })) };
    setTimeout(() => listener?.({ type: "change", collection: "family", op: "replace", item: data.family }), 30);
  },
  "event/save": (m) => {
    const old = data.events.find((e) => e.id === m.event_id);
    const row = { ...(old ?? ev(m.title, new Date(m.start), new Date(m.end))), title: m.title, start: m.start, end: m.end, repeat: m.repeat ?? "none", member_ids: m.member_ids ?? [], location: m.location ?? null, notes: m.notes ?? null };
    if (!old) data.events.push(row); else data.events[data.events.indexOf(old)] = row;
    emit("events", "upsert", row.id, row);
    return row;
  },
  "event/delete": (m) => { data.events = data.events.filter((e) => e.id !== m.event_id); emit("events", "delete", m.event_id); },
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

const external: Record<string, { summary: string; start: Date | string; end: Date | string; location?: string }[]> = {
  "calendar.cloud_familie": [
    { summary: "Weihnachten bei Oma", start: at(-2, 16), end: at(4, 12) },
    { summary: "Zahnarzt", start: at(1, 8, 30), end: at(1, 9, 15), location: "Praxis Dr. Weiß" },
  ],
  "calendar.cloud_paul": [{ summary: "Laternenfest Kita", start: at(3, 15), end: at(3, 17) }],
  "calendar.cloud_emma": [],
  "calendar.feiertage": [
    { summary: "1. Weihnachtstag", start: isoDate(addDays(today, 1)), end: isoDate(addDays(today, 2)) },
    { summary: "2. Weihnachtstag", start: isoDate(addDays(today, 2)), end: isoDate(addDays(today, 3)) },
  ],
  "calendar.schulferien": [],
};
const states = Object.fromEntries(
  [
    ["calendar.familie_berger_kalender", "Familie Berger Kalender"],
    ["calendar.cloud_familie", "familie@example.com Familie"],
    ["calendar.cloud_paul", "familie@example.com Paul"],
    ["calendar.cloud_emma", "familie@example.com Emma"],
    ["calendar.feiertage", "Feiertage"],
    ["calendar.schulferien", "Schulferien"],
  ].map(([entity_id, name]) => [entity_id, { entity_id, state: "off", attributes: { friendly_name: name } as Record<string, unknown> }])
);
states["weather.zuhause"] = { entity_id: "weather.zuhause", state: "partlycloudy", attributes: { friendly_name: "Zuhause", temperature: 3.4, temperature_unit: "°C" } };
const moment = (v: Date | string) => (typeof v === "string" ? { date: v } : { dateTime: v.toISOString() });

/** Own events in the preview: single ones and weekly repetition are enough to look at */
function ownEvents(from: Date, to: Date) {
  return data.events.flatMap((e) => {
    const start = new Date(e.start), end = new Date(e.end);
    const steps = e.repeat === "weekly" ? 20 : 1;
    return Array.from({ length: steps }, (_, i) => {
      const s = addDays(start, 7 * i), en = addDays(end, 7 * i);
      return { start: { dateTime: s.toISOString() }, end: { dateTime: en.toISOString() }, summary: e.title, location: e.location, description: e.notes, uid: e.id, recurrence_id: e.repeat === "none" ? null : localIso(s), s, en };
    }).filter((o) => o.s < to && o.en > from);
  });
}

export const fakeHass = {
  states,
  async callApi(_method: string, path: string) {
    const [entity, query] = path.replace("calendars/", "").split("?");
    const q = new URLSearchParams(query);
    const from = new Date(q.get("start")!), to = new Date(q.get("end")!);
    if (entity === data.own_calendar) return ownEvents(from, to);
    return (external[entity] ?? []).map((e) => ({ summary: e.summary, start: moment(e.start), end: moment(e.end), location: e.location ?? null, uid: e.summary }));
  },
  language: params.get("lang") ?? "de",
  themes: { darkMode: params.has("dark") },
  user: { id: userId, name: "Tom", is_admin: !tablet },
  async callWS(msg: Msg) {
    const handler = handlers[String(msg.type).replace("family_planner/", "")];
    if (!handler) throw new Error(`Unbekannter Befehl ${msg.type}`);
    return handler(msg);
  },
  connection: {
    async subscribeMessage(callback: (msg: unknown) => void, msg: Msg) {
      if (msg.type === "weather/subscribe_forecast") {
        setTimeout(() => callback({ type: "daily", forecast: [{ datetime: today.toISOString(), temperature: 5.2, templow: -1.3 }] }), 30);
        return async () => {};
      }
      listener = callback;
      setTimeout(() => callback({ type: "snapshot", data: structuredClone(data), session: session() }), 50);
      return async () => { listener = undefined; };
    },
  },
};
