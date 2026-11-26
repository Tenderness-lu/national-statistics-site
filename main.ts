// Japan in Numbers — the hand-in program (Node 22, standard library only).
//
// The site itself is the plain static files in app/ next to this file:
// index.html plus its stylesheets and scripts, no build step, nothing loaded
// over the network. This program copies app/ and screenshots/ from beside
// this file into /output and writes /output/dossier.json — the summary the
// judge reads (the screenshots, the first load's files and bytes, and the
// site's source) — using the vendored make.fun library, which the scorer
// requires to be the kit's copy unchanged.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// The program runs twice and both runs must write the same bytes; it writes
// nothing but the copy and the dossier, so they do.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(join(here, "app")) || !existsSync(join(here, "app", "index.html"))) {
  throw new Error("app/index.html is missing next to main.ts — nothing to hand in");
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's caps, from the kit: at most 4 screenshots of 256 KiB each,
// app/ at most 993 files and directories and 16 MiB, dossier text at most
// 160 KiB (163840 bytes). buildDossier refuses anything past those limits.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
