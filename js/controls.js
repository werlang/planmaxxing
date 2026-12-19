// Header controls, chart toggles, provider legend, accordions and save badge.

import { MODELS, PLAN_TIER_LABELS, PLANS, PROVIDERS } from './data.js';
import { getSharedEffort, state } from './state.js';

const OPTION_BUTTONS = {
  showQuadrant: 'toggle-quadrant',
  showPareto: 'toggle-pareto',
  showLabels: 'toggle-labels',
  showFamilyLines: 'toggle-lines',
};

let saveTimer = null;

function setPressed(id, pressed) {
  const button = document.getElementById(id);
  button.classList.toggle('active', pressed);
  button.setAttribute('aria-pressed', String(pressed));
  return button;
}

export function renderControls() {
  PLANS.forEach((plan) => setPressed(`btn-plan-${plan}`, plan === state.plan));
  ['log', 'linear'].forEach((scale) => setPressed(`btn-scale-${scale}`, scale === state.scale));
  document.getElementById('tier-title').textContent = `$${state.plan}/mo Tier:`;
  document.getElementById('tier-names').textContent = PLAN_TIER_LABELS[state.plan];

  Object.entries(OPTION_BUTTONS).forEach(([key, id]) => {
    setPressed(id, state[key]).classList.toggle('inactive', !state[key]);
  });

  Object.entries(state.openAccordions).forEach(([name, open]) => {
    document.getElementById(`body-${name}`).classList.toggle('open', open);
    document.getElementById(`icon-${name}`).textContent = open ? '−' : '+';
    document.querySelector(`[aria-controls="body-${name}"]`).setAttribute('aria-expanded', String(open));
  });

  PROVIDERS.forEach((provider) => {
    const button = document.getElementById(`legend-${provider}`);
    const highlighted = state.highlightedProvider === provider;
    button.classList.toggle('highlighted', highlighted);
    button.classList.toggle('dimmed', Boolean(state.highlightedProvider) && !highlighted);
    button.setAttribute('aria-pressed', String(highlighted));
  });
}

export function renderModelCount(points) {
  const effort = getSharedEffort(points);
  document.getElementById('model-count-badge').textContent = `${points.length} of ${MODELS.length} models${effort ? ` · ${effort} effort` : ''}`;
}

export function flashSaveStatus(label = 'Saved') {
  const badge = document.getElementById('save-status');
  badge.textContent = label;
  badge.classList.add('visible');
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => badge.classList.remove('visible'), 1400);
}
