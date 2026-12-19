import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { actions } from '../js/actions.js';
import { MODELS } from '../js/data.js';
import { getDefaultState, getPlottableModels, getSharedEffort, loadState, resetState, sanitizeState, saveState, serializeState, state, STORAGE_KEY } from '../js/state.js';
import { safeStorage } from '../js/storage.js';

// Node has no window, so these also cover the in-memory storage fallback.
beforeEach(resetState);

test('the first visit shows the four flagships at every effort', () => {
  const families = ['Claude Opus 5.5', 'Gemini 4 Neon', 'GPT-6.3 Astra', 'DeepSeek V4.1 Flash 1214'];
  const expected = MODELS.filter((m) => families.includes(m.family)).map((m) => m.key);
  assert.deepEqual(getPlottableModels().map((m) => m.key), expected);
  assert.equal(new Set(getPlottableModels().map((m) => m.family)).size, 4);
  assert.equal(state.plan, 100);
  assert.equal(state.scale, 'log');
  assert.equal(state.showPareto, false);
  assert.equal(state.showFamilyLines, true);
});

test('a shared effort is reported only when all models have it', () => {
  actions['set-all']({ value: 'off' });
  assert.equal(getSharedEffort(getPlottableModels()), null);
  actions['toggle-effort']({ value: 'high' });
  assert.equal(getSharedEffort(getPlottableModels()), 'high');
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
  actions['toggle-model']({ value: `${family}::low` });
  assert.equal(active(), 4);
  actions['toggle-family']({ value: family });
  assert.equal(active(), 5);
  actions['toggle-family']({ value: family });
  assert.equal(active(), 0);
});
