// SVG scatter plot. Each draw* function adds one layer, back to front.

import { ALL_FAMILIES, FAMILY_SUBSIDIES, PROVIDER_COLORS } from './data.js';
import { fmtTick } from './format.js';
import { computePareto, createScales } from './scales.js';
import { getPlottableModels, getSharedEffort, state } from './state.js';
import { hideTooltip, moveTooltip, showTooltip } from './tooltip.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const W = 1000;
const H = 540;
const PLOT = { left: 66, top: 28, width: 900, height: 454 };
const RIGHT = PLOT.left + PLOT.width;
const BOTTOM = PLOT.top + PLOT.height;

const LABEL_OFFSETS = [
  { dx: 8, dy: -6, anchor: 'start' },
  { dx: 8, dy: 12, anchor: 'start' },
  { dx: -8, dy: -6, anchor: 'end' },
  { dx: -8, dy: 12, anchor: 'end' },
  { dx: 0, dy: -12, anchor: 'middle' },
  { dx: 0, dy: 18, anchor: 'middle' },
];

function add(parent, tag, attrs = {}, text) {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
  if (text !== undefined) el.textContent = text;
  parent.appendChild(el);
  return el;
}

const isDimmed = (provider) => Boolean(state.highlightedProvider && state.highlightedProvider !== provider);

const toPolyline = (points, scales) =>
  points.map((p) => `${scales.x(p.tasks).toFixed(1)},${scales.y(p.index).toFixed(1)}`).join(' ');

function drawEmptyState(svg) {
  add(svg, 'rect', {
    x: PLOT.left, y: PLOT.top, width: PLOT.width, height: PLOT.height, fill: '#f8fafc', stroke: '#e2e8f0', rx: 6,
  });
  add(svg, 'text', {
    x: W / 2, y: H / 2 - 6, 'text-anchor': 'middle', fill: '#475569', 'font-size': 15, 'font-weight': 600,
  }, 'No models match the current plan and filter selection.');
  add(svg, 'text', {
    x: W / 2, y: H / 2 + 18, 'text-anchor': 'middle', fill: '#94a3b8', 'font-size': 12.5,
  }, 'Try enabling more model families or effort levels, or switching plan tiers.');
}

function drawQuadrants(svg) {
  const width = PLOT.width * 0.5;
  const height = PLOT.height * 0.5;
  add(svg, 'rect', { x: PLOT.left + width, y: PLOT.top, width, height, fill: '#E8F8EC' });
  add(svg, 'rect', { x: PLOT.left, y: PLOT.top + height, width, height, fill: '#F9FAFB' });
}

function drawGrid(svg, scales) {
  scales.yTicks.forEach((t) => {
    const py = scales.y(t);
    add(svg, 'line', { x1: PLOT.left, y1: py, x2: RIGHT, y2: py, stroke: '#e2e8f0', 'stroke-width': 1 });
    add(svg, 'text', {
      x: PLOT.left - 10, y: py + 4, 'text-anchor': 'end', fill: '#64748b', 'font-size': 11,
    }, `${+t.toFixed(0)}`);
  });

  let lastLabelX = -Infinity;
  scales.xTicks.forEach((t) => {
    const px = scales.x(t);
    if (px < PLOT.left - 2 || px > RIGHT + 2) return;
    add(svg, 'line', { x1: px, y1: PLOT.top, x2: px, y2: BOTTOM, stroke: '#f1f5f9', 'stroke-width': 1 });
    if (px - lastLabelX < 34) return;
    add(svg, 'text', {
      x: px, y: BOTTOM + 20, 'text-anchor': 'middle', fill: '#64748b', 'font-size': 11,
    }, fmtTick(t));
    lastLabelX = px;
  });
}

function drawAxes(svg) {
  const axis = { stroke: '#cbd5e1', 'stroke-width': 1.2 };
  const title = { 'text-anchor': 'middle', fill: '#334155', 'font-size': 12.5, 'font-weight': 600 };
  add(svg, 'line', { x1: PLOT.left, y1: BOTTOM, x2: RIGHT, y2: BOTTOM, ...axis });
  add(svg, 'line', { x1: PLOT.left, y1: PLOT.top, x2: PLOT.left, y2: BOTTOM, ...axis });
  add(svg, 'text', { x: PLOT.left + PLOT.width / 2, y: H - 14, ...title },
    `Estimated Tasks per Month ($${state.plan} Plan · ${state.scale === 'log' ? 'Log Scale' : 'Linear Scale'})`);
  add(svg, 'text', { x: -(PLOT.top + PLOT.height / 2), y: 20, transform: 'rotate(-90)', ...title },
    'Artificial Analysis Intelligence Index');
  add(svg, 'text', {
    x: RIGHT - 10,
    y: PLOT.top + 18,
    'text-anchor': 'end',
    fill: '#94a3b8',
    'font-size': 11.5,
    'font-family': 'Georgia, "Times New Roman", serif',
    opacity: 0.72,
  }, 'planmaxxing · scores: Artificial Analysis');
}

const familyPath = (points, fam) =>
  points.filter((p) => p.family === fam).sort((a, b) => a.tasks - b.tasks);

function drawFamilyLines(svg, points, scales) {
  ALL_FAMILIES.forEach((fam) => {
    const famPoints = familyPath(points, fam);
    if (famPoints.length < 2) return;
    const { provider } = FAMILY_SUBSIDIES[fam];
    add(svg, 'polyline', {
      points: toPolyline(famPoints, scales),
      fill: 'none',
      stroke: PROVIDER_COLORS[provider],
      'stroke-width': 1.6,
      opacity: isDimmed(provider) ? 0.12 : 0.48,
    });
  });
}

function drawPareto(svg, points, scales) {
  const frontier = computePareto(points);
  if (frontier.length < 2) return;
  add(svg, 'polyline', {
    points: toPolyline(frontier, scales),
    fill: 'none',
    stroke: '#0f172a',
    'stroke-width': 1.8,
    'stroke-dasharray': '2,5',
    'stroke-linecap': 'round',
    opacity: 0.85,
  });
}

/** Find the first offset where a label fits the plot and covers no point or other label. */
function placeLabel(point, text, placed) {
  const w = text.length * 5.6 + 6;
  const h = 12;
  for (const { dx, dy, anchor } of LABEL_OFFSETS) {
    const tx = point.cx + dx;
    const ty = point.cy + dy;
    const x = anchor === 'end' ? tx - w : anchor === 'middle' ? tx - w / 2 : tx;
    const y = ty - h + 2;
    const fits = x >= PLOT.left + 2 && x + w <= RIGHT - 2 && y >= PLOT.top + 2 && y + h <= BOTTOM - 2;
    const overlaps = placed.some((b) => x < b.x + b.w && x + w > b.x && y < b.y + b.h && y + h > b.y);
    if (fits && !overlaps) return { tx, ty, anchor, box: { x, y, w, h } };
  }
  return null;
}

/** Small boxes along a line through these points, so labels can steer clear of it. */
function lineBoxes(path) {
  return path.slice(1).flatMap((b, i) => {
    const a = path[i];
    const steps = Math.ceil(Math.hypot(b.cx - a.cx, b.cy - a.cy) / 4);
    return Array.from({ length: steps }, (_, n) => ({
      x: a.cx + ((b.cx - a.cx) * n) / steps - 2,
      y: a.cy + ((b.cy - a.cy) * n) / steps - 2,
      w: 4,
      h: 4,
    }));
  });
}

function drawLabels(svg, points) {
  const group = add(svg, 'g');
  const placed = points.filter((p) => !p.dimmed).map((p) => ({ x: p.cx - 6, y: p.cy - 6, w: 12, h: 12 }));
  const lines = [];
  if (state.showPareto) lines.push(...lineBoxes(computePareto(points)));
  if (state.showFamilyLines) ALL_FAMILIES.forEach((fam) => lines.push(...lineBoxes(familyPath(points, fam))));
  // The badge already names a shared effort, so labels need not repeat it.
  const sharedEffort = getSharedEffort(points);
  points
    .filter((p) => !p.dimmed)
    .sort((a, b) => b.index - a.index)
    .forEach((p) => {
      const text = sharedEffort ? p.family : p.name;
      const spot = placeLabel(p, text, [...placed, ...lines]) ?? placeLabel(p, text, placed);
      if (!spot) return;
      placed.push(spot.box);
      add(group, 'text', {
        x: spot.tx,
        y: spot.ty,
        'text-anchor': spot.anchor,
        fill: '#334155',
        'font-size': 10.2,
        'font-weight': 500,
        'pointer-events': 'none',
      }, text);
    });
}

function drawPoints(svg, points) {
  const group = add(svg, 'g');
  // Dimmed points go first so highlighted ones sit on top.
  [...points].sort((a, b) => Number(b.dimmed) - Number(a.dimmed)).forEach((p) => {
    const radius = p.dimmed ? 4.5 : 5.8;
    const circle = add(group, 'circle', {
      cx: p.cx,
      cy: p.cy,
      r: radius,
      fill: PROVIDER_COLORS[p.provider],
      stroke: '#ffffff',
      'stroke-width': 1.5,
      opacity: p.dimmed ? 0.18 : 0.94,
      class: 'data-point',
    });
    circle.addEventListener('mouseenter', (e) => {
      circle.setAttribute('r', '8');
      showTooltip(p, e);
    });
    circle.addEventListener('mousemove', moveTooltip);
    circle.addEventListener('mouseleave', () => {
      circle.setAttribute('r', String(radius));
      hideTooltip();
    });
  });
}

/** Redraw the whole chart and return the models it plotted. */
export function renderChart() {
  const svg = document.getElementById('chart-svg');
  svg.replaceChildren();
  hideTooltip();

  const points = getPlottableModels();
  if (points.length === 0) {
    drawEmptyState(svg);
    return points;
  }

  const scales = createScales(points, state.scale, PLOT);
  const mapped = points.map((p) => ({
    ...p, cx: scales.x(p.tasks), cy: scales.y(p.index), dimmed: isDimmed(p.provider),
  }));

  if (state.showQuadrant) drawQuadrants(svg);
  drawGrid(svg, scales);
  drawAxes(svg);
  if (state.showFamilyLines) drawFamilyLines(svg, points, scales);
  if (state.showPareto) drawPareto(svg, points, scales);
  if (state.showLabels) drawLabels(svg, mapped);
  drawPoints(svg, mapped);
  return points;
}
