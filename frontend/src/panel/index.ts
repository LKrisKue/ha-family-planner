import { FpAvatar } from "../components/fp-avatar.ts";
import { FpSheet } from "../components/fp-sheet.ts";
import { define, logVersion } from "../shared/define.ts";
import { FamilyPlannerPanel } from "./family-planner-panel.ts";
import { FamilyView } from "./family-view.ts";
import { ShoppingView } from "./shopping-view.ts";

define("fp-avatar", FpAvatar);
define("fp-sheet", FpSheet);
define("fp-shopping-view", ShoppingView);
define("fp-family-view", FamilyView);
define("family-planner-panel", FamilyPlannerPanel);
logVersion("FAMILIENPLANER");
