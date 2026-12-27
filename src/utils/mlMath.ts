export type LossFunctionId = 'quadratic' | 'doubleWell' | 'asymmetric';

export interface LossFunctionDef {
  id: LossFunctionId;
  label: string;
  formulaLabel: string;
  domain: [number, number];
  defaultX0: number;
  defaultLr: number;
  fn: (x: number) => number;
  grad: (x: number) => number;
  optimumNote: string;
}

export const LOSS_FUNCTIONS: Record<LossFunctionId, LossFunctionDef> = {
  quadratic: {
    id: 'quadratic',
    label: 'Convex Quadratic',
    formulaLabel: 'L(x) = 0.5(x - 0.5)² + 0.4',
    domain: [-4.5, 5.5],
    defaultX0: -3.4,
    defaultLr: 0.25,
    fn: (x) => 0.5 * (x - 0.5) * (x - 0.5) + 0.4,
    grad: (x) => x - 0.5,
    optimumNote: 'Global minimum at x = 0.5 (L = 0.40)',
  },
  doubleWell: {
    id: 'doubleWell',
    label: 'Non-Convex Double Well',
    formulaLabel: 'L(x) = 0.12x⁴ - 0.9x² + 0.2x + 2.5',
    domain: [-3.6, 3.6],
    defaultX0: -0.25,
    defaultLr: 0.12,
    fn: (x) => 0.12 * x ** 4 - 0.9 * x * x + 0.2 * x + 2.5,
    grad: (x) => 0.48 * x ** 3 - 1.8 * x + 0.2,
    optimumNote: 'Two valleys: deeper minimum near x ≈ -2.0',
  },
  asymmetric: {
    id: 'asymmetric',
    label: 'Rippled Valley',
    formulaLabel: 'L(x) = 0.22x² + 0.65sin(2.1x) + 1.2',
    domain: [-4.5, 4.5],
    defaultX0: 3.6,
    defaultLr: 0.15,
    fn: (x) => 0.22 * x * x + 0.65 * Math.sin(2.1 * x) + 1.2,
    grad: (x) => 0.44 * x + 0.65 * 2.1 * Math.cos(2.1 * x),
    optimumNote: 'Global minimum near x ≈ -0.68 with local traps',
  },
};

export interface DescentPoint {
  step: number;
  x: number;
  loss: number;
  gradient: number;
}

export type ConvergenceStatus = 'converged' | 'descending' | 'diverging';

export function computeGradientDescentStep(
  lossId: LossFunctionId,
  x: number,
  learningRate: number
): { nextX: number; grad: number; loss: number; clamped: boolean } {
  const def = LOSS_FUNCTIONS[lossId];
  const grad = def.grad(x);
  const rawNext = x - learningRate * grad;
  const maxAbs = Math.max(Math.abs(def.domain[0]), Math.abs(def.domain[1])) * 1.4;
  const clamped = !Number.isFinite(rawNext) || Math.abs(rawNext) > maxAbs;
  const nextX = clamped
    ? Math.sign(Number.isFinite(rawNext) ? rawNext : x || 1) * maxAbs
    : rawNext;
  return {
    nextX,
    grad,
    loss: def.fn(nextX),
    clamped,
  };
}

export function runGradientDescentTrajectory(
  lossId: LossFunctionId,
  x0: number,
  learningRate: number,
  steps: number
): DescentPoint[] {
  const def = LOSS_FUNCTIONS[lossId];
  const safeSteps = Math.max(0, Math.min(steps, 60));
  const points: DescentPoint[] = [
    {
      step: 0,
      x: x0,
      loss: def.fn(x0),
      gradient: def.grad(x0),
    },
  ];
  let currX = x0;
  for (let i = 1; i <= safeSteps; i++) {
    const res = computeGradientDescentStep(lossId, currX, learningRate);
    currX = res.nextX;
    points.push({
      step: i,
      x: currX,
      loss: res.loss,
      gradient: def.grad(currX),
    });
    if (res.clamped) break;
  }
  return points;
}

export function classifyConvergence(points: DescentPoint[]): ConvergenceStatus {
  if (points.length === 0) return 'descending';
  const last = points[points.length - 1];
  const first = points[0];
  if (Math.abs(last.gradient) < 0.025) return 'converged';
  if (points.length >= 2 && last.loss > first.loss * 1.35 + 1.0) return 'diverging';
  if (points.length >= 3) {
    const prev = points[points.length - 2];
    if (Math.abs(last.x - prev.x) > 4.5) return 'diverging';
  }
  return 'descending';
}

export type ActivationId = 'relu' | 'leakyRelu' | 'sigmoid' | 'tanh' | 'gelu';

export interface ActivationDef {
  id: ActivationId;
  label: string;
  formulaLabel: string;
  rangeLabel: string;
  summary: string;
}

export const ACTIVATIONS: Record<ActivationId, ActivationDef> = {
  relu: {
    id: 'relu',
    label: 'ReLU',
    formulaLabel: 'f(x) = max(0, x)',
    rangeLabel: '[0, ∞)',
    summary: 'Default hidden-layer activation in CNNs and MLPs; fast and sparse, though negative inputs output zero gradient.',
  },
  leakyRelu: {
    id: 'leakyRelu',
    label: 'Leaky ReLU',
    formulaLabel: 'f(x) = x if x > 0 else αx',
    rangeLabel: '(-∞, ∞)',
    summary: 'Prevents dead neurons by preserving a small slope α for negative activations.',
  },
  sigmoid: {
    id: 'sigmoid',
    label: 'Sigmoid',
    formulaLabel: 'σ(x) = 1 / (1 + e⁻ˣ)',
    rangeLabel: '(0, 1)',
    summary: 'Maps logits to probabilities for binary outputs; saturates at extremes causing vanishing gradients.',
  },
  tanh: {
    id: 'tanh',
    label: 'Tanh',
    formulaLabel: 'f(x) = (eˣ - e⁻ˣ) / (eˣ + e⁻ˣ)',
    rangeLabel: '(-1, 1)',
    summary: 'Zero-centered sigmoid variant often preferred in recurrent cells and normalized residual blocks.',
  },
  gelu: {
    id: 'gelu',
    label: 'GELU',
    formulaLabel: 'f(x) ≈ 0.5x(1 + tanh(√(2/π)(x + 0.044715x³)))',
    rangeLabel: '(-0.17, ∞)',
    summary: 'Smooth probabilistic gating used in BERT, GPT, and modern Vision Transformers.',
  },
};

export function evaluateActivation(
  id: ActivationId,
  x: number,
  leakyAlpha = 0.1
): { y: number; dy: number } {
  switch (id) {
    case 'relu':
      return {
        y: x > 0 ? x : 0,
        dy: x > 0 ? 1 : 0,
      };
    case 'leakyRelu':
      return {
        y: x > 0 ? x : leakyAlpha * x,
        dy: x > 0 ? 1 : leakyAlpha,
      };
    case 'sigmoid': {
      const s = 1 / (1 + Math.exp(-Math.max(-40, Math.min(40, x))));
      return { y: s, dy: s * (1 - s) };
    }
    case 'tanh': {
      const t = Math.tanh(x);
      return { y: t, dy: 1 - t * t };
    }
    case 'gelu': {
      const k = Math.sqrt(2 / Math.PI);
      const inner = k * (x + 0.044715 * x ** 3);
      const th = Math.tanh(inner);
      const y = 0.5 * x * (1 + th);
      const sech2 = 1 - th * th;
      const dInner = k * (1 + 3 * 0.044715 * x * x);
      const dy = 0.5 * (1 + th) + 0.5 * x * sech2 * dInner;
      return { y, dy };
    }
  }
}

export function sampleActivationCurve(
  id: ActivationId,
  minX = -4,
  maxX = 4,
  count = 121,
  leakyAlpha = 0.1
): Array<{ x: number; y: number; dy: number }> {
  const step = (maxX - minX) / (count - 1);
  const pts: Array<{ x: number; y: number; dy: number }> = [];
  for (let i = 0; i < count; i++) {
    const x = minX + i * step;
    const { y, dy } = evaluateActivation(id, x, leakyAlpha);
    pts.push({ x, y, dy });
  }
  return pts;
}

export interface ConfusionCounts {
  tp: number;
  fp: number;
  fn: number;
  tn: number;
}

export interface ClassificationMetrics {
  total: number;
  accuracy: number;
  precision: number;
  recall: number;
  specificity: number;
  f1: number;
  fpr: number;
  balancedAccuracy: number;
}

export function computeConfusionMetrics(counts: ConfusionCounts): ClassificationMetrics {
  const tp = Math.max(0, Math.round(counts.tp));
  const fp = Math.max(0, Math.round(counts.fp));
  const fn = Math.max(0, Math.round(counts.fn));
  const tn = Math.max(0, Math.round(counts.tn));
  const total = tp + fp + fn + tn;

  const accuracy = total > 0 ? (tp + tn) / total : 0;
  const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
  const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
  const specificity = tn + fp > 0 ? tn / (tn + fp) : 0;
  const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
  const fpr = fp + tn > 0 ? fp / (fp + tn) : 0;
  const balancedAccuracy = (recall + specificity) / 2;

  return {
    total,
    accuracy,
    precision,
    recall,
    specificity,
    f1,
    fpr,
    balancedAccuracy,
  };
}

export function calculateProgressPercent(completedCount: number, totalCount: number): number {
  if (totalCount <= 0) return 0;
  const bounded = Math.max(0, Math.min(completedCount, totalCount));
  return Math.round((bounded / totalCount) * 100);
}

export function filterByQueryAndCategory<T extends { title: string; summary: string; tags?: string[] }>(
  items: T[],
  query: string,
  matchesCategory: (item: T) => boolean
): T[] {
  const trimmed = query.trim().toLowerCase();
  return items.filter((item) => {
    if (!matchesCategory(item)) return false;
    if (!trimmed) return true;
    const haystack = [
      item.title,
      item.summary,
      ...(item.tags ?? []),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(trimmed);
  });
}
