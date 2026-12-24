/* Builds the panel into custom_components/family_planner/frontend/.
 * The results belong in the repository: the Marketplace (HACS) downloads them unchanged.
 * The version comes from manifest.json. */
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const component = "../custom_components/family_planner";
const { version } = JSON.parse(readFileSync(here(`${component}/manifest.json`), "utf8"));

// Fonts (latin subset) next to the script, loaded relative to it
const fonts = {
  "manrope-600.woff2": "@fontsource/manrope/files/manrope-latin-600-normal.woff2",
  "manrope-700.woff2": "@fontsource/manrope/files/manrope-latin-700-normal.woff2",
  "manrope-800.woff2": "@fontsource/manrope/files/manrope-latin-800-normal.woff2",
  "atkinson-400.woff2": "@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-400-normal.woff2",
  "atkinson-700.woff2": "@fontsource/atkinson-hyperlegible/files/atkinson-hyperlegible-latin-700-normal.woff2",
};
mkdirSync(here(`${component}/frontend/fonts`), { recursive: true });
for (const [target, source] of Object.entries(fonts)) {
  copyFileSync(here(`node_modules/${source}`), here(`${component}/frontend/fonts/${target}`));
}

const options = {
  absWorkingDir: here("."),
  entryPoints: { "family-planner-panel": "src/panel/index.ts" },
  outdir: here(`${component}/frontend`),
  bundle: true,
  format: "esm",
  target: "es2021",
  minify: true,
  charset: "utf8",
  legalComments: "eof",
  define: { __VERSION__: JSON.stringify(version) },
  banner: { js: "/* Automatisch gebaut aus frontend/src – nicht von Hand ändern. */" },
  logLevel: "info",
};

if (process.argv.includes("--watch")) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
} else {
  await esbuild.build(options);
}
