import { useMemo, useState } from 'react';
import {
  ACTIVATIONS,
  evaluateActivation,
  sampleActivationCurve,
  type ActivationId,
} from '../../utils/mlMath';

const SVG_W = 640;
const SVG_H = 340;
const PAD = { top: 24, right: 24, bottom: 40, left: 48 };

const ACTIVATION_LIST = Object.values(ACTIVATIONS);

export function ActivationLab() {
  const [activationId, setActivationId] = useState<ActivationId>('gelu');
  const [probeX, setProbeX] = useState<number>(0.75);
  const [leakyAlpha, setLeakyAlpha] = useState<number>(0.15);
  const [showDerivative, setShowDerivative] = useState<boolean>(true);

  const def = ACTIVATIONS[activationId];
  const samples = useMemo(
    () => sampleActivationCurve(activationId, -4, 4, 161, leakyAlpha),
    [activationId, leakyAlpha]
  );

  const probe = useMemo(
    () => evaluateActivation(activationId, probeX, leakyAlpha),
    [activationId, probeX, leakyAlpha]
  );

  const minX = -4;
  const maxX = 4;
  const minY = activationId === 'sigmoid' ? -0.3 : activationId === 'tanh' ? -1.4 : -2.2;
  const maxY = activationId === 'sigmoid' || activationId === 'tanh' ? 1.4 : 4.2;

  const plotW = SVG_W - PAD.left - PAD.right;
  const plotH = SVG_H - PAD.top - PAD.bottom;

  const sx = (x: number) => PAD.left + ((x - minX) / (maxX - minX)) * plotW;
  const sy = (y: number) => PAD.top + plotH - ((y - minY) / (maxY - minY)) * plotH;

  const fnPath = samples
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.x).toFixed(1)},${sy(Math.max(minY, Math.min(maxY, p.y))).toFixed(1)}`)
    .join(' ');

  const dyPath = samples
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${sx(p.x).toFixed(1)},${sy(Math.max(minY, Math.min(maxY, p.dy))).toFixed(1)}`)
    .join(' ');

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-8 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-sm font-semibold text-slate-900 dark:text-slate-100">
              {def.formulaLabel}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Output range: <span className="font-mono">{def.rangeLabel}</span>
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="inline-flex items-center gap-1.5 text-sky-700 dark:text-sky-400">
              <span className="inline-block h-0.5 w-4 bg-sky-600 dark:bg-sky-400" aria-hidden="true" />
              f(x)
            </span>
            {showDerivative && (
              <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-500" aria-hidden="true" />
                f&apos;(x)
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            role="img"
            aria-label={`${def.label} activation and derivative plot`}
            className="h-auto w-full min-w-[320px] select-none"
          >
            {/* Zero reference axes */}
            <line
              x1={PAD.left}
              y1={sy(0)}
              x2={SVG_W - PAD.right}
              y2={sy(0)}
              className="stroke-slate-300 dark:stroke-slate-700"
              strokeWidth="1.2"
            />
            <line
              x1={sx(0)}
              y1={PAD.top}
              x2={sx(0)}
              y2={SVG_H - PAD.bottom}
              className="stroke-slate-300 dark:stroke-slate-700"
              strokeWidth="1.2"
            />

            {/* X ticks */}
            {[-4, -2, 0, 2, 4].map((x) => (
              <text
                key={x}
                x={sx(x)}
                y={SVG_H - PAD.bottom + 18}
                textAnchor="middle"
                className="fill-slate-500 font-mono text-[11px] tabular-nums dark:fill-slate-400"
              >
                {x}
              </text>
            ))}

            {/* Probe vertical guideline */}
            <line
              x1={sx(probeX)}
              y1={PAD.top}
              x2={sx(probeX)}
              y2={SVG_H - PAD.bottom}
              className="stroke-slate-300 dark:stroke-slate-700"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Derivative curve */}
            {showDerivative && (
              <path
                d={dyPath}
                fill="none"
                className="stroke-amber-500 dark:stroke-amber-400"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
            )}

            {/* Main activation curve */}
            <path
              d={fnPath}
              fill="none"
              className="stroke-sky-600 dark:stroke-sky-400"
              strokeWidth="2.75"
            />

            {/* Probe dots */}
            <circle
              cx={sx(probeX)}
              cy={sy(Math.max(minY, Math.min(maxY, probe.y)))}
              r="6"
              className="fill-sky-600 stroke-white dark:fill-sky-400 dark:stroke-slate-950"
              strokeWidth="2"
            />
            {showDerivative && (
              <circle
                cx={sx(probeX)}
                cy={sy(Math.max(minY, Math.min(maxY, probe.dy)))}
                r="5"
                className="fill-amber-500 stroke-white dark:fill-amber-400 dark:stroke-slate-950"
                strokeWidth="2"
              />
            )}
          </svg>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-4 border-t border-slate-200 pt-4 dark:border-slate-800">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Input x</p>
            <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {probeX.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Output f(x)</p>
            <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-sky-700 dark:text-sky-400">
              {probe.y.toFixed(4)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400">Gradient f&apos;(x)</p>
            <p className="mt-0.5 font-mono text-base font-semibold tabular-nums text-amber-700 dark:text-amber-400">
              {probe.dy.toFixed(4)}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="space-y-5">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Activation Function
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {ACTIVATION_LIST.map((item) => {
                const active = item.id === activationId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivationId(item.id)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="probe-x-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                Probe Input (x)
              </label>
              <span className="font-mono tabular-nums text-sky-700 dark:text-sky-400">
                {probeX.toFixed(2)}
              </span>
            </div>
            <input
              id="probe-x-slider"
              type="range"
              min="-3.8"
              max="3.8"
              step="0.05"
              value={probeX}
              onChange={(e) => setProbeX(parseFloat(e.target.value))}
              className="mt-2 w-full accent-sky-600 dark:accent-sky-400"
            />
          </div>

          {activationId === 'leakyRelu' && (
            <div>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="alpha-slider" className="font-semibold text-slate-900 dark:text-slate-100">
                  Negative Slope (α)
                </label>
                <span className="font-mono tabular-nums text-sky-700 dark:text-sky-400">
                  {leakyAlpha.toFixed(2)}
                </span>
              </div>
              <input
                id="alpha-slider"
                type="range"
                min="0.01"
                max="0.45"
                step="0.01"
                value={leakyAlpha}
                onChange={(e) => setLeakyAlpha(parseFloat(e.target.value))}
                className="mt-2 w-full accent-sky-600 dark:accent-sky-400"
              />
            </div>
          )}

          <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200">
            <input
              type="checkbox"
              checked={showDerivative}
              onChange={(e) => setShowDerivative(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-sky-600"
            />
            Show derivative curve f&apos;(x)
          </label>
        </div>

        <p className="border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
          {def.summary}
        </p>
      </div>
    </div>
  );
}
