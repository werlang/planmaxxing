// Effort pills and the collapsible per-provider family lists.
// Elements carry data-action / data-value; actions.js handles the clicks.

import { ALL_FAMILIES, EFFORT_ORDER, FAMILY_SUBSIDIES, getPlanSubsidy, MODELS, MODELS_BY_FAMILY, PROVIDERS } from './data.js';
import { fmtCost, fmtMoneyShort } from './format.js';
import { allFamiliesExpanded, state } from './state.js';

function el(tag, className, text, action, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  if (action) Object.assign(node.dataset, { action, value });
  if (tag === 'button') node.type = 'button';
  return node;
}

function checkbox(checked, action, value) {
  const input = el('input', '', undefined, action, value);
  input.type = 'checkbox';
  input.checked = checked;
  return input;
}

const countActive = (models) => models.filter((m) => state.activeModelEfforts.has(m.key)).length;

function effortPill(effort) {
  const models = MODELS.filter((m) => m.effort === effort);
  const active = countActive(models);
  const status = active === 0 ? '' : active === models.length ? ' active' : ' partial';
  return el('button', `effort-pill${status}`, effort, 'toggle-effort', effort);
}

function effortRow(model) {
  const checked = state.activeModelEfforts.has(model.key);
  const row = el('label', `effort-row${checked ? '' : ' off'}`);
  const left = el('span', 'effort-row-left');
  left.append(checkbox(checked, 'toggle-model', model.key), el('span', '', model.effort));
  row.append(left, el('span', 'effort-meta', `Idx ${model.index.toFixed(1)} · ${fmtCost(model.cost)}`));
  return row;
}

function familyCard(fam) {
  const models = MODELS_BY_FAMILY[fam];
  const active = countActive(models);
  const expanded = state.expandedFamilies.has(fam);
  const sub = getPlanSubsidy(fam, state.plan);

  const chevron = el('button', 'chevron-btn', expanded ? '▾' : '▸', 'toggle-family-expand', fam);
  chevron.setAttribute('aria-label', `${expanded ? 'Collapse' : 'Expand'} ${fam}`);
  chevron.setAttribute('aria-expanded', String(expanded));

  const master = checkbox(active === models.length, 'toggle-family', fam);
  master.indeterminate = active > 0 && active < models.length;
  master.setAttribute('aria-label', `Show ${fam}`);

  const name = el('span', 'family-name', fam, 'toggle-family-expand', fam);
  name.title = fam;

  const left = el('div', 'family-left');
  left.append(chevron, master, name);

  const badges = el('div', 'family-badges');
  badges.append(
    el('span', `count-badge${active === 0 ? ' zero' : ''}`, `${active}/${models.length}`),
    el('span', `sub-badge${sub ? '' : ' na'}`, sub ? `${sub.mult}x · ${fmtMoneyShort(sub.apiVal)}` : 'N/A')
  );

  const header = el('div', 'family-header-row');
  header.append(left, badges);

  const body = el('div', `family-efforts-body${expanded ? ' open' : ''}`);
  body.append(...models.map(effortRow));

  const card = el('div', `family-disclosure${!sub ? ' unavailable' : active === 0 ? ' unchecked' : ''}`);
  card.append(header, body);
  return card;
}

export function renderFilters() {
  document.getElementById('effort-pills').replaceChildren(...EFFORT_ORDER.map(effortPill));
  document.getElementById('btn-expand-toggle').textContent = allFamiliesExpanded() ? 'Collapse All' : 'Expand All';
  PROVIDERS.forEach((provider) => {
    const families = ALL_FAMILIES.filter((fam) => FAMILY_SUBSIDIES[fam].provider === provider);
    document.getElementById(`families-${provider}`).replaceChildren(...families.map(familyCard));
  });
}
