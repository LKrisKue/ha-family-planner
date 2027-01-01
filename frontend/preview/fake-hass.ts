/* A stand-in for Home Assistant in the preview: answers the family_planner WebSocket commands
 * from memory, so the panel can be looked at and tested in a plain browser. Not shipped. */
import { mergeQuantities, parseShoppingInput } from "../src/lib/quantity.ts";
import { addDays, isoDate, localIso, startOfDay } from "../src/lib/dates.ts";
import { ingredientsFromText } from "../src/lib/meals.ts";
import { assigneeFor } from "../src/lib/chores.ts";
import { cycleStartFor } from "../src/lib/lunchbox.ts";
import type { Chore, Completion, FamilyEvent, LunchboxItem, Member, PlanEntry, Recipe, Reward, ShoppingItem, Snapshot, Suggestion } from "../src/shared/types.ts";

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
const due = (d: number, h?: number) => (h === undefined ? isoDate(addDays(today, d)) : new Date(addDays(today, d).setHours(h, 0, 0, 0)).toISOString());
type FakeTodo = { uid: string; summary: string; status: string; due?: string | null };
const todoItems: Record<string, FakeTodo[]> = {
  "todo.erinnerungen_tom": [
    { uid: "r1", summary: "Reifenwechsel-Termin machen", status: "needs_action", due: due(-1) },
    { uid: "r2", summary: "Paket zur Post bringen", status: "needs_action", due: due(0, 17) },
    { uid: "r3", summary: "Geschenk für Oma Gisi besorgen", status: "needs_action", due: due(2) },
    { uid: "r7", summary: "Fahrrad zur Inspektion", status: "needs_action", due: due(12) },
  ],
  "todo.erinnerungen_familie": [{ uid: "r4", summary: "Kita-Gebühren überweisen", status: "needs_action", due: due(3) }, { uid: "r5", summary: "Fotobuch bestellen", status: "needs_action" }],
  "todo.erinnerungen_jana": [{ uid: "r6", summary: "Zahnarzt anrufen", status: "needs_action", due: due(1) }],
};
const todoWatchers = new Map<string, (msg: unknown) => void>();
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
const chore = (title: string, emoji: string, extra: Partial<Chore>): Chore => ({
  id: id(), title, emoji, repeat: "daily", weekdays: [], start_date: isoDate(addDays(today, -20)), time_of_day: null,
  assignee_id: null, rotation: [], stars: 1, created_by: "m1", created_at: now(), ...extra,
});
const chores = fresh ? [] : [
  chore("Zähne putzen", "🦷", { assignee_id: "m3", time_of_day: "morning" }),
  chore("Zähne putzen", "🦷", { assignee_id: "m4", time_of_day: "morning" }),
  chore("Tisch decken", "🍽️", { rotation: ["m3", "m4"], time_of_day: "evening", stars: 2 }),
  chore("Zimmer aufräumen", "🧸", { assignee_id: "m3", repeat: "weekly", weekdays: [1, 2, 3, 4, 5, 6, 7], stars: 3 }),
  chore("Blumen gießen", "🪴", { assignee_id: "m4", repeat: "weekly", weekdays: [1, 4] }),
  chore("Müll rausbringen", "🗑️", { assignee_id: "m1", repeat: "weekly", weekdays: [1, 2, 3, 4, 5, 6, 7], time_of_day: "evening", stars: 2 }),
  chore("Wäsche zusammenlegen", "🧺", { stars: 2 }),
  chore("Katze füttern", "🐈", { assignee_id: "m2", time_of_day: "morning" }),
];
const done = (c: Chore, days: number, by: string): Completion => {
  const due = isoDate(addDays(today, days));
  return { key: `${c.id}|${due}`, chore_id: c.id, due_date: due, completed_by: by, completed_at: now(), stars: c.stars };
};
const completions = fresh ? [] : [
  done(chores[0], 0, "m3"), done(chores[1], 0, "m4"), done(chores[3], -1, "m3"), done(chores[3], -2, "m3"),
  done(chores[2], -1, assigneeFor(chores[2], isoDate(addDays(today, -1)), new Set(["m3", "m4"])) ?? "m3"), done(chores[6], -1, "m4"),
];
const reward = (title: string, emoji: string, member_id: string, cost: number, redeemed_at: string | null = null): Reward => ({
  id: id(), title, emoji, member_id, cost, redeemed_at, redeemed_by: redeemed_at ? "m1" : null, created_at: now(),
});
const rewards = fresh ? [] : [reward("Kinoabend", "🎬", "m3", 40), reward("Eis essen", "🍦", "m4", 10), reward("Spielplatz-Ausflug", "🛝", "m4", 15, ago(3000))];
const box = (week: number, weekday: number, boxName: string, order: number, member: string | null, items: string[]): LunchboxItem => ({
  id: id(), plan_id: "p1", week, weekday, box: boxName, box_order: order, member_id: member, items,
});
const boxItems: LunchboxItem[] = [];
if (!fresh) {
  const breakfast = [["½ Brot mit Käse", "Apfelspalten"], ["Müsli (Haferflocken + Cornflakes)"], ["Toast mit Frischkäse", "Mandarine ★"], ["Brezel", "Gurke"], ["Brot mit Wurst", "Birne"]];
  const fruit = [["Bananenstücke"], ["Kohlrabi-Sticks"], ["Trauben"], ["Apfelspalten"], ["Paprika-Streifen ★"]];
  for (const week of [1, 2]) for (let d = 1; d <= 5; d++) {
    const b = breakfast[(d + week) % 5];
    boxItems.push(box(week, d, "Frühstück", 0, "m3", b), box(week, d, "Frühstück", 0, "m4", d === 3 ? ["Joghurt", "Mandarine ★"] : b));
    boxItems.push(box(week, d, "Obstpause", 1, null, fruit[(d + week * 2) % 5]));
  }
}
const data: Snapshot = {
  recipes,
  chores,
  completions,
  rewards,
  lunchbox_plans: fresh ? [] : [{ id: "p1", name: "Herbst/Winter", from_month: 10, to_month: 4, cycle_weeks: 2, cycle_start: cycleStartFor(new Date(), 1), notes: "Brotdosen abends packen", created_at: now() }],
  lunchbox_items: boxItems,
  birthdays: fresh ? [] : [
    (() => { const d = addDays(today, 3); return { id: "b1", name: "Gisela Berger", nickname: "Oma Gisi", year: 1956, month: d.getMonth() + 1, day: d.getDate(), member_id: null, created_at: now() }; })(),
    (() => { const d = addDays(today, 40); return { id: "b2", name: "Mila", year: 2020, month: d.getMonth() + 1, day: d.getDate(), member_id: "m3", created_at: now() }; })(),
    { id: "b3", name: "Patenonkel Jens", year: null, month: 8, day: 12, member_id: null, created_at: now() },
  ],
  meal_plan: fresh ? [] : [
    plan(0, "dinner", recipes[1], 4), plan(1, "dinner", recipes[0], 4), plan(2, "lunch", "Reste"), plan(3, "dinner", recipes[2], 6), plan(-7, "dinner", recipes[3]), plan(-6, "dinner", "Pizza"),
  ],
  own_calendar: "calendar.familie_berger_kalender",
  events: fresh ? [] : [
    ev("Schwimmkurs", at(0, 16), at(0, 17), { member_ids: ["m3"], location: "Stadtbad", repeat: "weekly", category: "sport", responsible_id: "m1", remind: 30 }),
    ev("Klavier", at(0, 16, 30), at(0, 17, 15), { member_ids: ["m4"], category: "music", responsible_id: "m2" }),
    ev("Elternabend Kita", at(2, 19, 30), at(2, 21), { member_ids: ["m1", "m2"] }),
    ev("Oma kommt zum Kaffee", at(5, 15), at(5, 17)),
  ],
  family: {
    name: "Familie Berger",
    star_carry: fresh ? {} : { m3: 12, m4: 4 },
    lunch_away: { weekdays: fresh ? [] : [1, 2, 3, 4, 5], closed_words: ["Kita geschlossen"] },
    reminder_lists: fresh ? [] : [
      { entity_id: "todo.erinnerungen_tom", member_id: "m1" },
      { entity_id: "todo.erinnerungen_jana", member_id: "m2" },
      { entity_id: "todo.erinnerungen_familie", member_id: null },
    ],
    lunchbox_notes: fresh ? "" : "Packregeln\nNüsse – bitte keine ganzen Nüsse\nTrinken – nur Wasser oder ungesüßter Tee",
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
const upsertAny = (collection: "recipes" | "meal_plan" | "chores" | "rewards" | "lunchbox_items" | "lunchbox_plans", row: { id: string }) => {
  const list = data[collection] as { id: string }[];
  const i = list.findIndex((r) => r.id === row.id);
  if (i === -1) list.push(row); else list[i] = row;
  emit(collection, "upsert", row.id, row);
  return row;
};
const memberIds = () => new Set(data.members.map((m) => m.id));
const handlers: Record<string, (m: Msg) => unknown> = {
  "birthday/save": (m) => {
    const [y, mo, d] = m.date.startsWith("--") ? [null, ...m.date.slice(2).split("-").map(Number)] : m.date.split("-").map(Number);
    const old = data.birthdays.find((b) => b.id === m.birthday_id);
    const row = { id: old?.id ?? id(), name: m.name, nickname: m.nickname || null, year: y, month: mo, day: d, member_id: m.member_id ?? null, created_at: now() };
    data.birthdays = [...data.birthdays.filter((b) => b.id !== row.id), row];
    emit("birthdays", "upsert", row.id, row);
    return row;
  },
  "birthday/delete": (m) => { data.birthdays = data.birthdays.filter((b) => b.id !== m.birthday_id); emit("birthdays", "delete", m.birthday_id); },
  "chores/lists": (m) => {
    data.family = { ...data.family, chore_lists: m.lists };
    emit("family", "replace", "family", data.family);
    return { errors: {} };
  },
  "reminders/lists": (m) => {
    data.family = { ...data.family, reminder_lists: m.lists.map((l: { entity_id: string; member_id?: string | null }) => ({ entity_id: l.entity_id, member_id: l.member_id ?? null })) };
    emit("family", "replace", "family", data.family);
  },
  call_service: (m) => {
    const entity = (m.target as { entity_id: string }).entity_id;
    const d = m.service_data as Record<string, string>;
    const list = (todoItems[entity] ??= []);
    const due = d.due_datetime ? new Date(d.due_datetime.replace(" ", "T")).toISOString() : d.due_date ?? null;
    if (m.service === "add_item") list.push({ uid: id(), summary: d.item, status: "needs_action", due });
    if (m.service === "remove_item") todoItems[entity] = list.filter((i) => i.uid !== d.item);
    if (m.service === "update_item") {
      const item = list.find((i) => i.uid === d.item);
      if (item) Object.assign(item, d.rename ? { summary: d.rename } : {}, d.status ? { status: d.status } : {}, d.due_date || d.due_datetime ? { due } : {});
    }
    setTimeout(() => todoWatchers.get(entity)?.({ items: structuredClone(todoItems[entity]) }), 30);
    return null;
  },
  weather: (m) => {
    data.family = { ...data.family, weather: m.entity_id };
    emit("family", "replace", "family", data.family);
  },
  "meals/lunch_away": (m) => {
    data.family = { ...data.family, lunch_away: { weekdays: m.weekdays, closed_words: m.closed_words } };
    emit("family", "replace", "family", data.family);
  },
  "shopping/sync_targets": () => ({
    lists: [
      { entity_id: "todo.wocheneinkauf", name: "Wocheneinkauf", integration: "bring" },
      { entity_id: "todo.baumarkt", name: "Baumarkt", integration: "bring" },
      { entity_id: "todo.notizen", name: "Notizen", integration: "local_todo" },
      { entity_id: "todo.erinnerungen_tom", name: "familie@example.com Tom", integration: "caldav" },
      { entity_id: "todo.erinnerungen_jana", name: "familie@example.com Jana", integration: "caldav" },
      { entity_id: "todo.erinnerungen_familie", name: "familie@example.com Familie", integration: "caldav" },
      { entity_id: "todo.tom_erinnerungen", name: "tom.berger@example.com Erinnerungen", integration: "caldav" },
      { entity_id: "todo.tom_familienaufgaben", name: "tom.berger@example.com Familienaufgaben", integration: "caldav" },
    ],
    current: data.family.shopping_sync ?? null,
    error: null,
  }),
  "shopping/sync": (m) => {
    data.family = { ...data.family, shopping_sync: m.entity_id };
    emit("family", "replace", "family", data.family);
    return { current: m.entity_id, error: null };
  },
  "chore/save": (m) => {
    const old = data.chores.find((c) => c.id === m.chore_id);
    const { type: _t, chore_id: _c, by: _b, id: _i, ...fields } = m;
    return upsertAny("chores", { ...(old ?? chore(m.title, m.emoji, {})), ...fields });
  },
  "chore/move": (m) => {
    const c = data.chores.find((x) => x.id === m.chore_id)!;
    const row = m.always ? { ...c, assignee_id: m.member_id, moved: {} } : { ...c, moved: { ...(c.moved ?? {}), [m.due_date]: m.member_id ?? "" } };
    return upsertAny("chores", row);
  },
  "chore/delete": (m) => { data.chores = data.chores.filter((c) => c.id !== m.chore_id); emit("chores", "delete", m.chore_id); },
  "chore/done": (m) => {
    const key = `${m.chore_id}|${m.due_date}`;
    data.completions = data.completions.filter((c) => c.key !== key);
    if (!m.done) { emit("completions", "delete", key); return null; }
    const c = data.chores.find((x) => x.id === m.chore_id)!;
    const row: Completion = { key, chore_id: c.id, due_date: m.due_date, completed_by: assigneeFor(c, m.due_date, memberIds()) ?? m.by, completed_at: now(), stars: c.stars };
    data.completions.push(row);
    emit("completions", "upsert", key, row);
    return row;
  },
  "reward/save": (m) => {
    const old = data.rewards.find((r) => r.id === m.reward_id);
    return upsertAny("rewards", { ...(old ?? reward(m.title, m.emoji, m.member_id, m.cost)), title: m.title, emoji: m.emoji, member_id: m.member_id, cost: m.cost });
  },
  "reward/delete": (m) => { data.rewards = data.rewards.filter((r) => r.id !== m.reward_id); emit("rewards", "delete", m.reward_id); },
  "reward/redeem": (m) => upsertAny("rewards", { ...data.rewards.find((r) => r.id === m.reward_id)!, redeemed_at: now(), redeemed_by: m.by }),
  "lunchbox/cell": (m) => {
    const old = data.lunchbox_items.find((i) => i.id === m.item_id)!;
    if (!m.items.length) { data.lunchbox_items = data.lunchbox_items.filter((i) => i.id !== old.id); emit("lunchbox_items", "delete", old.id); return null; }
    return upsertAny("lunchbox_items", { ...old, items: m.items });
  },
  "lunchbox/cycle": (m) => data.lunchbox_plans.forEach((p) => upsertAny("lunchbox_plans", { ...p, cycle_start: m.cycle_start })),
  "lunchbox/import": (m) => {
    data.lunchbox_plans = []; data.lunchbox_items = [];
    for (const p of m.plans) {
      const planId = id();
      data.lunchbox_plans.push({ id: planId, name: p.name, from_month: p.from_month, to_month: p.to_month, cycle_weeks: p.cycle_weeks, cycle_start: p.cycle_start, notes: p.notes, created_at: now() });
      for (const i of p.items) data.lunchbox_items.push({ id: id(), plan_id: planId, ...i });
    }
    data.family = { ...data.family, lunchbox_notes: m.notes };
    setTimeout(() => listener?.({ type: "snapshot", data: structuredClone(data), session: session() }), 30);
  },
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
    const row = { ...(old ?? ev(m.title, new Date(m.start), new Date(m.end))), title: m.title, start: m.start, end: m.end, repeat: m.repeat ?? "none", member_ids: m.member_ids ?? [], location: m.location ?? null, notes: m.notes ?? null, category: m.category ?? null, responsible_id: m.responsible_id ?? null, remind: m.remind ?? null };
    if (!old) data.events.push(row); else data.events[data.events.indexOf(old)] = row;
    emit("events", "upsert", row.id, row);
    return row;
  },
  "notify/targets": () => ({
    devices: [
      { service: "mobile_app_iphone_tom", name: "iPhone Tom", os: "ios" },
      { service: "mobile_app_ipad_kueche", name: "iPad Küche", os: "ipados" },
      { service: "mobile_app_pixel_jana", name: "Pixel Jana", os: "android" },
    ],
    members: Object.fromEntries(
      data.members.map((m) => {
        const auto = m.id === "m1" ? ["mobile_app_iphone_tom"] : m.id === "m2" ? ["mobile_app_pixel_jana"] : [];
        const chosen = (data.family.notify ?? {})[m.id];
        return [m.id, { auto, services: chosen ?? auto }];
      })
    ),
  }),
  "notify/set": (m) => {
    const notify = { ...(data.family.notify ?? {}) };
    if (m.services === null) delete notify[m.member_id];
    else notify[m.member_id] = m.services;
    data.family = { ...data.family, notify };
    emit("family", "replace", "family", data.family);
  },
  "notify/test": (m) => ({ services: m.member_id === "m1" ? ["mobile_app_iphone_tom"] : ["mobile_app_pixel_jana"] }),
  "preview/set": (m) => {
    data.family = { ...data.family, weekly_preview: { enabled: m.enabled, weekday: m.weekday, time: m.time } };
    emit("family", "replace", "family", data.family);
  },
  "preview/send": () => ({ title: "📅 Die Woche", message: "…", services: ["mobile_app_iphone_tom", "mobile_app_pixel_jana"] }),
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
    { summary: "Kita geschlossen", start: isoDate(addDays(today, 4)), end: isoDate(addDays(today, 5)) },
  ],
  "calendar.cloud_paul": [{ summary: "Laternenfest Kita", start: at(3, 15), end: at(3, 17) }],
  "calendar.cloud_emma": [],
  "calendar.feiertage": [
    { summary: "1. Weihnachtstag", start: isoDate(addDays(today, 1)), end: isoDate(addDays(today, 2)) },
    { summary: "2. Weihnachtstag", start: isoDate(addDays(today, 2)), end: isoDate(addDays(today, 3)) },
  ],
  "calendar.schulferien": [],
  "calendar.cloud_mila": [],
  "calendar.fussball": [],
};
const states = Object.fromEntries(
  [
    ["calendar.familie_berger_kalender", "Familie Berger Kalender"],
    ["calendar.cloud_familie", "familie@example.com Familie"],
    ["calendar.cloud_paul", "familie@example.com Paul"],
    ["calendar.cloud_emma", "familie@example.com Emma"],
    ["calendar.feiertage", "Feiertage"],
    ["calendar.schulferien", "Schulferien"],
    ["calendar.cloud_mila", "familie@example.com Mila"],
    ["calendar.fussball", "Fußballverein"],
  ].map(([entity_id, name]) => [entity_id, { entity_id, state: "off", attributes: { friendly_name: name } as Record<string, unknown> }])
);
states["weather.zuhause"] = { entity_id: "weather.zuhause", state: "partlycloudy", attributes: { friendly_name: "Zuhause", temperature: 3.4, temperature_unit: "°C", attribution: "Open-Meteo.com (CC BY 4.0)" } };
states["weather.dwd_station"] = { entity_id: "weather.dwd_station", state: "rainy", attributes: { friendly_name: "DWD Station", temperature: 2.9, temperature_unit: "°C", attribution: "Deutscher Wetterdienst" } };
states["todo.wocheneinkauf"] = { entity_id: "todo.wocheneinkauf", state: "3", attributes: { friendly_name: "Wocheneinkauf" } };
const moment = (v: Date | string) => (typeof v === "string" ? { date: v } : { dateTime: v.toISOString() });

/** Own events in the preview: single ones and weekly repetition are enough to look at */
function ownEvents(from: Date, to: Date) {
  const birthdays = data.birthdays.flatMap((b) =>
    [from.getFullYear(), from.getFullYear() + 1].map((y) => {
      const s = new Date(y, b.month - 1, b.day);
      const age = b.year ? y - b.year : null;
      return { start: { date: isoDate(s) }, end: { date: isoDate(addDays(s, 1)) }, summary: `🎂 ${b.nickname || b.name}${age ? ` (${age})` : ""}`, uid: `birthday-${b.id}`, recurrence_id: null, s, en: addDays(s, 1) };
    })
  ).filter((o) => o.s < to && o.en > from);
  return [...birthdays, ...data.events.flatMap((e) => {
    const start = new Date(e.start), end = new Date(e.end);
    const steps = e.repeat === "weekly" ? 20 : 1;
    return Array.from({ length: steps }, (_, i) => {
      const s = addDays(start, 7 * i), en = addDays(end, 7 * i);
      return { start: { dateTime: s.toISOString() }, end: { dateTime: en.toISOString() }, summary: e.title, location: e.location, description: e.notes, uid: e.id, recurrence_id: e.repeat === "none" ? null : localIso(s), s, en };
    }).filter((o) => o.s < to && o.en > from);
  })];
}

export const fakeHass = {
  states,
  async callApi(_method: string, path: string) {
    // Like iCloud through Home Assistant: reading a calendar takes a moment
    await new Promise((r) => setTimeout(r, 900));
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
      if (msg.type === "todo/item/subscribe") {
        const entity = msg.entity_id as string;
        todoWatchers.set(entity, callback);
        setTimeout(() => callback({ items: todoItems[entity] ?? [] }), 40);
        return async () => {};
      }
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
