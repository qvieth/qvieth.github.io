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

test('light theme uses white page and card surfaces', () => {
  assert.match(html, /:root\[data-theme="light"\]/);
  assert.ok(/--bg:#ffffff/.test(html), 'light page background should be white');
  assert.ok(/--panel:#ffffff/.test(html), 'light panels should be white');
  assert.ok(/--card:#ffffff/.test(html), 'light cards should be white');
  assert.match(html, /\.skill-card[^{}]*\{[^}]*var\(--card/);
  assert.match(html, /\.project-card[^{}]*\{[^}]*var\(--card/);
});

test('theme follows system preference initially and persists a manual choice', () => {
  assert.match(html, /matchMedia\(['"]\(prefers-color-scheme: light\)['"]\)/);
  assert.match(html, /localStorage\.getItem\(['"]portfolio-theme['"]\)/);
  assert.match(html, /localStorage\.setItem\(['"]portfolio-theme['"]/);
});

test('globe uses cool gray points and atmosphere in light mode', () => {
  assert.ok(/--land-dots:#4d575c/.test(html), 'light land dots should be gray');
  assert.ok(/--water-dots:#d4d9dc/.test(html), 'light ocean dots should be near-white gray');
  assert.match(html, /getPropertyValue\(['"]--land-dots['"]\)/);
  assert.match(html, /getPropertyValue\(['"]--water-dots['"]\)/);
  assert.ok(/atmo\.material\.color\.set\(light\?'#c6ced2':'#c75c37'\)/.test(html), 'light atmosphere should be cool gray');
  assert.match(html, /landMask/);
  assert.match(html, /portfolio-theme-change/);
  assert.match(html, /dotGeometry\.getAttribute\(['"]color['"]\)/);
  assert.match(html, /dotLandMask\.length/);
});
