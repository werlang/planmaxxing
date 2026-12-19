import assert from 'node:assert/strict';
import test from 'node:test';
import { MODELS } from '../js/data.js';
import { computeLogTicks, computeNiceLinearTicks, computePareto, createScales } from '../js/scales.js';

const PLOT = { left: 66, top: 28, width: 900, height: 454 };

test('the frontier drops dominated points and ties', () => {
  const points = [
    { id: 'smart', tasks: 10, index: 60 },
    { id: 'dominated', tasks: 9, index: 50 },
    { id: 'same-tasks', tasks: 100, index: 30 },
    { id: 'cheap', tasks: 100, index: 40 },
    { id: 'same-index', tasks: 50, index: 40 },
  ];
  assert.deepEqual(computePareto(points).map((p) => p.id), ['smart', 'cheap']);
});

for (const scale of ['log', 'linear']) {
  test(`${scale} scale keeps every model inside the plot`, () => {
    const points = MODELS.filter((m) => m.tasks20).map((m) => ({ ...m, tasks: m.tasks20 }));
    const { x, y } = createScales(points, scale, PLOT);
    for (const p of points) {
      assert.ok(x(p.tasks) >= PLOT.left && x(p.tasks) <= PLOT.left + PLOT.width, p.key);
      assert.ok(y(p.index) >= PLOT.top && y(p.index) <= PLOT.top + PLOT.height, p.key);
    }
  });

  test(`${scale} scale survives a single point`, () => {
    const { x, y } = createScales([{ tasks: 5, index: 40 }], scale, PLOT);
    assert.ok(Number.isFinite(x(5)) && Number.isFinite(y(40)));
  });
}

test('ticks are round numbers inside the domain', () => {
  assert.deepEqual(computeNiceLinearTicks(0, 60, 6), [0, 10, 20, 30, 40, 50, 60]);
  assert.deepEqual(computeLogTicks(1, 100), [1, 2, 5, 10, 20, 50, 100]);
});
