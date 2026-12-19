// Pure chart maths: ticks, axis domains, pixel scales and the Pareto frontier.

export function computeNiceLinearTicks(minVal, maxVal, targetCount = 6) {
  const span = Math.max(maxVal - minVal, 1);
  const rawStep = span / targetCount;
  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const norm = rawStep / mag;
  let step = mag;
  if (norm > 5) step = 10 * mag;
  else if (norm > 2) step = 5 * mag;
  else if (norm > 1) step = 2 * mag;

  const ticks = [];
  const start = Math.ceil(minVal / step) * step;
  for (let t = start; t <= maxVal + step * 0.001; t += step) {
    if (t >= minVal && t <= maxVal) ticks.push(t);
  }
  return ticks.length ? ticks : [minVal, maxVal];
}

export function computeLogTicks(minVal, maxVal) {
  const safeMin = Math.max(minVal, 1e-6);
  const safeMax = Math.max(maxVal, safeMin * 1.1);
  const minExp = Math.floor(Math.log10(safeMin));
  const maxExp = Math.ceil(Math.log10(safeMax));
  const ticks = [];
  const mults = [1, 2, 5];
  for (let e = minExp; e <= maxExp; e++) {
    const base = Math.pow(10, e);
    for (const m of mults) {
      const v = base * m;
      if (v >= safeMin * 0.999 && v <= safeMax * 1.001) {
        ticks.push(v);
      }
    }
  }
  if (ticks.length < 2) {
    return [safeMin, safeMax];
  }
  return ticks;
}

/** Map models to pixels inside `plot` ({ left, top, width, height }). */
export function createScales(points, scale, plot) {
  // Compute safe X and Y domains
  let minX = Math.min(...points.map((p) => p.tasks));
  let maxX = Math.max(...points.map((p) => p.tasks));
  let minY = Math.min(...points.map((p) => p.index));
  let maxY = Math.max(...points.map((p) => p.index));

  // Guard against single-point or zero-range domains
  if (minX === maxX) {
    minX = Math.max(minX * 0.5, 0.1);
    maxX = maxX * 2;
  }
  if (minY === maxY) {
    minY = Math.max(0, minY - 5);
    maxY = maxY + 5;
  }

  let xDomMin, xDomMax;
  if (scale === 'log') {
    const safeMinX = Math.max(minX, 0.1);
    const safeMaxX = Math.max(maxX, safeMinX * 1.2);
    xDomMin = safeMinX * 0.78;
    xDomMax = safeMaxX * 1.28;
  } else {
    const padX = (maxX - minX) * 0.08;
    xDomMin = Math.max(0, minX - padX);
    xDomMax = maxX + padX;
  }

  const yPad = Math.max((maxY - minY) * 0.1, 3);
  const yDomMin = Math.max(0, Math.floor((minY - yPad) / 5) * 5);
  const yDomMax = Math.ceil((maxY + yPad) / 5) * 5;

  const logMin = Math.log10(Math.max(xDomMin, 1e-6));
  const logMax = Math.log10(Math.max(xDomMax, Math.max(xDomMin, 1e-6) * 1.01));
  const logSpan = Math.max(logMax - logMin, 1e-6);
  const linSpan = Math.max(xDomMax - xDomMin, 1e-6);
  const ySpan = Math.max(yDomMax - yDomMin, 1e-6);

  const x = (val) => {
    if (scale === 'log') {
      const lv = Math.log10(Math.max(val, 1e-6));
      return plot.left + ((lv - logMin) / logSpan) * plot.width;
    }
    return plot.left + ((val - xDomMin) / linSpan) * plot.width;
  };
  const y = (val) => plot.top + plot.height - ((val - yDomMin) / ySpan) * plot.height;

  return {
    x,
    y,
    xTicks: scale === 'log' ? computeLogTicks(xDomMin, xDomMax) : computeNiceLinearTicks(xDomMin, xDomMax, 6),
    yTicks: computeNiceLinearTicks(yDomMin, yDomMax, 6),
  };
}

/** Models no other model beats on both tasks and intelligence, by ascending tasks. */
export function computePareto(points) {
  const sorted = [...points].sort((a, b) => b.tasks - a.tasks || b.index - a.index);
  const frontier = [];
  let bestIndex = -Infinity;
  for (const p of sorted) {
    if (p.index > bestIndex) {
      frontier.push(p);
      bestIndex = p.index;
    }
  }
  return frontier.reverse();
}
