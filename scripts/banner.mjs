// Draws the banner of the profile, one SVG for each theme of GitHub: node scripts/banner.mjs
// An SVG shown as an image runs no scripts and loads no fonts: it moves with CSS and its letters are pixels.

import { writeFileSync } from 'node:fs';
import { GLYPHS } from './font.mjs';
import { DROID_STEPS, PALETTE, WORKS } from './sprites.mjs';

const FIRST_NAME = 'David Pérez ';
const LAST_NAME = 'Salort';
const ROLE = 'Senior Android Software Engineer';
const DESCRIPTION =
  `${FIRST_NAME}${LAST_NAME}, ${ROLE}. A pixel art droid runs under ten projects, and each one hops as it passes.`;

// The colors of dperez.dev. The letters are those that the sprites leave to the theme, to be seen on both.
const THEMES = {
  dark: {
    background: '#07090d',
    text: '#e9ecf2',
    muted: '#a9b1bf',
    line: '#283040',
    gradient: ['#3ddc84', '#22d3ee', '#8b6cff'],
    sprites: { ...PALETTE, G: '#3ddc84', K: '#4a5468', D: '#6b7690', E: '#cbd5e1' },
  },
  light: {
    background: '#f6f7f9',
    text: '#0b0e14',
    muted: '#434b5a',
    line: '#c3c9d4',
    gradient: ['#1fb866', '#0891b2', '#6a4cf0'],
    sprites: { ...PALETTE, G: '#1fb866', K: '#10131a', D: '#3a4252', E: '#7d8aa0' },
  },
};

const WIDTH = 900;
const HEIGHT = 240;
const NAME_TOP = 22;
const NAME_PIXEL = 5;
const ROLE_TOP = 70;
const ROLE_PIXEL = 2.5;
const SPRITE_PIXEL = 3;
const WORKS_BOTTOM = 160;
const FIRST_WORK_CENTER = 54;
const WORK_SPACING = 88;
const GROUND_TOP = 214;
const GROUND_THICKNESS = 4;

const LAP_SECONDS = 10;
const STRIDE_SECONDS = 0.32;
const DROID_START = -60;
const DROID_END = 920;
const DROID_WIDTH = DROID_STEPS[0][0].length * SPRITE_PIXEL;
const DROID_TOP = GROUND_TOP - DROID_STEPS[0].length * SPRITE_PIXEL;
const HOP_HEIGHT = 12;
// Share of the lap that a hop takes to reach its top, and again to come down.
const HOP_RISE = 0.04;

const STAR_COUNT = 34;
const STAR_SIZE = 3;
// Steps that share no factor with the area scatter the stars, always in the same places.
const STAR_STEP = { x: 137, y: 53 };
const STAR_AREA = { width: 890, height: 190 };
const TWINKLE_EVERY = 3;
const TWINKLE_SECONDS = 3;
const TWINKLE_GROUPS = 7;

const STYLE = `
.second-step { opacity: 0 }
.droid { transform: translateX(${(WIDTH - DROID_WIDTH) / 2}px) }
@media (prefers-reduced-motion: no-preference) {
  .first-step { animation: hide ${STRIDE_SECONDS}s steps(1) infinite }
  .second-step { animation: show ${STRIDE_SECONDS}s steps(1) infinite }
  .droid { animation: run ${LAP_SECONDS}s linear infinite }
  .work { animation: hop ${LAP_SECONDS}s infinite }
  .star { animation: twinkle ${TWINKLE_SECONDS}s steps(2) infinite }
}
@keyframes hide { 50% { opacity: 0 } }
@keyframes show { 50% { opacity: 1 } }
@keyframes run { from { transform: translateX(${DROID_START}px) } to { transform: translateX(${DROID_END}px) } }
@keyframes hop {
  0%, ${HOP_RISE * 200}%, 100% { transform: translateY(0) }
  ${HOP_RISE * 100}% { transform: translateY(-${HOP_HEIGHT}px) }
}
@keyframes twinkle { 50% { opacity: .15 } }
`;

const round = (value) => Number(value.toFixed(2));

const rectangle = (x, y, width, height, fill, attributes = '') =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}"${attributes}/>`;

// One path for each color, with the neighbors of a row joined, keeps the file small.
function drawPixels(rows, left, top, size, colorOf) {
  const paths = new Map();
  rows.forEach((row, rowIndex) => {
    let column = 0;
    while (column < row.length) {
      const color = colorOf(row[column], column);
      let length = 1;
      while (column + length < row.length && colorOf(row[column + length], column + length) === color) length++;
      if (color) {
        const start = `${round(left + column * size)} ${round(top + rowIndex * size)}`;
        const run = `M${start}h${length * size}v${size}h-${length * size}z`;
        paths.set(color, (paths.get(color) ?? '') + run);
      }
      column += length;
    }
  });
  return [...paths].map(([color, path]) => `<path fill="${color}" d="${path}"/>`).join('');
}

function textRows(text) {
  const glyphs = [...text].map((letter) => GLYPHS[letter]);
  const rowCount = Math.max(...glyphs.map((glyph) => glyph.length));
  return Array.from({ length: rowCount }, (_, rowIndex) =>
    glyphs.map((glyph) => glyph[rowIndex] ?? '.'.repeat(glyph[0].length)).join('.'));
}

function mixColors(from, to, share) {
  const channels = (color) => [1, 3, 5].map((start) => parseInt(color.slice(start, start + 2), 16));
  const target = channels(to);
  const mixed = channels(from).map((channel, i) => Math.round(channel + (target[i] - channel) * share));
  return `#${mixed.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
}

function gradientColor([start, middle, end], share) {
  return share < 0.5 ? mixColors(start, middle, share * 2) : mixColors(middle, end, share * 2 - 1);
}

function drawStars(theme) {
  return Array.from({ length: STAR_COUNT }, (_, i) => {
    const delay = round((i % TWINKLE_GROUPS) * (TWINKLE_SECONDS / TWINKLE_GROUPS));
    const twinkle = i % TWINKLE_EVERY === 0 ? ` class="star" style="animation-delay:-${delay}s"` : '';
    const x = (i * STAR_STEP.x) % STAR_AREA.width;
    const y = (i * STAR_STEP.y) % STAR_AREA.height;
    return rectangle(x, y, STAR_SIZE, STAR_SIZE, theme.line, twinkle);
  }).join('');
}

function drawName(theme) {
  const rows = textRows(FIRST_NAME + LAST_NAME);
  const columns = rows[0].length;
  const lastNameColumns = textRows(LAST_NAME)[0].length;
  const lastNameStart = columns - lastNameColumns;
  const left = (WIDTH - columns * NAME_PIXEL) / 2;
  return drawPixels(rows, left, NAME_TOP, NAME_PIXEL, (pixel, column) => {
    if (pixel !== '#') return null;
    if (column < lastNameStart) return theme.text;
    return gradientColor(theme.gradient, (column - lastNameStart) / lastNameColumns);
  });
}

function drawRole(theme) {
  const rows = textRows(ROLE);
  const left = (WIDTH - rows[0].length * ROLE_PIXEL) / 2;
  return drawPixels(rows, left, ROLE_TOP, ROLE_PIXEL, (pixel) => (pixel === '#' ? theme.muted : null));
}

const drawSprite = (rows, left, top, theme) =>
  drawPixels(rows, left, top, SPRITE_PIXEL, (pixel) => theme.sprites[pixel] ?? null);

function drawWork(rows, index, theme) {
  const center = FIRST_WORK_CENTER + index * WORK_SPACING;
  const left = center - (rows[0].length * SPRITE_PIXEL) / 2;
  const top = WORKS_BOTTOM - rows.length * SPRITE_PIXEL;
  const droidArrives = (center - DROID_WIDTH / 2 - DROID_START) / (DROID_END - DROID_START);
  // A lap less makes the delay negative, so the hop is already in step when the image loads.
  const delay = round((droidArrives - HOP_RISE - 1) * LAP_SECONDS);
  return `<g class="work" style="animation-delay:${delay}s">${drawSprite(rows, left, top, theme)}</g>`;
}

function drawDroid(theme) {
  const [firstStep, secondStep] = DROID_STEPS.map((rows) => drawSprite(rows, 0, DROID_TOP, theme));
  return `<g class="droid"><g class="first-step">${firstStep}</g><g class="second-step">${secondStep}</g></g>`;
}

function drawBanner(theme) {
  const size = `viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}"`;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" ${size} role="img" shape-rendering="crispEdges">`,
    `<title>${DESCRIPTION}</title>`,
    `<style>${STYLE}</style>`,
    rectangle(0, 0, WIDTH, HEIGHT, theme.background, ' rx="12"'),
    drawStars(theme),
    drawName(theme),
    drawRole(theme),
    ...WORKS.map((rows, index) => drawWork(rows, index, theme)),
    rectangle(0, GROUND_TOP, WIDTH, GROUND_THICKNESS, theme.line),
    drawDroid(theme),
    '</svg>',
    '',
  ].join('\n');
}

// Each banner with the file it goes to, for scripts/check.mjs to compare them without writing anything.
export function drawBanners() {
  return Object.entries(THEMES).map(([name, theme]) => ({
    file: new URL(`../assets/banner-${name}.svg`, import.meta.url),
    svg: drawBanner(theme),
  }));
}

if (import.meta.main) {
  for (const { file, svg } of drawBanners()) writeFileSync(file, svg);
}
