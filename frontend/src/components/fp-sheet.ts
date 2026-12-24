import { LitElement, css, html } from "lit";
import { property, query } from "lit/decorators.js";
import { base } from "../styles/base.ts";
import { icon, mdiClose } from "../shared/icons.ts";

/**
 * Bottom sheet built on <dialog>: focus trap, Escape and inert background for free.
 * Opens when connected; fires "closed" when the user closes it.
 */
export class FpSheet extends LitElement {
  @property() heading = "";
  @property({ attribute: "close-label" }) closeLabel = "Schließen";
  @query("dialog") private dialog!: HTMLDialogElement;

  static styles = [
    base,
    css`
      .sheet {
        width: min(100%, 560px);
        max-width: 100%;
        max-height: 92dvh;
        margin: auto auto 0;
        padding: 0;
        border: var(--stroke) solid var(--border);
        border-bottom: 0;
        border-radius: 24px 24px 0 0;
        background: var(--surface);
        color: var(--ink);
      }
      .sheet::backdrop { background: rgb(0 0 0 / 0.4); }
      .sheet[open] { animation: sheet-in 220ms cubic-bezier(0.2, 0.9, 0.3, 1.1); }
      .body {
        display: flex;
        flex-direction: column;
        gap: var(--sp-4);
        padding: var(--sp-5) var(--sp-4) calc(env(safe-area-inset-bottom) + var(--sp-5));
      }
      .head { display: flex; align-items: center; justify-content: space-between; gap: var(--sp-3); }
      .head h2 { font-size: var(--fs-title); font-weight: 600; }
      @media (min-width: 600px) {
        .sheet { margin: auto; border-bottom: var(--stroke) solid var(--border); border-radius: 24px; }
      }
    `,
  ];

  firstUpdated(): void {
    this.dialog.showModal();
  }

  close(): void {
    if (this.dialog.open) this.dialog.close();
  }

  private onClose = () => this.dispatchEvent(new CustomEvent("closed", { bubbles: true, composed: true }));

  private onClick = (e: MouseEvent) => {
    if (e.target === this.dialog) this.close();
  };

  render() {
    return html`
      <dialog class="sheet" aria-label=${this.heading} @close=${this.onClose} @click=${this.onClick}>
        <div class="body">
          <div class="head">
            <h2>${this.heading}</h2>
            <button type="button" class="icon-btn" @click=${() => this.close()} aria-label=${this.closeLabel}>
              ${icon(mdiClose)}
            </button>
          </div>
          <slot></slot>
        </div>
      </dialog>
    `;
  }
}
