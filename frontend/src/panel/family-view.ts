import { css, html, nothing } from "lit";
import { state } from "lit/decorators.js";
import { icon, mdiAccountSwitch, mdiDelete, mdiPencil, mdiPlus } from "../shared/icons.ts";
import type { HaUser, Member } from "../shared/types.ts";
import type { FpSheet } from "../components/fp-sheet.ts";
import { base } from "../styles/base.ts";
import { draftOf, emptyProfile, profileFields, type ProfileDraft } from "./profile-form.ts";
import { StoreElement } from "./store-element.ts";

export class FamilyView extends StoreElement {
  @state() private draft?: ProfileDraft;
  @state() private users?: HaUser[];
  @state() private busy = false;
  @state() private renaming = false;
  @state() private familyName = "";

  static styles = [
    base,
    css`
      :host { display: block; }
      .family-head { display: flex; align-items: flex-end; justify-content: space-between; gap: var(--sp-3); padding-top: var(--sp-4); }
      .family-head h1 { font-size: var(--fs-hero); font-weight: 600; }
    `,
  ];

  private roleLabel(m: Member): string {
    if (m.role === "child") return this.t("role.child");
    const user = this.users?.find((u) => u.id === m.user_id);
    if (m.user_id) {
      return user && user.name !== m.name ? this.t("role.adult_linked", { user: user.name }) : this.t("role.adult_account");
    }
    return this.t("role.adult");
  }

  updated(): void {
    // Users are only needed (and only allowed) for managers
    if (this.store.canManage && this.users === undefined) {
      this.users = [];
      this.store.users().then((u) => (this.users = u ?? []), () => {});
    }
  }

  private canEdit(m: Member): boolean {
    return this.store.canManage || m.id === this.store.me?.id;
  }

  private closeSheet(): void {
    this.renderRoot.querySelector<FpSheet>("fp-sheet")?.close();
  }

  private async save(e: Event): Promise<void> {
    e.preventDefault();
    if (!this.draft?.name.trim()) return;
    this.busy = true;
    try {
      await this.store.saveMember({ ...this.draft, name: this.draft.name.trim() });
      this.closeSheet();
    } catch {
      // The store shows the error
    } finally {
      this.busy = false;
    }
  }

  private async deleteProfile(): Promise<void> {
    const draft = this.draft;
    if (!draft?.id || !confirm(this.t("family.delete_confirm", { name: draft.name }))) return;
    try {
      await this.store.deleteMember(draft.id);
      this.closeSheet();
    } catch {
      // The store shows the error
    }
  }

  private async rename(e: Event): Promise<void> {
    e.preventDefault();
    if (!this.familyName.trim()) return;
    try {
      await this.store.saveFamily(this.familyName.trim());
      this.closeSheet();
    } catch {
      // The store shows the error
    }
  }

  private profileSheet() {
    const draft = this.draft;
    if (!draft) return nothing;
    const t = this.t;
    const isNew = !draft.id;
    const manage = this.store.canManage;
    const taken = new Set(this.store.members.map((m) => m.user_id).filter((id): id is string => !!id));
    return html`
      <fp-sheet
        .heading=${t(isNew ? "family.new_profile" : "family.edit_profile")}
        .closeLabel=${t("common.close")}
        @closed=${() => (this.draft = undefined)}
      >
        <form class="stack" @submit=${this.save}>
          ${profileFields(t, draft, (next) => (this.draft = next), { users: this.users, takenUsers: taken, manage })}
          ${this.store.error ? html`<p class="error-text" role="alert">${t("family.error", { message: this.store.error })}</p>` : nothing}
          <button class="btn btn--primary" ?disabled=${!draft.name.trim() || this.busy}>
            ${t(isNew ? "family.create" : "family.save")}
          </button>
          ${!isNew && manage && draft.id !== this.store.me?.id
            ? html`<button type="button" class="btn btn--danger" @click=${this.deleteProfile}>${icon(mdiDelete)} ${t("family.delete")}</button>`
            : nothing}
        </form>
      </fp-sheet>
    `;
  }

  private renameSheet() {
    if (!this.renaming) return nothing;
    const t = this.t;
    return html`
      <fp-sheet .heading=${t("family.rename")} .closeLabel=${t("common.close")} @closed=${() => (this.renaming = false)}>
        <form class="stack" @submit=${this.rename}>
          <label class="field">
            <span class="field__label">${t("family.name")}</span>
            <input class="input" .value=${this.familyName} maxlength="40" @input=${(e: InputEvent) => (this.familyName = (e.target as HTMLInputElement).value)} />
          </label>
          <button class="btn btn--primary" ?disabled=${!this.familyName.trim()}>${t("family.save")}</button>
        </form>
      </fp-sheet>
    `;
  }

  private openSheet(draft: ProfileDraft): void {
    this.store.dismissError();
    this.draft = draft;
  }

  render() {
    const t = this.t;
    const store = this.store;
    return html`
      <div class="stack stack--wide">
        <header class="family-head">
          <h1>${store.data?.family.name}</h1>
          ${store.canManage
            ? html`<button
                type="button"
                class="icon-btn"
                aria-label=${t("family.rename")}
                @click=${() => {
                  this.familyName = store.data?.family.name ?? "";
                  this.renaming = true;
                }}
              >
                ${icon(mdiPencil)}
              </button>`
            : nothing}
        </header>

        <section class="stack">
          <h2 class="section-title">${t("family.members")}</h2>
          <ul class="member-list">
            ${store.members.map(
              (m) => html`<li class="member-row">
                <fp-avatar .member=${m} size="m"></fp-avatar>
                <span class="member-row__text">
                  <strong>${m.name}</strong>
                  <span>${this.roleLabel(m)}</span>
                </span>
                ${this.canEdit(m)
                  ? html`<button type="button" class="icon-btn" aria-label=${`${t("family.edit_profile")}: ${m.name}`} @click=${() => this.openSheet(draftOf(m))}>
                      ${icon(mdiPencil)}
                    </button>`
                  : nothing}
              </li>`
            )}
          </ul>
          ${store.canManage
            ? html`<button type="button" class="btn" @click=${() => this.openSheet(emptyProfile())}>${icon(mdiPlus)} ${t("family.add_profile")}</button>`
            : html`<p class="help-text">${t("family.manage_hint")}</p>`}
          <button type="button" class="btn btn--quiet" @click=${() => this.dispatchEvent(new CustomEvent("switch-profile", { bubbles: true, composed: true }))}>
            ${icon(mdiAccountSwitch)} ${t("family.switch_profile")}
          </button>
        </section>

        <fp-birthday-list .store=${store} .t=${t}></fp-birthday-list>
      </div>
      ${this.profileSheet()} ${this.renameSheet()}
    `;
  }
}
