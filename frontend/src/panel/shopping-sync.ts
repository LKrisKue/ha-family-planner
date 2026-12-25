import { css, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import type { FpSheet } from "../components/fp-sheet.ts";
import type { SyncTargets } from "../shared/types.ts";
import { base } from "../styles/base.ts";
import { calendarStyles } from "../styles/calendar.ts";
import { StoreElement } from "./store-element.ts";

const OFF = "";

/** Choose the to-do list (Bring! or another) the shopping list is kept in step with. */
export class ShoppingSyncSheet extends StoreElement {
  @state() private targets?: SyncTargets;
  @state() private choice = OFF;
  @state() private busy = false;
  @state() private result?: string;

  static styles = [base, calendarStyles, css`:host { display: contents; } .sync-list { display: flex; flex-direction: column; gap: var(--sp-2); }`];

  connectedCallback(): void {
    super.connectedCallback();
    this.store
      .syncTargets()
      .then((targets) => {
        this.targets = targets;
        this.choice = targets?.current ?? OFF;
      })
      .catch(() => {});
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    this.busy = true;
    try {
      const answer = await this.store.setShoppingSync(this.choice || null);
      if (answer?.error) this.result = this.t("shopping.sync.failed", { error: answer.error });
      else this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  render() {
    const t = this.t;
    const targets = this.targets;
    const option = (value: string, label: string, hint?: string) => html`<label class="check-row">
      <input type="radio" name="sync" .checked=${this.choice === value} @change=${() => (this.choice = value)} />
      <span>${label}${hint ? html` <span class="help-text">· ${hint}</span>` : nothing}</span>
    </label>`;
    return html`<fp-sheet .heading=${t("shopping.sync.title")} .closeLabel=${t("common.close")}>
      <form class="stack" @submit=${this.save}>
        <p class="help-text">${t("shopping.sync.help")}</p>
        ${!targets
          ? html`<p class="help-text">${t("common.loading")}</p>`
          : html`<div class="sync-list" role="radiogroup" aria-label=${t("shopping.sync.title")}>
              ${option(OFF, t("shopping.sync.off"))}
              ${targets.lists.map((l) => option(l.entity_id, l.name, l.integration === "bring" ? "Bring!" : undefined))}
            </div>
            ${targets.lists.length === 0 ? html`<p class="help-text">${t("shopping.sync.none")}</p>` : nothing}
            ${targets.error ? html`<p class="error-text">${t("shopping.sync.failed", { error: targets.error })}</p>` : nothing}`}
        ${this.result ? html`<p class="error-text" role="alert">${this.result}</p>` : nothing}
        <p class="help-text">${t("shopping.sync.note")}</p>
        <button class="btn btn--primary" ?disabled=${!targets || this.busy || this.choice === (targets.current ?? OFF)}>
          ${t(this.busy ? "shopping.sync.busy" : "shopping.sync.save")}
        </button>
      </form>
    </fp-sheet>`;
  }
}
