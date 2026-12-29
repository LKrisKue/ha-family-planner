import { css, html } from "lit";
import { state } from "lit/decorators.js";
import type { FpSheet } from "../components/fp-sheet.ts";
import type { SyncTargets } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { StoreElement } from "./store-element.ts";

const HIDDEN = "-";
const EVERYONE = "";

/** Which to-do lists (iOS reminders via iCloud and others) the start page shows, and for whom. */
export class ReminderSettings extends StoreElement {
  @state() private targets?: SyncTargets;
  /** entity_id → member id, EVERYONE or HIDDEN */
  @state() private choice: Record<string, string> = {};
  @state() private busy = false;

  static styles = [
    base,
    calendarStyles,
    css`
      :host { display: contents; }
      .list-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: var(--sp-3); }
      .list-row span { overflow: hidden; text-overflow: ellipsis; }
      .list-row select { min-height: 44px; padding: 0 var(--sp-2); border-radius: var(--r-field); border: var(--stroke) solid var(--border); background: var(--surface); color: var(--ink); font: inherit; }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    const current = Object.fromEntries(this.store.reminderLists.map((l) => [l.entity_id, l.member_id ?? EVERYONE]));
    this.store
      .syncTargets()
      .then((targets) => {
        this.targets = targets;
        // The shopping list's partner (e.g. Bring!) is not a reminder list
        this.choice = Object.fromEntries((targets?.lists ?? []).map((l) => [l.entity_id, current[l.entity_id] ?? HIDDEN]));
      })
      .catch(() => {});
  }

  /** "kris@icloud.com Erinnerungen" → "Erinnerungen": the account name only gets in the way */
  private shortName(name: string): string {
    return name.replace(/^\S+@\S+\s+/, "");
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    this.busy = true;
    try {
      const lists = Object.entries(this.choice)
        .filter(([, v]) => v !== HIDDEN)
        .map(([entity_id, v]) => ({ entity_id, member_id: v || null }));
      await this.store.setReminderLists(lists);
      this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  render() {
    const t = this.t;
    const lists = (this.targets?.lists ?? []).filter((l) => l.integration !== "bring" && l.entity_id !== this.store.data?.family.shopping_sync);
    return html`<fp-sheet .heading=${t("reminders.settings")} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${this.save}>
        <p class="help-text">${t("reminders.settings_help")}</p>
        ${!this.targets
          ? html`<p class="help-text">${t("common.loading")}</p>`
          : lists.length === 0
            ? html`<p class="help-text">${t("reminders.no_lists")}</p>`
            : lists.map(
                (l) => html`<label class="list-row">
                  <span>${this.shortName(l.name)}</span>
                  <select @change=${(e: Event) => (this.choice = { ...this.choice, [l.entity_id]: (e.target as HTMLSelectElement).value })}>
                    <option value=${HIDDEN} ?selected=${this.choice[l.entity_id] === HIDDEN}>${t("reminders.hidden")}</option>
                    <option value=${EVERYONE} ?selected=${this.choice[l.entity_id] === EVERYONE}>${t("reminders.everyone")}</option>
                    ${this.store.members.map((m) => html`<option value=${m.id} ?selected=${this.choice[l.entity_id] === m.id}>${m.name}</option>`)}
                  </select>
                </label>`
              )}
        <button class="btn btn--primary" ?disabled=${this.busy || !this.targets}>${t("reminders.save")}</button>
      </form>
    </fp-sheet>`;
  }
}
