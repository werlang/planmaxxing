// Entry point: restore preferences, draw the page, and route clicks to actions.

import { actions } from './actions.js';
import { renderChart } from './chart.js';
import { flashSaveStatus, renderControls, renderModelCount } from './controls.js';
import { renderFilters } from './filters.js';
import { loadState, resetState, saveState } from './state.js';
import { renderDataTable, renderSubsidyTable } from './tables.js';

/** Filters are rebuilt on every render, so put keyboard focus back where it was. */
function keepFocus(draw) {
  const { action, value } = document.activeElement?.dataset ?? {};
  const tag = document.activeElement?.tagName;
  draw();
  if (!action || document.activeElement !== document.body) return;
  [...document.querySelectorAll(`[data-action="${action}"]`)]
    .find((node) => node.dataset.value === value && node.tagName === tag)
    ?.focus();
}

function render() {
  keepFocus(() => {
    renderControls();
    renderFilters();
    renderModelCount(renderChart());
    renderDataTable();
  });
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;

  if (target.dataset.action === 'reset') {
    resetState();
    flashSaveStatus('Defaults restored');
  } else {
    actions[target.dataset.action](target.dataset);
    saveState();
    flashSaveStatus();
  }
  render();
});

loadState();
renderSubsidyTable();
render();
