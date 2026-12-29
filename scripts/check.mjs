// Every check of the repository, without dependencies: node scripts/check.mjs
// The git hooks and the CI run this same file.

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { drawBanners } from './banner.mjs';

const ROOT = new URL('../', import.meta.url);
const EM_DASH = '\u2014';

const read = (path) => readFileSync(new URL(path, ROOT), 'utf8');

// A file deleted but not yet committed is still in the list of git.
const existsInRoot = (file) => existsSync(new URL(file, ROOT));

function staleBanners() {
  return drawBanners()
    .filter(({ file, svg }) => !existsSync(file) || readFileSync(file, 'utf8') !== svg)
    .map(({ file }) => `${fileURLToPath(file)} is not what the script draws: run node scripts/banner.mjs`);
}

// A browser shows nothing of an SVG that is not well formed. This looks at what the generator could get wrong: a tag
// left open and a sign that is not escaped.
function malformedBanners() {
  return drawBanners().flatMap(({ file, svg }) => {
    const problems = [];
    const open = [];
    for (const [, closing, name, selfClosing] of svg.matchAll(/<(\/?)([a-z]+)[^<>]*?(\/?)>/gi)) {
      if (selfClosing) continue;
      if (!closing) open.push(name);
      else if (open.pop() !== name) problems.push(`</${name}> closes another tag`);
    }
    if (open.length > 0) problems.push(`<${open.join('>, <')}> left open`);
    if (/&(?!#?\w+;)/.test(svg)) problems.push('an & is not escaped');
    return problems.map((problem) => `${fileURLToPath(file)}: ${problem}`);
  });
}

function missingFiles() {
  const readme = read('README.md');
  const attributes = [...readme.matchAll(/\b(?:src|srcset|href)="([^"]+)"/g)];
  const links = [...readme.matchAll(/\]\(([^)\s]+)\)/g)];
  return [...attributes, ...links]
    .map(([, target]) => target)
    .filter((target) => !/^(?:https?:|#)/.test(target))
    .filter((target) => !existsSync(new URL(target, ROOT)))
    .map((target) => `README.md points to ${target}, which does not exist`);
}

function emDashes() {
  const files = execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, encoding: 'utf8' }).split('\0').filter(Boolean);
  return files.filter(existsInRoot).flatMap((file) =>
    read(file).split('\n').flatMap((line, i) => (line.includes(EM_DASH) ? [`${file}:${i + 1} has an em dash`] : [])));
}

const CHECKS = {
  'The banners are up to date': staleBanners,
  'The banners are well formed': malformedBanners,
  'The files the README shows exist': missingFiles,
  'No em dashes': emDashes,
};

for (const [name, findProblems] of Object.entries(CHECKS)) {
  const problems = findProblems();
  console.log(`${problems.length === 0 ? 'ok  ' : 'FAIL'} ${name}`);
  problems.forEach((problem) => console.error(`     ${problem}`));
  if (problems.length > 0) process.exitCode = 1;
}
