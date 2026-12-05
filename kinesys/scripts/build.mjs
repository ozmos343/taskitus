// Build the playground client for Vercel.
//
// esbuild bundles src/main.tsx (React + the prim engine + the 20-song
// catalog) to playground/assets/index-<hash>.js. The theme.css import is
// dropped from the JS bundle (--loader:.css=empty) and compiled
// separately by the Tailwind v4 CLI to playground/assets/index-<hash>.css.
// playground/index.html is written with absolute asset paths from the
// site root (/playground/assets/...) — relative paths 404 at the
// no-trailing-slash /playground URL.
//
// No Google Fonts anywhere: the stylesheet is system stacks only, same
// as the original space.

import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "playground", "assets");

rmSync(join(root, "playground"), { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const run = (cmd) => execSync(cmd, { cwd: root, stdio: "inherit" });

// JS bundle (hashed name via --entry-names).
run(
  "node_modules/.bin/esbuild src/main.tsx --bundle --minify --format=esm " +
    "--outdir=playground/assets --entry-names=index-[hash] --loader:.css=empty",
);

// CSS via the Tailwind v4 CLI, then hashed by content.
run("node_modules/.bin/tailwindcss -i src/theme.css -o playground/assets/index.css --minify");
const css = readFileSync(join(outDir, "index.css"));
const cssHash = createHash("sha256").update(css).digest("hex").slice(0, 10);
renameSync(join(outDir, "index.css"), join(outDir, `index-${cssHash}.css`));

// Find the hashed JS name esbuild produced.
import { readdirSync } from "node:fs";
const jsFile = readdirSync(outDir).find((f) => /^index-[0-9A-Za-z]+\.js$/.test(f));
if (!jsFile) throw new Error("esbuild produced no index-<hash>.js");
const cssFile = `index-${cssHash}.css`;

writeFileSync(
  join(root, "playground", "index.html"),
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no" />
    <meta name="color-scheme" content="light dark" />
    <link rel="icon" href="data:," />
    <title>Prims Playground</title>
    <link rel="stylesheet" href="/playground/assets/${cssFile}" />
  </head>
  <body>
    <div data-generated-space-root=""></div>
    <script type="module" src="/playground/assets/${jsFile}"></script>
  </body>
</html>
`,
);

console.log(`built playground: /playground/assets/${jsFile}, /playground/assets/${cssFile}`);
