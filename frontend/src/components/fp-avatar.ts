import { LitElement, css, html, nothing } from "lit";
import { property } from "lit/decorators.js";
import { colorHex } from "../lib/constants.ts";
import type { Member } from "../shared/types.ts";

/** The "sticker": animal on the member colour. Sizes: xs, s, m, l, xl. */
export class FpAvatar extends LitElement {
  @property({ attribute: false }) member?: Pick<Member, "avatar" | "color">;
  @property({ reflect: true }) size: "xs" | "s" | "m" | "l" | "xl" = "m";
  @property({ type: Boolean, reflect: true }) active = false;

  static styles = css`
    :host {
      --size: 52px;
      display: inline-grid;
      place-items: center;
      flex: none;
      width: var(--size);
      height: var(--size);
      border-radius: 50%;
      background: var(--member);
      box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.06);
    }
    :host([size="xs"]) { --size: 30px; }
    :host([size="s"]) { --size: 40px; }
    :host([size="l"]) { --size: 76px; }
    :host([size="xl"]) { --size: 108px; }
    :host([active]) { outline: 3px solid var(--accent); outline-offset: 3px; }
    span { font-size: calc(var(--size) * 0.56); line-height: 1; }
  `;

  render() {
    if (!this.member) return nothing;
    this.style.setProperty("--member", colorHex(this.member.color));
    return html`<span aria-hidden="true">${this.member.avatar}</span>`;
  }
}
