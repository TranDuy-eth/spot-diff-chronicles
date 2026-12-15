// Package the static game and its browser captures using the scorer's canonical dossier builder.
import { copyFileSync, cpSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, realpathSync, renameSync, rmSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repository = fileURLToPath(new URL('.', import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Repeated builds replace the contents of the two submission directories. Work one entry
// at a time so old starter files cannot survive a build and links are never traversed.
function removeEntry(path: string): void {
  if (lstatSync(path).isDirectory()) {
    for (const name of readdirSync(path)) removeEntry(join(path, name));
    rmdirSync(path);
  } else {
    unlinkSync(path);
  }
}

function publishTree(source: string, destination: string): void {
  const current = lstatSync(destination, { throwIfNoEntry: false });
  if (current && !current.isDirectory()) removeEntry(destination);
  mkdirSync(destination, { recursive: true });
  const entries = readdirSync(source, { withFileTypes: true });
  const expected = new Set(entries.map(entry => entry.name));
  for (const name of readdirSync(destination)) {
    if (!expected.has(name)) removeEntry(join(destination, name));
  }
  for (const entry of entries) {
    const from = join(source, entry.name);
    const to = join(destination, entry.name);
    if (entry.isDirectory()) publishTree(from, to);
    else {
      if (lstatSync(to, { throwIfNoEntry: false })) removeEntry(to);
      copyFileSync(from, to);
    }
  }
}

function checkOutputDirectory(path: string): void {
  const root = realpathSync(repository);
  for (const source of [join(root, 'game'), join(root, 'screenshots')]) {
    const distance = relative(source, path);
    if (!relative(root, path) || !distance ||
        (!isAbsolute(distance) && distance !== '..' && !distance.startsWith('..' + sep))) {
      throw new Error('MAKEFUN_OUTPUT_DIR must be separate from the game and screenshot sources');
    }
  }
}

function packageGame(): void {
  checkOutputDirectory(output);
  mkdirSync(output, { recursive: true });
  const destination = realpathSync(output);
  checkOutputDirectory(destination);
  const staging = mkdtempSync(join(destination, '.parallax-'));
  try {
    cpSync(join(repository, 'game'), join(staging, 'game'), { recursive: true });
    mkdirSync(join(staging, 'screenshots'));
    for (const entry of readdirSync(join(repository, 'screenshots'), { withFileTypes: true })) {
      if (entry.isFile() && !entry.name.startsWith('.')) {
        copyFileSync(join(repository, 'screenshots', entry.name), join(staging, 'screenshots', entry.name));
      }
    }
    const dossier = buildDossier(staging, caps);
    const stagedDossier = join(staging, 'dossier.json');
    writeFileSync(stagedDossier, dossier);

    for (const name of ['game', 'screenshots']) {
      publishTree(join(staging, name), join(destination, name));
    }
    renameSync(stagedDossier, join(destination, 'dossier.json'));
    const { images } = JSON.parse(Buffer.from(dossier).toString('utf8'));
    console.log(`Parallax dossier written to ${join(output, 'dossier.json')} (${dossier.byteLength.toLocaleString('en-US')} bytes, ${images.length} screenshots).`);
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}

try {
  packageGame();
} catch (error) {
  if (!(error instanceof Error)) throw error;
  const limit = error instanceof DossierError && error.limit ? ` (${error.limit})` : '';
  console.error(`Parallax packaging failed${limit}. ${error.message}`);
  process.exitCode = 1;
}
