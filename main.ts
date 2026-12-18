// Lanternfall — The Keeper's Duel: hand-in program (Node 22, stdlib only).
//
// The game itself is the static site in game/ (one self-contained
// index.html, no network requests, keyboard and mouse). You keep the
// last lighthouse on a drowning coast; the Storm Warden rows in nightly
// to snuff your lamp, and both of you fight with cards — flame strikes,
// wave guards, leaf mends, star bends the draw. This program is only
// the courier: it copies game/ and screenshots/ beside this file into
// the grader's /output and writes /output/dossier.json with the vendored
// make.fun library, which is the summary the judge reads.
//
// Run it locally the same way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play the game by opening game/index.html in a desktop browser.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The twelve cards of the duel, kept here as a sanity manifest so a
// broken copy is obvious in the log rather than silent in the dossier.
const CARDS = [
  'Ember Jab (flame, 1): deal 4',
  'Oil Flare (flame, 2): deal 7',
  'Beacon Blast (flame, 3): deal 11',
  'Salt Shield (wave, 1): gain 5 shield',
  'Tide Wall (wave, 2): gain 9 shield',
  'Undertow (wave, 2): deal 3, gain 4 shield',
  'Wick Trim (leaf, 1): restore 4',
  'Dawn Tea (leaf, 2): restore 8',
  'Second Wind (leaf, 2): restore 5, draw 1',
  'Star Chart (star, 1): draw 2',
  'Falling Star (star, 2): deal 5, draw 1',
  'Full Moon (star, 3): gain 6 shield, restore 6',
] as const;

function copyTree(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) {
    throw new Error(`missing ${name}/ beside main.ts — the entry is incomplete`);
  }
  cpSync(from, join(out, name), { recursive: true });
}

if (CARDS.length !== 12) throw new Error('the duel must sail with twelve cards');
// Three cards per suit, or the Warden's habits stop being learnable.
for (const suit of ['flame', 'wave', 'leaf', 'star']) {
  const n = CARDS.filter((c) => c.includes(`(${suit},`)).length;
  if (n !== 3) throw new Error(`suit ${suit} must hold exactly three cards, found ${n}`);
}
mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');

// Caps mirror the scorer's own limits: at most 4 screenshots of 256 KiB,
// a bounded game/ tree, and a dossier text budget the judge will read.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(
    `Lanternfall: game/ + screenshots/ copied to ${out}, ` +
      `dossier.json written (${dossier.length} bytes), ` +
      `${CARDS.length} cards aboard.`,
  );
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
