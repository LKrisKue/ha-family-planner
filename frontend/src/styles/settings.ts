import { css } from "lit";

/** Settings: every calendar and list in one list, grouped by where it comes from. */
export const settingsStyles = css`
.settings { max-width: 760px; }
.settings-section {
  display: flex;
  flex-direction: column;
  gap: var(--sp-2);
  padding: var(--sp-4);
  border-radius: var(--r-card);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
}
.settings-section h2 { font-size: var(--fs-large); }
.source {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 var(--sp-2);
  margin-top: var(--sp-3);
  font-size: var(--fs-body);
}
.source__label { font-weight: 700; }
.source__account { color: var(--ink-soft); font-weight: 600; font-size: var(--fs-small); overflow-wrap: anywhere; }
.assign-items { list-style: none; margin: 0; padding: 0; }
.assign-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--sp-3);
  min-height: 52px;
  padding: var(--sp-2) 0;
  border-top: 1px solid var(--border);
}
.assign-item__name { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; min-width: 0; font-weight: 600; }
.assign-item__name > span:first-child { overflow-wrap: anywhere; }
.assign-item--off .assign-item__name > span:first-child { color: var(--ink-soft); font-weight: 500; }
.role-select {
  flex: none;
  max-width: 55%;
  min-height: 40px;
  padding: 0 var(--sp-2);
  border-radius: var(--r-field);
  border: var(--stroke) solid var(--border);
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-weight: 600;
  font-size: 0.9375rem;
}
.assign-item--off .role-select { color: var(--ink-soft); font-weight: 500; }
.role-select:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.assign-item--stack { flex-direction: column; align-items: flex-start; gap: var(--sp-2); }
.preview-when { display: flex; flex-wrap: wrap; gap: var(--sp-2); }
.preview-when .role-select { max-width: none; }
.notice-line { color: var(--ink-soft); }
.suggest {
  padding: 0;
  border: 0;
  background: none;
  color: var(--accent);
  font: inherit;
  font-size: var(--fs-small);
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}
.suggest:hover { text-decoration: underline; }
`;
