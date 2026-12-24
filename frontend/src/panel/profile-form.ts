import { html, nothing } from "lit";
import { AVATARS, COLORS } from "../lib/constants.ts";
import type { Translate } from "../shared/i18n.ts";
import type { HaUser, Member, Role } from "../shared/types.ts";

export interface ProfileDraft {
  id?: string;
  name: string;
  avatar: string;
  color: string;
  role: Role;
  user_id: string | null;
}

export const emptyProfile = (): ProfileDraft => ({ name: "", avatar: "🐰", color: "sky", role: "child", user_id: null });

export const draftOf = (m: Member): ProfileDraft => ({
  id: m.id,
  name: m.name,
  avatar: m.avatar,
  color: m.color,
  role: m.role,
  user_id: m.user_id,
});

/**
 * Name, animal and colour – and, for managers, role and linked Home Assistant user.
 * Rendered inside the calling view's shadow root, so its base styles apply.
 */
export function profileFields(
  t: Translate,
  value: ProfileDraft,
  onChange: (next: ProfileDraft) => void,
  options: { users?: HaUser[]; takenUsers?: Set<string>; manage: boolean }
) {
  const set = (patch: Partial<ProfileDraft>) => onChange({ ...value, ...patch });
  const users = options.users ?? [];
  return html`
    <div class="profile-preview"><fp-avatar .member=${value} size="xl"></fp-avatar></div>

    <label class="field">
      <span class="field__label">${t("profile.name")}</span>
      <input
        class="input"
        .value=${value.name}
        maxlength="40"
        autocomplete="given-name"
        @input=${(e: InputEvent) => set({ name: (e.target as HTMLInputElement).value })}
      />
    </label>

    <fieldset class="field">
      <legend class="field__label">${t("profile.avatar")}</legend>
      <div class="avatar-grid">
        ${AVATARS.map(
          (a) => html`<label class="avatar-option">
            <input type="radio" name="avatar" .checked=${value.avatar === a} @change=${() => set({ avatar: a })} aria-label=${a} />
            <span aria-hidden="true">${a}</span>
          </label>`
        )}
      </div>
    </fieldset>

    <fieldset class="field">
      <legend class="field__label">${t("profile.color")}</legend>
      <div class="color-row">
        ${COLORS.map(
          (c) => html`<label class="color-option" style="--member:${c.hex}">
            <input type="radio" name="color" .checked=${value.color === c.id} @change=${() => set({ color: c.id })} aria-label=${c.id} />
            <span aria-hidden="true"></span>
          </label>`
        )}
      </div>
    </fieldset>

    ${options.manage
      ? html`
          <label class="field">
            <span class="field__label">${t("family.user")}</span>
            <select
              class="input"
              @change=${(e: Event) => {
                const userId = (e.target as HTMLSelectElement).value || null;
                set({ user_id: userId, role: userId ? "adult" : value.role });
              }}
            >
              <option value="" ?selected=${!value.user_id}>${t("family.user_none")}</option>
              ${users.map(
                (u) => html`<option
                  value=${u.id}
                  ?selected=${value.user_id === u.id}
                  ?disabled=${options.takenUsers?.has(u.id) && value.user_id !== u.id}
                >
                  ${u.name}
                </option>`
              )}
            </select>
            <span class="help-text">${t("family.user_help")}</span>
          </label>
          ${value.user_id
            ? nothing
            : html`<fieldset class="field">
                <legend class="field__label">${t("profile.role")}</legend>
                <div class="segments">
                  ${(["child", "adult"] as const).map(
                    (r) => html`<label class="segment">
                      <input type="radio" name="role" .checked=${value.role === r} @change=${() => set({ role: r })} />
                      <span>${t(`role.${r}`)}</span>
                    </label>`
                  )}
                </div>
              </fieldset>`}
        `
      : nothing}
  `;
}
