import { css, html, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import type { FpSheet } from "../components/fp-sheet.ts";
import { dueFields } from "../lib/reminders.ts";
import { icon, mdiDelete } from "../shared/icons.ts";
import { base } from "../styles/base.ts";
import { StoreElement } from "./store-element.ts";

/** A new reminder, or one to change, move to another list or delete. Fires "closed". */
export class ReminderSheet extends StoreElement {
  /** The list and item when changing one */
  @property({ attribute: false }) entityId: string | null = null;
  @property({ attribute: false }) uid: string | null = null;
  /** Whose lists to offer (null = all) */
  @property({ attribute: false }) memberId: string | null = null;

  @state() private summary = "";
  @state() private list = "";
  @state() private day = "";
  @state() private time = "";
  @state() private busy = false;
  @state() private failed = false;

  static styles = [base, css`:host { display: contents; }`];

  connectedCallback(): void {
    super.connectedCallback();
    const lists = this.store.reminderListsFor(this.memberId);
    const item = this.entityId && this.uid ? this.store.reminderItem(this.entityId, this.uid) : undefined;
    // New: the person's own list first, else the family's
    this.list = this.entityId ?? (lists.find((l) => l.memberId === this.memberId && this.memberId) ?? lists[0])?.entityId ?? "";
    this.summary = item?.summary ?? "";
    if (item?.due) {
      this.day = item.due.slice(0, 10);
      if (item.due.length > 10) {
        const at = new Date(item.due);
        this.time = `${String(at.getHours()).padStart(2, "0")}:${String(at.getMinutes()).padStart(2, "0")}`;
      }
    }
  }

  private close(): void {
    this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    const summary = this.summary.trim();
    if (!summary || !this.list) return;
    const due = dueFields(this.day, this.time);
    this.busy = true;
    this.failed = false;
    try {
      if (!this.entityId || !this.uid) await this.store.addReminder(this.list, summary, due);
      else if (this.list !== this.entityId) await this.store.moveReminder(this.entityId, this.uid, this.list, summary, due);
      else await this.store.updateReminder(this.entityId, this.uid, summary, due);
      this.close();
    } catch {
      this.failed = true;
    } finally {
      this.busy = false;
    }
  }

  private async deleteEntry(): Promise<void> {
    if (!this.entityId || !this.uid) return;
    if (!confirm(this.t("reminders.delete_confirm", { title: this.summary }))) return;
    try {
      await this.store.deleteReminder(this.entityId, this.uid);
      this.close();
    } catch {
      this.failed = true;
    }
  }

  private input = (setter: (v: string) => void) => (e: Event) => setter((e.target as HTMLInputElement).value);

  render() {
    const { store, t } = this;
    const lists = store.reminderListsFor(this.memberId);
    // A list that is not offered for this person (changing from "Alle") still has to be there
    if (this.entityId && !lists.some((l) => l.entityId === this.entityId)) lists.push(...store.reminderListsFor(null).filter((l) => l.entityId === this.entityId));
    const owner = (id: string | null) => (id ? store.member(id)?.name ?? "" : t("settings.everyone"));
    return html`<fp-sheet .heading=${t(this.uid ? "reminders.edit" : "reminders.new")} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${this.save}>
        <label class="field">
          <span class="field__label">${t("reminders.field.title")}</span>
          <input class="input" required maxlength="255" .value=${this.summary} placeholder=${t("reminders.field.title_example")} @input=${this.input((v) => (this.summary = v))} />
        </label>
        <div class="field-row field-row--even">
          <label class="field">
            <span class="field__label">${t("reminders.field.day")}</span>
            <input class="input" type="date" .value=${this.day} @input=${this.input((v) => (this.day = v))} />
          </label>
          <label class="field">
            <span class="field__label">${t("reminders.field.time")}</span>
            <input class="input" type="time" step="300" ?disabled=${!this.day} .value=${this.time} @input=${this.input((v) => (this.time = v))} />
          </label>
        </div>
        <label class="field">
          <span class="field__label">${t("reminders.field.list")}</span>
          <select class="input" @change=${(e: Event) => (this.list = (e.target as HTMLSelectElement).value)}>
            ${lists.map((l) => html`<option value=${l.entityId} ?selected=${this.list === l.entityId}>${l.name} · ${owner(l.memberId)}</option>`)}
          </select>
          ${this.uid && this.list !== this.entityId ? html`<span class="help-text">${t("reminders.field.moves")}</span>` : nothing}
        </label>
        ${this.failed ? html`<p class="error-text" role="alert">${t("reminders.failed")}</p>` : nothing}
        <button class="btn btn--primary" ?disabled=${this.busy || !this.summary.trim() || !this.list}>${t("reminders.save")}</button>
        ${this.uid ? html`<button type="button" class="btn btn--danger" @click=${this.deleteEntry}>${icon(mdiDelete)} ${t("reminders.delete")}</button>` : nothing}
      </form>
    </fp-sheet>`;
  }
}
