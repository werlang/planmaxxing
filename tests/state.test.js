import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { actions } from '../js/actions.js';
import { ALL_FAMILIES, MODELS } from '../js/data.js';
import { getDefaultState, getPlottableModels, getSharedEffort, loadState, resetState, sanitizeState, saveState, serializeState, state, STORAGE_KEY } from '../js/state.js';
import { safeStorage } from '../js/storage.js';

// Node has no window, so these also cover the in-memory storage fallback.
beforeEach(resetState);

test('the first visit shows every family once, at the same effort', () => {
  const points = getPlottableModels();
  assert.deepEqual(points.map((m) => m.family).sort(), [...ALL_FAMILIES].sort());
  assert.equal(getSharedEffort(points), 'high');
  actions['toggle-effort']({ value: 'low' });
  assert.equal(getSharedEffort(getPlottableModels()), null);
});

test('saved state survives a round trip', () => {
  const before = { ...getDefaultState(), plan: 200, scale: 'linear', highlightedProvider: 'Google' };
  assert.deepEqual({ ...getDefaultState(), ...sanitizeState(JSON.parse(serializeState(before))) }, before);
});

test('tampered fields are ignored', () => {
  const clean = sanitizeState({
    plan: 999, scale: 'x', showLabels: 'yes', highlightedProvider: 'Nope', sortCol: '__proto__',
    activeModelEfforts: ['nope', MODELS[0].key, 3], expandedFamilies: 'all',
  });
  assert.deepEqual(clean, { activeModelEfforts: new Set([MODELS[0].key]) });
});

test('malformed storage keeps the defaults', () => {
  safeStorage.setItem(STORAGE_KEY, '{not json');
  loadState();
  assert.deepEqual(state, getDefaultState());
});

test('preferences are restored on load', () => {
  actions['set-plan']({ value: '20' });
  saveState();
  state.plan = 200;
  loadState();
  assert.equal(state.plan, 20);
});

test('models a plan does not offer are not plotted', () => {
  actions['set-all']({ value: 'on' });
  actions['set-plan']({ value: '20' });
  assert.ok(getPlottableModels().every((m) => m.family !== 'Claude Fable 5.2'));
  assert.equal(getPlottableModels().length, MODELS.length - 5);
});

test('a partly enabled family turns fully on, then fully off', () => {
  const family = 'Claude Opus 5.5';
  const active = () => MODELS.filter((m) => m.family === family && state.activeModelEfforts.has(m.key)).length;
  assert.equal(active(), 1);
  actions['toggle-family']({ value: family });
  assert.equal(active(), 5);
  actions['toggle-family']({ value: family });
  assert.equal(active(), 0);
});
