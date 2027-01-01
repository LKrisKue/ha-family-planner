/** The part of Home Assistant's frontend object that the panel uses. */
export interface HomeAssistant {
  language: string;
  locale?: { language: string };
  themes?: { darkMode?: boolean };
  user?: { id: string; name: string; is_admin: boolean };
  states?: Record<string, { entity_id: string; state: string; attributes: Record<string, unknown> & { friendly_name?: string } }>;
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  callApi<T>(method: "GET" | "POST", path: string, body?: Record<string, unknown>): Promise<T>;
  connection: {
    subscribeMessage<T>(callback: (msg: T) => void, msg: Record<string, unknown>): Promise<() => void>;
  };
}

export interface PanelInfo {
  url_path: string;
}

export interface Route {
  prefix: string;
  path: string;
}

export type Role = "adult" | "child";

export interface Member {
  id: string;
  name: string;
  avatar: string;
  color: string;
  role: Role;
  user_id: string | null;
  created_at: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: string | null;
  category: string;
  checked: boolean;
  checked_at: string | null;
  checked_by: string | null;
  added_by: string | null;
  created_at: string;
}

export interface Suggestion {
  key: string;
  name: string;
  category: string;
  use_count: number;
  last_used: string;
}

export interface Ingredient {
  amount: number | null;
  unit: string | null;
  name: string;
}

export interface Recipe {
  id: string;
  title: string;
  emoji: string;
  servings: number;
  prep_minutes: number | null;
  ingredients: Ingredient[];
  instructions: string | null;
  source_url: string | null;
  is_favorite: boolean;
  last_planned_on: string | null;
  created_by: string | null;
  created_at: string;
}

export interface PlanEntry {
  id: string;
  date: string;
  slot: "lunch" | "dinner";
  recipe_id: string | null;
  title: string;
  servings: number | null;
  created_by: string | null;
  created_at: string;
}

/** What the recipe import found on a web page */
export interface ImportedRecipe {
  title: string;
  servings: number | null;
  prep_minutes: number | null;
  ingredients: string[];
  steps: string[];
  source_url: string;
}

export interface CalendarSetting {
  entity_id: string;
  member_id: string | null;
  holidays: boolean;
}

export interface Family {
  name: string;
  calendars: CalendarSetting[];
  /** Stars of completions older than the kept history, per member */
  star_carry?: Record<string, number>;
  lunchbox_notes?: string;
  /** To-do list (e.g. Bring!) the shopping list is kept in step with */
  shopping_sync?: string | null;
  /** Lunch in the Kita (or school) on these ISO weekdays, unless a holiday or closure day */
  lunch_away?: LunchAway;
  /** weather entity for the start page; null = Open-Meteo first */
  weather?: string | null;
  /** member_id → notify services; a missing person = their phones */
  notify?: Record<string, string[]>;
  weekly_preview?: WeeklyPreview;
  /** To-do lists (e.g. iOS reminders) on the start page; member_id null = for everyone */
  reminder_lists?: ReminderList[];
  /** Each person's chores of the next 7 days go into this to-do list */
  chore_lists?: { member_id: string; entity_id: string }[];
}

export interface ReminderList {
  entity_id: string;
  member_id: string | null;
}

/** An item of a Home Assistant to-do list */
export interface TodoItem {
  uid: string;
  summary: string;
  status: "needs_action" | "completed";
  /** "2026-12-31" or a date and time */
  due?: string | null;
  description?: string | null;
}

export interface LunchAway {
  weekdays: number[];
  closed_words: string[];
}

export interface SyncTargets {
  lists: { entity_id: string; name: string; integration: string | null }[];
  current: string | null;
  error: string | null;
}

export type ChoreRepeat = "none" | "daily" | "weekly" | "monthly";
export type TimeOfDay = "morning" | "midday" | "evening";

export interface Chore {
  id: string;
  title: string;
  emoji: string;
  repeat: ChoreRepeat;
  weekdays: number[];
  start_date: string;
  time_of_day: TimeOfDay | null;
  assignee_id: string | null;
  rotation: string[];
  stars: number;
  /** Moved to someone else for single days: date → member id ("" = whoever has time) */
  moved?: Record<string, string>;
  created_by: string | null;
  created_at: string;
}

export interface Completion {
  key: string;
  chore_id: string;
  due_date: string;
  completed_by: string | null;
  completed_at: string;
  stars: number;
}

export interface Reward {
  id: string;
  title: string;
  emoji: string;
  member_id: string;
  cost: number;
  redeemed_at: string | null;
  redeemed_by: string | null;
  created_at: string;
}

export interface Birthday {
  id: string;
  name: string;
  /** Shown instead of the name when set ("Oma Gisi") */
  nickname?: string | null;
  /** null: year unknown */
  year: number | null;
  month: number;
  day: number;
  /** A family member's own birthday */
  member_id: string | null;
  created_at: string;
}

export interface LunchboxPlan {
  id: string;
  name: string;
  from_month: number | null;
  to_month: number | null;
  cycle_weeks: number;
  cycle_start: string;
  notes: string | null;
  created_at: string;
}

export interface NotifyTargets {
  devices: { service: string; name: string; os: string }[];
  members: Record<string, { auto: string[]; services: string[] }>;
}

export interface WeeklyPreview {
  enabled: boolean;
  weekday: number;
  time: string;
}

export interface LunchboxItem {
  id: string;
  plan_id: string;
  week: number;
  weekday: number;
  box: string;
  box_order: number;
  member_id: string | null;
  items: string[];
}

/** An own event as stored by the backend (a whole series) */
export interface FamilyEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  repeat: "none" | "daily" | "weekly" | "monthly" | "yearly";
  until: string | null;
  exdates: string[];
  member_ids: string[];
  location: string | null;
  notes: string | null;
  responsible_id?: string | null;
  category?: string | null;
  remind?: number | null;
  created_at: string;
}

export interface Snapshot {
  family: Family;
  members: Member[];
  shopping_items: ShoppingItem[];
  shopping_suggestions: Suggestion[];
  events: FamilyEvent[];
  recipes: Recipe[];
  meal_plan: PlanEntry[];
  chores: Chore[];
  completions: Completion[];
  rewards: Reward[];
  lunchbox_plans: LunchboxPlan[];
  lunchbox_items: LunchboxItem[];
  birthdays: Birthday[];
  /** Entity id of the planner's own calendar */
  own_calendar?: string | null;
}

export interface Session {
  user_id: string;
  user_name: string;
  is_admin: boolean;
  member_id: string | null;
  can_manage: boolean;
}

export type Collection =
  | "members"
  | "shopping_items"
  | "shopping_suggestions"
  | "events"
  | "recipes"
  | "meal_plan"
  | "chores"
  | "completions"
  | "rewards"
  | "lunchbox_plans"
  | "lunchbox_items"
  | "birthdays";

export type CollectionItem = Member | ShoppingItem | Suggestion | FamilyEvent | Recipe | PlanEntry | Chore | Completion | Reward | LunchboxPlan | LunchboxItem | Birthday;

export type PlannerEvent =
  | { type: "snapshot"; data: Snapshot; session: Session }
  | { type: "session"; session: Session }
  | { type: "change"; collection: "family"; op: "replace"; item: Family }
  | { type: "change"; collection: Collection; op: "upsert"; key: string; item: CollectionItem }
  | { type: "change"; collection: Collection; op: "delete"; key: string };

export interface HaUser {
  id: string;
  name: string;
}
