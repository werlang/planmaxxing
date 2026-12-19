// The sortable model table and the subsidy reference table.

import { ALL_FAMILIES, EFFORT_ORDER, FAMILY_SUBSIDIES, getPlanSubsidy, PLANS } from './data.js';
import { fmtCost, fmtTasks } from './format.js';
import { getEnabledModels, state } from './state.js';

const NA = '<span class="na-text">N/A</span>';

const providerCell = (provider) =>
  `<td><span class="provider-cell"><span class="provider-dot" data-provider="${provider}"></span>${provider}</span></td>`;

/** Sort a copy of the models; missing values always go last. */
export function sortModels(models, col, dir) {
  const sign = dir === 'asc' ? 1 : -1;
  const value = (m) => (col === 'effort' ? EFFORT_ORDER.indexOf(m.effort) : m[col]);
  return [...models].sort((a, b) => {
    const va = value(a);
    const vb = value(b);
    if (va === null || vb === null) return Number(va === null) - Number(vb === null);
    return sign * (typeof va === 'string' ? va.localeCompare(vb) : va - vb);
  });
}

export function renderDataTable() {
  document.querySelectorAll('.sort-ind').forEach((node) => {
    node.textContent = node.dataset.col === state.sortCol ? (state.sortDir === 'asc' ? '↑' : '↓') : '';
  });

  const tasksCell = (m, plan) => {
    const tasks = m[`tasks${plan}`];
    return `<td class="num ${state.plan === plan ? 'active-col' : ''}">${tasks === null ? NA : fmtTasks(tasks)}</td>`;
  };

  document.getElementById('data-table-body').innerHTML = sortModels(getEnabledModels(), state.sortCol, state.sortDir)
    .map((m) => `
      <tr>
        ${providerCell(m.provider)}
        <td class="cell-family">${m.family}</td>
        <td><span class="effort-tag">${m.effort}</span></td>
        <td class="num cell-index">${m.index.toFixed(1)}</td>
        <td class="num">${fmtCost(m.cost)}</td>
        ${PLANS.map((plan) => tasksCell(m, plan)).join('')}
      </tr>`)
    .join('');
}

export function renderSubsidyTable() {
  const subsidyCell = (fam, plan) => {
    const sub = getPlanSubsidy(fam, plan);
    if (!sub) return `<td class="num">${NA}</td>`;
    return `<td class="num"><strong>${sub.mult}x</strong> <span class="cell-muted">($${sub.apiVal.toLocaleString('en-US')})</span></td>`;
  };

  document.getElementById('subsidy-table-body').innerHTML = ALL_FAMILIES.map((fam) => `
      <tr>
        ${providerCell(FAMILY_SUBSIDIES[fam].provider)}
        <td class="cell-family">${fam}</td>
        <td class="cell-muted">${FAMILY_SUBSIDIES[fam].basis}</td>
        ${PLANS.map((plan) => subsidyCell(fam, plan)).join('')}
      </tr>`).join('');
}
