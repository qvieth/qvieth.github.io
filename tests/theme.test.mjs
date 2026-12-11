import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');

test('header contains an accessible theme toggle', () => {
  assert.match(html, /<button[^>]*class="theme-toggle"[^>]*aria-pressed=/s);
  assert.match(html, /aria-label="Switch to light theme"/);
});

test('light theme defines readable page and card colors', () => {
  assert.match(html, /:root\[data-theme="light"\]/);
  assert.match(html, /\.skill-card[^{}]*\{[^}]*var\(--card/);
  assert.match(html, /\.project-card[^{}]*\{[^}]*var\(--card/);
});

test('theme follows system preference initially and persists a manual choice', () => {
  assert.match(html, /matchMedia\(['"]\(prefers-color-scheme: light\)['"]\)/);
  assert.match(html, /localStorage\.getItem\(['"]portfolio-theme['"]\)/);
  assert.match(html, /localStorage\.setItem\(['"]portfolio-theme['"]/);
});

test('globe recolors its dots and location label when the theme changes', () => {
  assert.match(html, /landMask/);
  assert.match(html, /portfolio-theme-change/);
  assert.match(html, /dotGeometry\.getAttribute\(['"]color['"]\)/);
  assert.match(html, /dotLandMask\.length/);
});
