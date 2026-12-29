// Aurora Curling packaging step.
//
// The playable build already lives in game/ as plain browser files. This
// script only stages that folder plus screenshots/ into the grader output
// directory, then asks the vendored make.fun helper to summarise the staged
// entry as dossier.json. Locally, MAKEFUN_OUTPUT_DIR can point somewhere
// writable; in the grading container the destination is /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const stagingDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// Limits for this bounty. Passing the same ceilings the scorer applies means
// an oversized entry fails here, during a local run, instead of after upload.
const entryLimits: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1_000,
};

function stageFolder(name: 'game' | 'screenshots'): void {
  const from = join(repoRoot, name);
  const to = join(stagingDir, name);
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) {
    cpSync(from, to, { recursive: true });
  }
}

function packageEntry(): void {
  mkdirSync(stagingDir, { recursive: true });
  stageFolder('game');
  stageFolder('screenshots');

  const dossier = buildDossier(stagingDir, entryLimits);
  writeFileSync(join(stagingDir, 'dossier.json'), dossier);
}

try {
  packageEntry();
} catch (error) {
  if (error instanceof DossierError) {
    const cap = error.limit ? ` [${error.limit}]` : '';
    console.error(`Aurora Curling was not packaged${cap}: ${error.message}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
