import { css, html } from "lit";
import { state } from "lit/decorators.js";
import type { FpSheet } from "../components/fp-sheet.ts";
import type { SyncTargets } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { StoreElement } from "./store-element.ts";

const NONE = "";

/** Whose chores of the next 7 days go into which to-do list (e.g. their iOS reminders). */
export class ChoreListsSheet extends StoreElement {
  @state() private targets?: SyncTargets;
  /** member id → entity id ("" = none) */
  @state() private choice: Record<string, string> = {};
  @state() private busy = false;
  @state() private problem?: string;

  static styles = [
    base,
    calendarStyles,
    css`
      :host { display: contents; }
      .list-row { display: grid; grid-template-columns: auto minmax(0, 1fr) minmax(0, 1.4fr); align-items: center; gap: var(--sp-3); }
      .list-row select { min-height: 44px; min-width: 0; padding: 0 var(--sp-2); border-radius: var(--r-field); border: var(--stroke) solid var(--border); background: var(--surface); color: var(--ink); font: inherit; }
    `,
  ];

  connectedCallback(): void {
    super.connectedCallback();
    this.choice = Object.fromEntries((this.store.data?.family.chore_lists ?? []).map((l) => [l.member_id, l.entity_id]));
    this.store
      .syncTargets()
      .then((targets) => (this.targets = targets))
      .catch(() => {});
  }

  private shortName(name: string): string {
    return name.replace(/^\S+@\S+\s+/, "");
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    this.busy = true;
    this.problem = undefined;
    try {
      const lists = Object.entries(this.choice)
        .filter(([, entity]) => entity)
        .map(([member_id, entity_id]) => ({ member_id, entity_id }));
      const answer = await this.store.setChoreLists(lists);
      const errors = Object.values(answer?.errors ?? {});
      if (errors.length) this.problem = this.t("chores.lists.failed", { error: errors[0] });
      else this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  render() {
    const t = this.t;
    const lists = (this.targets?.lists ?? []).filter((l) => l.integration !== "bring" && l.entity_id !== this.store.data?.family.shopping_sync);
    return html`<fp-sheet .heading=${t("chores.lists.title")} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${this.save}>
        <p class="help-text">${t("chores.lists.help")}</p>
        ${!this.targets
          ? html`<p class="help-text">${t("common.loading")}</p>`
          : this.store.members.map(
              (m) => html`<label class="list-row">
                <fp-avatar .member=${m} size="xs"></fp-avatar>
                <span>${m.name}</span>
                <select @change=${(e: Event) => (this.choice = { ...this.choice, [m.id]: (e.target as HTMLSelectElement).value })}>
                  <option value=${NONE} ?selected=${!this.choice[m.id]}>${t("chores.lists.none")}</option>
                  ${lists.map((l) => html`<option value=${l.entity_id} ?selected=${this.choice[m.id] === l.entity_id}>${this.shortName(l.name)}</option>`)}
                </select>
              </label>`
            )}
        ${this.problem ? html`<p class="error-text" role="alert">${this.problem}</p>` : ""}
        <button class="btn btn--primary" ?disabled=${this.busy || !this.targets}>${t(this.busy ? "chores.lists.busy" : "chores.lists.save")}</button>
      </form>
    </fp-sheet>`;
  }
}
