// Hover tooltip, clamped to the chart box.

import { getPlanSubsidy, PLANS } from './data.js';
import { fmtCost, fmtTasks } from './format.js';
import { state } from './state.js';

const row = (label, value, cls = '') => `
  <div class="tt-row">
    <span class="tt-label">${label}</span>
    <span class="tt-val ${cls}">${value}</span>
  </div>`;

const planBox = (p, plan) => `
  <div class="tt-plan-box ${state.plan === plan ? 'active' : ''}">
    <span class="tt-plan-lbl">$${plan} Plan</span>
    <span class="tt-plan-num">${fmtTasks(p[`tasks${plan}`])}</span>
  </div>`;

export function showTooltip(p, event) {
  const tt = document.getElementById('tooltip');
  const sub = getPlanSubsidy(p.family, state.plan);
  const subText = sub ? `${sub.mult}x ($${sub.apiVal.toLocaleString('en-US')}/mo)` : 'N/A';

  // Every value comes from data.js, never from user input.
  tt.innerHTML = `
    <div class="tt-head">
      <div>
        <div class="tt-title">${p.family}</div>
        <div class="tt-sub">${p.provider}</div>
      </div>
      <span class="tt-effort">${p.effort}</span>
    </div>
    ${row('Intelligence Index', p.index.toFixed(1))}
    ${row('API Cost / Task', fmtCost(p.cost))}
    ${row(`$${state.plan} Plan Subsidy`, subText)}
    ${row('Est. Tasks / Month', fmtTasks(p.tasks), 'green')}
    <div class="tt-divider"></div>
    <div class="tt-plans">${PLANS.map((plan) => planBox(p, plan)).join('')}</div>`;

  tt.style.opacity = '1';
  moveTooltip(event);
}

export function moveTooltip(event) {
  const tt = document.getElementById('tooltip');
  const rect = document.getElementById('chart-box').getBoundingClientRect();
  const width = tt.offsetWidth || 274;
  const height = tt.offsetHeight || 190;
  const x = event.clientX - rect.left;

  let left = x + 16;
  if (left + width > rect.width - 10) left = x - width - 16;
  const top = Math.min(event.clientY - rect.top - 16, rect.height - height - 10);

  tt.style.left = `${Math.max(left, 10)}px`;
  tt.style.top = `${Math.max(top, 10)}px`;
}

export function hideTooltip() {
  document.getElementById('tooltip').style.opacity = '0';
}
