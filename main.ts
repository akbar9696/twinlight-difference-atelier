// Twinlight Difference Atelier — make.fun entry hand-in (Node 22+, stdlib only).
// The playable game is the static site in game/ (open game/index.html in a
// desktop browser; it runs offline). This program copies game/ and
// screenshots/ beside it into the output directory and writes dossier.json
// with the vendored make.fun library, under the same caps the scorer uses.
// Outside the grader, point MAKEFUN_OUTPUT_DIR at a folder to test locally:
//   MAKEFUN_OUTPUT_DIR=/tmp/spot-out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntryToOutput(): void {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(here, 'game'), join(outputDir, 'game'), { recursive: true });
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  if (existsSync(join(here, 'screenshots'))) {
    cpSync(join(here, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
  }
}

function writeDossier(): void {
  try {
    writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
    console.log('twinlight-difference-atelier: hand-in ready in ' + outputDir +
      ' (game/, screenshots/, dossier.json)');
  } catch (err) {
    if (err instanceof DossierError) {
      console.error('twinlight-difference-atelier: dossier refused: ' + err.message);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
}

copyEntryToOutput();
writeDossier();
