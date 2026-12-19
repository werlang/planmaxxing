import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { actions } from '../js/actions.js';
import { sortModels } from '../js/tables.js';

const root = new URL('../', import.meta.url);
const html = fs.readFileSync(new URL('index.html', root), 'utf8');
const filters = fs.readFileSync(new URL('js/filters.js', root), 'utf8');

test('every data-action in the page and filters has a handler', () => {
  const used = [...html.matchAll(/data-action="([^"]+)"/g), ...filters.matchAll(/'((?:toggle|set)-[a-z-]+)'/g)];
  assert.ok(used.length > 20);
  for (const [, name] of used) assert.ok(name === 'reset' || name in actions, name);
});

test('local files referenced by the page exist', () => {
  for (const [, ref] of html.matchAll(/(?:href|src)="((?:css|js|assets)\/[^"]+)"/g)) {
    assert.ok(fs.existsSync(new URL(ref, root)), ref);
  }
  assert.ok(fs.existsSync(new URL('assets/og-image.png', root)));
});

test('markup has no inline styles or handlers', () => {
  assert.doesNotMatch(html, /\s(?:style|on[a-z]+)="/);
});

test('missing values sort last in both directions', () => {
  const rows = [{ cost: null }, { cost: 1 }, { cost: 2 }];
  assert.deepEqual(sortModels(rows, 'cost', 'asc').map((r) => r.cost), [1, 2, null]);
  assert.deepEqual(sortModels(rows, 'cost', 'desc').map((r) => r.cost), [2, 1, null]);
});
