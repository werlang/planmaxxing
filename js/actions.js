// What each data-action in the page does to the state.
// main.js redraws the page after every action.

import { ALL_FAMILIES, MODELS, MODELS_BY_FAMILY } from './data.js';
import { allFamiliesExpanded, setModels, state, toggleModels } from './state.js';

const TEXT_COLUMNS = ['name', 'provider', 'effort'];

export const actions = {
  'set-plan': ({ value }) => { state.plan = Number(value); },
  'set-scale': ({ value }) => { state.scale = value; },
  'toggle-option': ({ value }) => { state[value] = !state[value]; },
  'toggle-highlight': ({ value }) => {
    state.highlightedProvider = state.highlightedProvider === value ? null : value;
  },
  'toggle-accordion': ({ value }) => { state.openAccordions[value] = !state.openAccordions[value]; },
  'set-all': ({ value }) => setModels(MODELS, value === 'on'),
  'set-provider': ({ value, enable }) => setModels(MODELS.filter((m) => m.provider === value), enable === 'on'),
  'toggle-effort': ({ value }) => toggleModels(MODELS.filter((m) => m.effort === value)),
  'toggle-family': ({ value }) => toggleModels(MODELS_BY_FAMILY[value]),
  'toggle-model': ({ value }) => toggleModels(MODELS.filter((m) => m.key === value)),
  'toggle-family-expand': ({ value }) => {
    if (!state.expandedFamilies.delete(value)) state.expandedFamilies.add(value);
  },
  'toggle-expand-all': () => {
    state.expandedFamilies = new Set(allFamiliesExpanded() ? [] : ALL_FAMILIES);
  },
  sort: ({ value }) => {
    if (state.sortCol === value) {
      state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      state.sortCol = value;
      state.sortDir = TEXT_COLUMNS.includes(value) ? 'asc' : 'desc';
    }
  },
};
