import assert from 'node:assert/strict';
import test from 'node:test';
import { ALL_FAMILIES, EFFORT_ORDER, FAMILY_SUBSIDIES, getPlanSubsidy, MODELS, MODELS_BY_FAMILY, PLANS, PROVIDERS } from '../js/data.js';

test('every model belongs to a known family, provider and effort level', () => {
  for (const m of MODELS) {
    assert.equal(FAMILY_SUBSIDIES[m.family]?.provider, m.provider, m.key);
    assert.ok(PROVIDERS.includes(m.provider), m.key);
    assert.ok(EFFORT_ORDER.includes(m.effort), m.key);
    assert.ok(m.cost > 0 && m.index > 0, m.key);
  }
});

test('model keys are unique and every family has models', () => {
  assert.equal(new Set(MODELS.map((m) => m.key)).size, MODELS.length);
  for (const fam of ALL_FAMILIES) assert.ok(MODELS_BY_FAMILY[fam].length > 0, fam);
});

test('tasks per month is plan price times multiplier over cost per task', () => {
  const opus = MODELS.find((m) => m.key === 'Claude Opus 5.6::high');
  assert.ok(Math.abs(opus.tasks100 - (100 * 57.3) / 2.12) < 1e-9);
});

test('a plan without a multiplier yields null, never zero', () => {
  assert.equal(getPlanSubsidy('Claude Fable 5.2', 20), null);
  assert.equal(getPlanSubsidy('unknown', 20), null);
  for (const m of MODELS) {
    for (const plan of PLANS) {
      assert.equal(m[`tasks${plan}`] === null, getPlanSubsidy(m.family, plan) === null, m.key);
    }
  }
});
