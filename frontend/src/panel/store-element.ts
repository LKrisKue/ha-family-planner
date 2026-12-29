import { LitElement } from "lit";
import { property } from "lit/decorators.js";
import type { Translate } from "../shared/i18n.ts";
import type { PlannerStore } from "../shared/store.ts";

/** Element that redraws whenever something in the store changes. */
export class StoreElement extends LitElement {
  @property({ attribute: false }) store!: PlannerStore;
  @property({ attribute: false }) t!: Translate;

  connectedCallback(): void {
    super.connectedCallback();
    this.store.attach(this);
    this.requestUpdate(); // changes made while the element was not in the document
  }

  /** Opens another part of the planner, e.g. "einstellungen" */
  protected openPage(path: string): void {
    this.dispatchEvent(new CustomEvent("navigate", { detail: path, bubbles: true, composed: true }));
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.store.detach(this);
  }
}
