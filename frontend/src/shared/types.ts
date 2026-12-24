/** The part of Home Assistant's frontend object that the panel uses. */
export interface HomeAssistant {
  language: string;
  locale?: { language: string };
  themes?: { darkMode?: boolean };
  user?: { id: string; name: string; is_admin: boolean };
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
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

export interface Family {
  name: string;
}

export interface Snapshot {
  family: Family;
  members: Member[];
  shopping_items: ShoppingItem[];
  shopping_suggestions: Suggestion[];
}

export interface Session {
  user_id: string;
  user_name: string;
  is_admin: boolean;
  member_id: string | null;
  can_manage: boolean;
}

export type Collection = "members" | "shopping_items" | "shopping_suggestions";

export type PlannerEvent =
  | { type: "snapshot"; data: Snapshot; session: Session }
  | { type: "session"; session: Session }
  | { type: "change"; collection: "family"; op: "replace"; item: Family }
  | { type: "change"; collection: Collection; op: "upsert"; key: string; item: Member | ShoppingItem | Suggestion }
  | { type: "change"; collection: Collection; op: "delete"; key: string };

export interface HaUser {
  id: string;
  name: string;
}
