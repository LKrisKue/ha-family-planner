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

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.store.detach(this);
  }
}
