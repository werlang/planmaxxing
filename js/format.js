// Number formatting for labels, tables and tooltips.

export function fmtTasks(val) {
  if (val === null || !Number.isFinite(val)) return 'N/A';
  if (val >= 100000) return `${(val / 1000).toFixed(0)}k`;
  if (val >= 10000) return `${(val / 1000).toFixed(1)}k`;
  if (val >= 1000) return `${(val / 1000).toFixed(2)}k`;
  if (val >= 100) return Math.round(val).toLocaleString('en-US');
  return val.toFixed(1);
}

export function fmtTick(val) {
  if (!Number.isFinite(val)) return '';
  if (val >= 1000000) return `${+(val / 1000000).toFixed(1)}M`;
  if (val >= 1000) return `${+(val / 1000).toFixed(1)}k`;
  return `${+val.toFixed(0)}`;
}

export function fmtCost(val) {
  if (!Number.isFinite(val)) return 'N/A';
  if (val < 0.01) return `$${val.toFixed(4)}`;
  if (val < 0.1) return `$${val.toFixed(3)}`;
  return `$${val.toFixed(2)}`;
}

export function fmtMoneyShort(val) {
  if (val >= 1000) return `$${(val / 1000).toFixed(1)}k`;
  return `$${val}`;
}
