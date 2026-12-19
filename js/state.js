// UI state: defaults, validation of saved preferences, and derived model lists.

import { ALL_FAMILIES, DEFAULT_FAMILIES, MODELS, PLANS, PROVIDERS, VALID_FAMILIES, VALID_MODEL_KEYS } from './data.js';
import { safeStorage } from './storage.js';

export const STORAGE_KEY = 'planmaxxing.state.v1';
export const SORT_COLUMNS = ['provider', 'name', 'effort', 'index', 'cost', 'tasks20', 'tasks100', 'tasks200'];
export const CHART_OPTIONS = ['showQuadrant', 'showPareto', 'showLabels', 'showFamilyLines'];

export function getDefaultState() {
  return {
    plan: 100,
    scale: 'log',
    showQuadrant: true,
    showPareto: false,
    showLabels: true,
    showFamilyLines: true,
    highlightedProvider: null,
    activeModelEfforts: new Set(MODELS.filter((m) => DEFAULT_FAMILIES.includes(m.family)).map((m) => m.key)),
    expandedFamilies: new Set(),
    sortCol: 'index',
    sortDir: 'desc',
    openAccordions: { table: false, method: false },
  };
}

export const state = getDefaultState();

/** Keep only the recognised, valid fields of a saved payload. */
export function sanitizeState(parsed) {
  const clean = {};
  if (!parsed || typeof parsed !== 'object') return clean;

  if (PLANS.includes(Number(parsed.plan))) clean.plan = Number(parsed.plan);
  if (parsed.scale === 'log' || parsed.scale === 'linear') clean.scale = parsed.scale;
  CHART_OPTIONS.forEach((key) => {
    if (typeof parsed[key] === 'boolean') clean[key] = parsed[key];
  });
  if (parsed.highlightedProvider === null || PROVIDERS.includes(parsed.highlightedProvider)) {
    clean.highlightedProvider = parsed.highlightedProvider;
  }
  if (Array.isArray(parsed.activeModelEfforts)) {
    clean.activeModelEfforts = new Set(parsed.activeModelEfforts.filter((k) => VALID_MODEL_KEYS.has(k)));
  }
  if (Array.isArray(parsed.expandedFamilies)) {
    clean.expandedFamilies = new Set(parsed.expandedFamilies.filter((f) => VALID_FAMILIES.has(f)));
  }
  if (SORT_COLUMNS.includes(parsed.sortCol)) clean.sortCol = parsed.sortCol;
  if (parsed.sortDir === 'asc' || parsed.sortDir === 'desc') clean.sortDir = parsed.sortDir;
  if (parsed.openAccordions && typeof parsed.openAccordions === 'object') {
    clean.openAccordions = {
      table: Boolean(parsed.openAccordions.table),
      method: Boolean(parsed.openAccordions.method),
    };
  }
  return clean;
}

export function serializeState(current) {
  return JSON.stringify({
    ...current,
    activeModelEfforts: [...current.activeModelEfforts],
    expandedFamilies: [...current.expandedFamilies],
  });
}

export function loadState() {
  try {
    Object.assign(state, sanitizeState(JSON.parse(safeStorage.getItem(STORAGE_KEY))));
  } catch (e) {
    // Malformed JSON: keep the defaults.
  }
}

export function saveState() {
  safeStorage.setItem(STORAGE_KEY, serializeState(state));
}

export function resetState() {
  safeStorage.removeItem(STORAGE_KEY);
  Object.assign(state, getDefaultState());
}

/** Turn every given model on, or off when all of them are already on. */
export function toggleModels(models) {
  setModels(models, !models.every((m) => state.activeModelEfforts.has(m.key)));
}

export function setModels(models, enable) {
  models.forEach((m) => {
    if (enable) state.activeModelEfforts.add(m.key);
    else state.activeModelEfforts.delete(m.key);
  });
}

export const allFamiliesExpanded = () => state.expandedFamilies.size === ALL_FAMILIES.length;

export function getEnabledModels() {
  return MODELS.filter((m) => state.activeModelEfforts.has(m.key));
}

/** The effort level all these models share, or null when they differ. */
export function getSharedEffort(models) {
  const efforts = new Set(models.map((m) => m.effort));
  return efforts.size === 1 ? [...efforts][0] : null;
}

/** Enabled models the selected plan offers, with `tasks` set for that plan. */
export function getPlottableModels() {
  return getEnabledModels()
    .map((m) => ({ ...m, tasks: m[`tasks${state.plan}`] }))
    .filter((m) => Number.isFinite(m.tasks) && m.tasks > 0);
}
