import { FpAvatar } from "../components/fp-avatar.ts";
import { FpSheet } from "../components/fp-sheet.ts";
import { define, logVersion } from "../shared/define.ts";
import { FamilyPlannerPanel } from "./family-planner-panel.ts";
import { FamilyView } from "./family-view.ts";
import { ShoppingView } from "./shopping-view.ts";

/** The panel's fonts ship with the integration; @font-face only works in the document, not in shadow roots. */
function loadFonts(): void {
  if (document.getElementById("family-planner-fonts")) return;
  const base = new URL("./fonts/", import.meta.url).href;
  const face = (family: string, weight: number, file: string) =>
    `@font-face{font-family:"${family}";font-style:normal;font-weight:${weight};font-display:swap;src:url("${base}${file}") format("woff2");}`;
  const style = document.createElement("style");
  style.id = "family-planner-fonts";
  style.textContent = [
    face("Manrope", 600, "manrope-600.woff2"),
    face("Manrope", 700, "manrope-700.woff2"),
    face("Manrope", 800, "manrope-800.woff2"),
    face("Atkinson Hyperlegible", 400, "atkinson-400.woff2"),
    face("Atkinson Hyperlegible", 700, "atkinson-700.woff2"),
  ].join("");
  document.head.append(style);
}

loadFonts();
define("fp-avatar", FpAvatar);
define("fp-sheet", FpSheet);
define("fp-shopping-view", ShoppingView);
define("fp-family-view", FamilyView);
define("family-planner-panel", FamilyPlannerPanel);
logVersion("FAMILIENPLANER");
