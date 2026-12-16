// Moonlight Observatory: a seven-difference game, handed in as plain static files.
//
// game/ holds the page and its one ES module (index.html, src/main.js); the browser draws both
// hilltops on a canvas and needs nothing from the network. This program only packages that folder
// and the real browser captures under screenshots/ into the grader's /output, then writes
// dossier.json there with the vendored make.fun library, which reads the tree and lists every
// source file with its bytes and hash.
//
// Run it outside the grader with an output folder of your own:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// and serve the game locally with any static server, for example `npx --yes serve game`.

import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, mkdtempSync, cpSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';

// The caps this competition's gate takes: 160 KiB of dossier text, at most four captures of 256 KiB
// apiece, and a game tree of at most 993 entries, 48 MiB and 1000-byte paths.
const limits: DossierCaps = {
  text_max_bytes: 160 * 1024,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

/** Every path under `dir`, itself included, in name order so two runs list the same tree. */
function walk(dir: string): string[] {
  const found: string[] = [dir];
  for (const name of readdirSync(dir).sort()) {
    const path = join(dir, name);
    found.push(...(statSync(path).isDirectory() ? walk(path) : [path]));
  }
  return found;
}

/** Copy game/ and screenshots/ beside this file to the output folder, replacing what was there. */
function handOver(): void {
  mkdirSync(output, { recursive: true });
  for (const dir of ['game', 'screenshots']) {
    const from = join(root, dir);
    if (!existsSync(from)) continue;
    const into = join(output, dir);
    rmSync(into, { recursive: true, force: true });
    cpSync(from, into, { recursive: true });
  }
}

/** Look over the handed-in tree before the library does, so a run explains a cap it breaks. */
function inspect(): string[] {
  const problems: string[] = [];
  const index = join(root, 'game', 'index.html');
  if (!existsSync(index)) problems.push('game/index.html is missing: the page a browser opens must sit at game/index.html');
  const shots = join(root, 'screenshots');
  const images = existsSync(shots)
    ? readdirSync(shots).filter((name) => !name.startsWith('.') && statSync(join(shots, name)).isFile()).sort()
    : [];
  if (images.length < 3) problems.push(`screenshots/ holds ${images.length} image(s); the gate wants at least 3`);
  if (images.length > 4) problems.push(`screenshots/ holds ${images.length} images; the gate takes at most 4`);
  for (const name of images) {
    const bytes = statSync(join(shots, name)).size;
    if (bytes > 256 * 1024) problems.push(`screenshots/${name} is ${bytes} bytes, past the 262144-byte cap`);
    const head = readFileSync(join(shots, name)).subarray(0, 3);
    const png = head.length === 3 && head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e;
    const jpeg = head.length === 3 && head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
    if (!png && !jpeg) problems.push(`screenshots/${name} is neither PNG nor JPEG`);
  }
  return problems;
}

handOver();

const complaints = inspect();
if (complaints.length > 0) {
  console.error('main.ts: the entry cannot be handed in as it stands:');
  for (const line of complaints) console.error(`  ${line}`);
  process.exitCode = 1;
} else {
  try {
    const dossier = buildDossier(output, limits);
    writeFileSync(join(output, 'dossier.json'), dossier);
    const listed = walk(join(output, 'game'));
    console.error(`main.ts: wrote ${dossier.byteLength} bytes of dossier for ${listed.length} game entries`);
    console.error(`main.ts: output in ${output} (${relative(process.cwd(), output) || '.'})`);
  } catch (error) {
    if (!(error instanceof DossierError)) throw error;
    console.error(`main.ts: the library refused this entry: ${error.message}`);
    process.exitCode = 1;
  }
}

// Keep the temporary-folder helper above honest: it is only used by the smoke run below.
export const smoke = (): string => mkdtempSync(join(tmpdir(), 'moonlight-'));