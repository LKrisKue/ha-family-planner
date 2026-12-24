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

export type Collection = "members" | "shopping_items" | "shopping_suggestions" | "events" | "recipes" | "meal_plan";

export type PlannerEvent =
  | { type: "snapshot"; data: Snapshot; session: Session }
  | { type: "session"; session: Session }
  | { type: "change"; collection: "family"; op: "replace"; item: Family }
  | { type: "change"; collection: Collection; op: "upsert"; key: string; item: Member | ShoppingItem | Suggestion | FamilyEvent | Recipe | PlanEntry }
  | { type: "change"; collection: Collection; op: "delete"; key: string };

export interface HaUser {
  id: string;
  name: string;
}
