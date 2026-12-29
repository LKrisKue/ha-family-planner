import { css } from "lit";

/** Settings: one card per person and one for the family, with what belongs to them. */
export const settingsStyles = css`
.settings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: var(--sp-4);
  align-items: start;
}
.owner-card {
  display: flex;
  flex-direction: column;
  gap: var(--sp-3);
  padding: var(--sp-4);
  border-radius: var(--r-card);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.owner-card--family { border-top: 4px solid var(--accent); }
.owner-card__head { display: flex; align-items: center; gap: var(--sp-3); }
.owner-card__head h2 { font-size: var(--fs-large); }
.owner-card__who { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.owner-card__who span { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
.owner-card__family-icon {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--surface-2);
  font-size: 22px;
}
.assign-list { display: flex; flex-direction: column; margin: 0; }
.assign-row {
  display: grid;
  grid-template-columns: 26px minmax(0, 1fr);
  gap: 2px var(--sp-2);
  padding: var(--sp-2) 0;
  border-top: 1px solid var(--border);
}
.assign-row dt { grid-row: span 2; font-size: 18px; line-height: 1.4; }
.assign-row dd { margin: 0; }
.assign-row__label { color: var(--ink-soft); font-size: var(--fs-small); font-weight: 700; }
.assign-row__value { display: flex; flex-wrap: wrap; gap: 4px var(--sp-2); align-items: center; }
.assign-row__empty { color: var(--ink-soft); }
.tag {
  display: inline-block;
  max-width: 100%;
  padding: 2px var(--sp-2);
  border-radius: var(--r-pill);
  background: var(--surface-2);
  font-weight: 600;
  font-size: 0.9375rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.assign-row--action { grid-template-columns: 26px minmax(0, 1fr) auto; align-items: center; }
.assign-row--action dt { grid-row: auto; }
.owner-card__edit { align-self: flex-start; }
.unused { display: flex; flex-direction: column; gap: var(--sp-2); }
.unused h2 { font-size: var(--fs-large); }
.pick-group { display: flex; flex-direction: column; }
.pick-group h3 { font-size: var(--fs-body); padding-bottom: var(--sp-1); }
.pick-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 2px var(--sp-3);
  align-items: center;
  padding: var(--sp-2) 0;
  border-top: 1px solid var(--border);
}
.pick-row input[type="checkbox"] { width: 22px; height: 22px; accent-color: var(--accent); }
.pick-row__name { font-weight: 600; overflow-wrap: anywhere; }
.pick-row__hint { grid-column: 2; color: var(--ink-soft); font-size: var(--fs-small); font-weight: 600; }
.pick-row__opts { grid-column: 2; }
.pick-row__opts .check-row { min-height: 36px; font-weight: 500; }
.pick-select { min-height: 44px; padding: 0 var(--sp-2); border-radius: var(--r-field); border: var(--stroke) solid var(--border); background: var(--surface); color: var(--ink); font: inherit; }
`;
