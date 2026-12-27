import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  StepForward,
  TrendingDown,
} from 'lucide-react';
import {
  LOSS_FUNCTIONS,
  classifyConvergence,
  runGradientDescentTrajectory,
  type LossFunctionId,
} from '../../utils/mlMath';

const SVG_W = 640;
const SVG_H = 340;
const PAD = { top: 24, right: 24, bottom: 40, left: 48 };

export function GradientDescentLab() {
  const [lossId, setLossId] = useState<LossFunctionId>('quadratic');
  const [learningRate, setLearningRate] = useState<number>(LOSS_FUNCTIONS.quadratic.defaultLr);
  const [x0, setX0] = useState<number>(LOSS_FUNCTIONS.quadratic.defaultX0);
  const [maxSteps, setMaxSteps] = useState<number>(12);
  const [playing, setPlaying] = useState<boolean>(false);

  const def = LOSS_FUNCTIONS[lossId];

  const trajectory = useMemo(
    () => runGradientDescentTrajectory(lossId, x0, learningRate, maxSteps),
    [lossId, x0, learningRate, maxSteps]
  );

  const status = useMemo(() => classifyConvergence(trajectory), [trajectory]);
  const latest = trajectory[trajectory.length - 1];

  useEffect(() => {
    if (!playing) return;
    if (maxSteps >= 35 || status === 'converged' || status === 'diverging') {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setMaxSteps((prev) => Math.min(prev + 1, 35));
    }, 260);
    return () => window.clearTimeout(timer);
  }, [playing, maxSteps, status]);

  const handleSelectLoss = (id: LossFunctionId) => {
    setPlaying(false);
    setLossId(id);
    setLearningRate(LOSS_FUNCTIONS[id].defaultLr);
    setX0(LOSS_FUNCTIONS[id].defaultX0);
    setMaxSteps(8);
  };

  const handleReset = () => {
    setPlaying(false);
    setLearningRate(def.defaultLr);
    setX0(def.defaultX0);
    setMaxSteps(1);
  };

  // Build SVG scaling
  const [minX, maxX] = def.domain;
  const curveSamples = useMemo(() => {
    const pts: Array<{ x: number; y: number }> = [];
    const n = 140;
    for (let i = 0; i <= n; i++) {
      const x = minX + ((maxX - minX) * i) / n;
      pts.push({ x, y: def.fn(x) });
    }
    return pts;
  }, [def, minX, maxX]);

  const yValues = curveSamples.map((p) => p.y);
  const rawMinY = Math.min(...yValues);
  const rawMaxY = Math.max(...yValues);
  const yPad = (rawMaxY - rawMinY) * 0.14 + 0.3;
  const minY = Math.max(-0.5, rawMinY - yPad);
  const maxY = rawMaxY + yPad;

  const plotW = SVG_W - PAD.left - PAD.right;
  const plotH = SVG_H - PAD.top - PAD.bottom;

  const sx = (x: number) => PAD.left + ((x - minX) / (maxX - minX)) * plotW;
  const sy = (y: number) => {
    const clampedY = Math.max(minY - 0.5, Math.min(maxY + 0.5, y));
    return PAD.top + plotH - ((clampedY - minY) / (maxY - minY)) * plotH;
  };

  const curvePath = curveSamples
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`)
    .join(' ');

  const pathPoints = trajectory
    .map((p) => `${sx(Math.max(minX, Math.min(maxX, p.x))).toFixed(1)},${sy(p.loss).toFixed(1)}`)
    .join(' ');

  const xTicks = 5;
  const yTicks = 4;

  // Tangent line segment at latest point
  const tangentDx = 0.85;
  const tx1 = latest.x - tangentDx;
  const ty1 = latest.loss - latest.gradient * tangentDx;
  const tx2 = latest.x + tangentDx;
  const ty2 = latest.loss + latest.gradient * tangentDx;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left 65%: Interactive Stage */}
      <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-8 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
              {def.formulaLabel}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {def.optimumNote}
            </p>
          </div>
          <div
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              status === 'converged'
                ? 'text-emerald-700 dark:text-emerald-400'
                : status === 'diverging'
                  ? 'text-rose-700 dark:text-rose-400'
                  : 'text-sky-700 dark:text-sky-400'
            }`}
          >
            {status === 'converged' ? (
              <>
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Converged
              </>
            ) : status === 'diverging' ? (
              <>
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                Oscillating / Diverging
              </>
            ) : (
              <>
                <TrendingDown className="h-4 w-4" aria-hidden="true" />
                Descending
              </>
            )}
          </div>
        </div>

        <div className="mt-4 w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            role="img"
            aria-label={`Gradient descent plot on ${def.label} with ${trajectory.length - 1} steps`}
            className="h-auto w-full min-w-[320px] select-none"
          >
            {/* Gridlines */}
            {Array.from({ length: yTicks + 1 }).map((_, idx) => {
              const val = minY + ((maxY - minY) * idx) / yTicks;
              const y = sy(val);
              return (
                <g key={`y-${idx}`}>
                  <line
                    x1={PAD.left}
                    y1={y}
                    x2={SVG_W - PAD.right}
                    y2={y}
                    className="stroke-slate-200 dark:stroke-slate-800"
                    strokeWidth="1"
                  />
                  <text
                    x={PAD.left - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-slate-500 font-mono text-[11px] tabular-nums dark:fill-slate-400"
                  >
                    {val.toFixed(1)}
                  </text>
                </g>
              );
            })}

            {Array.from({ length: xTicks + 1 }).map((_, idx) => {
              const val = minX + ((maxX - minX) * idx) / xTicks;
              const x = sx(val);
              return (
                <g key={`x-${idx}`}>
                  <line
                    x1={x}
                    y1={PAD.top}
                    x2={x}
                    y2={SVG_H - PAD.bottom}
                    className="stroke-slate-100 dark:stroke-slate-800/60"
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={SVG_H - PAD.bottom + 18}
                    textAnchor="middle"
                    className="fill-slate-500 font-mono text-[11px] tabular-nums dark:fill-slate-400"
                  >
                    {val.toFixed(1)}
                  </text>
                </g>
              );
            })}

            {/* Axes labels */}
            <text
              x={PAD.left + plotW / 2}
              y={SVG_H - 6}
              textAnchor="middle"
              className="fill-slate-600 text-[11px] font-medium dark:fill-slate-300"
            >
              Parameter x
            </text>
            <text
              x={14}
              y={PAD.top + plotH / 2}
              textAnchor="middle"
              transform={`rotate(-90 14 ${PAD.top + plotH / 2})`}
              className="fill-slate-600 text-[11px] font-medium dark:fill-slate-300"
            >
              Loss L(x)
            </text>

            {/* Loss curve */}
            <path
              d={curvePath}
              fill="none"
              className="stroke-slate-700 dark:stroke-slate-300"
              strokeWidth="2.5"
            />

            {/* Tangent slope line at active iterate */}
            <line
              x1={sx(Math.max(minX, Math.min(maxX, tx1)))}
              y1={sy(ty1)}
              x2={sx(Math.max(minX, Math.min(maxX, tx2)))}
              y2={sy(ty2)}
              className="stroke-amber-500 dark:stroke-amber-400"
              strokeWidth="1.75"
              strokeDasharray="4 3"
            />

            {/* Descent trajectory */}
            {trajectory.length > 1 && (
              <polyline
                points={pathPoints}
                fill="none"
                className="stroke-sky-600 dark:stroke-sky-400"
                strokeWidth="2"
                strokeOpacity="0.8"
              />
            )}

            {trajectory.map((pt, idx) => {
              const isLast = idx === trajectory.length - 1;
              const cx = sx(Math.max(minX, Math.min(maxX, pt.x)));
              const cy = sy(pt.loss);
              return (
                <circle
                  key={pt.step}
                  cx={cx}
                  cy={cy}
                  r={isLast ? 6.5 : 3.2}
                  className={
                    isLast
                      ? 'fill-sky-600 stroke-white dark:fill-sky-400 dark:stroke-slate-950'
                      : 'fill-sky-500/70 dark:fill-sky-400/70'
                  }
                  strokeWidth={isLast ? 2 : 0}
                />
              );
            })}
          </svg>
        </div>

        {/* Live numerical readout row */}
        <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-200 pt-4 sm:grid-cols-4 dark:border-slate-800">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Iteration</p>
            <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {latest.step}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Current x</p>
            <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {latest.x.toFixed(3)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Loss L(x)</p>
            <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {latest.loss.toFixed(3)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Gradient ∇L</p>
            <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {latest.gradient.toFixed(3)}
            </p>
          </div>
        </div>
      </div>

      {/* Right 35%: Controls & Concept Deck */}
      <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="space-y-5">
          <div>
            <label
              htmlFor="loss-select"
              className="block text-sm font-semibold text-slate-900 dark:text-slate-100"
            >
              Loss Landscape
            </label>
            <select
              id="loss-select"
              value={lossId}
              onChange={(e) => handleSelectLoss(e.target.value as LossFunctionId)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              {Object.values(LOSS_FUNCTIONS).map((fn) => (
                <option key={fn.id} value={fn.id}>
                  {fn.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="lr-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Learning Rate (η)
              </label>
              <span className="font-mono tabular-nums text-sky-700 dark:text-sky-400">
                {learningRate.toFixed(2)}
              </span>
            </div>
            <input
              id="lr-slider"
              type="range"
              min="0.02"
              max="2.20"
              step="0.01"
              value={learningRate}
              onChange={(e) => setLearningRate(parseFloat(e.target.value))}
              className="mt-2 w-full accent-sky-600 dark:accent-sky-400"
            />
            <div className="mt-1 flex justify-between font-mono text-[11px] text-slate-400">
              <span>0.02 (slow)</span>
              <span>2.20 (unstable)</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="x0-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Initial Weight (x₀)
              </label>
              <span className="font-mono tabular-nums text-sky-700 dark:text-sky-400">
                {x0.toFixed(2)}
              </span>
            </div>
            <input
              id="x0-slider"
              type="range"
              min={def.domain[0] + 0.2}
              max={def.domain[1] - 0.2}
              step="0.05"
              value={x0}
              onChange={(e) => setX0(parseFloat(e.target.value))}
              className="mt-2 w-full accent-sky-600 dark:accent-sky-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="steps-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Iterations Shown
              </label>
              <span className="font-mono tabular-nums text-sky-700 dark:text-sky-400">
                {maxSteps} steps
              </span>
            </div>
            <input
              id="steps-slider"
              type="range"
              min="0"
              max="35"
              step="1"
              value={maxSteps}
              onChange={(e) => {
                setPlaying(false);
                setMaxSteps(parseInt(e.target.value, 10));
              }}
              className="mt-2 w-full accent-sky-600 dark:accent-sky-400"
            />
          </div>

          {/* Playback controls */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                if (!playing && maxSteps >= 35) setMaxSteps(0);
                setPlaying((p) => !p);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              {playing ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Play
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setMaxSteps((s) => Math.min(35, s + 1));
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <StepForward className="h-3.5 w-3.5" aria-hidden="true" />
              Step
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Next Update Step
            </p>
            <p className="mt-1 font-mono text-xs tabular-nums text-slate-800 dark:text-slate-200">
              xₜ₊₁ = {latest.x.toFixed(3)} − {learningRate.toFixed(2)} · ({latest.gradient.toFixed(3)})
            </p>
            <p className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-sky-700 dark:text-sky-400">
              = {(latest.x - learningRate * latest.gradient).toFixed(3)}
            </p>
          </div>
        </div>

        <p className="border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
          Try pushing η past <span className="font-mono">1.95</span> on the quadratic curve to observe oscillation and divergence, or switch to the Rippled Valley and move x₀ to see local minima traps.
        </p>
      </div>
    </div>
  );
}
