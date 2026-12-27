import { useMemo, useState } from 'react';
import { computeConfusionMetrics } from '../../utils/mlMath';

const PRESETS = [
  { id: 'balanced', label: 'Balanced Classifier', tp: 82, fp: 18, fn: 12, tn: 88 },
  { id: 'fraud', label: 'Imbalanced Fraud (95% Neg)', tp: 18, fp: 12, fn: 7, tn: 963 },
  { id: 'screener', label: 'High-Recall Screener', tp: 95, fp: 42, fn: 5, tn: 58 },
];

export function ConfusionMatrixLab() {
  const [tp, setTp] = useState(82);
  const [fp, setFp] = useState(18);
  const [fn, setFn] = useState(12);
  const [tn, setTn] = useState(88);

  const metrics = useMemo(
    () => computeConfusionMetrics({ tp, fp, fn, tn }),
    [tp, fp, fn, tn]
  );

  const applyPreset = (p: (typeof PRESETS)[number]) => {
    setTp(p.tp);
    setFp(p.fp);
    setFn(p.fn);
    setTn(p.tn);
  };

  const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              2×2 Confusion Matrix
            </h3>
            <p className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
              Total samples: {metrics.total}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-[auto_1fr_1fr] items-center gap-3 text-center">
            <div />
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Predicted Positive
            </div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Predicted Negative
            </div>

            <div className="pr-2 text-right text-xs font-semibold text-slate-500 dark:text-slate-400">
              Actual +
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900/80 dark:bg-emerald-950/50">
              <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                True Positive (TP)
              </p>
              <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-emerald-950 dark:text-emerald-200">
                {tp}
              </p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900/80 dark:bg-amber-950/40">
              <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                False Negative (FN)
              </p>
              <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-amber-950 dark:text-amber-200">
                {fn}
              </p>
            </div>

            <div className="pr-2 text-right text-xs font-semibold text-slate-500 dark:text-slate-400">
              Actual −
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-5 dark:border-rose-900/80 dark:bg-rose-950/40">
              <p className="text-xs font-semibold text-rose-800 dark:text-rose-300">
                False Positive (FP)
              </p>
              <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-rose-950 dark:text-rose-200">
                {fp}
              </p>
            </div>
            <div className="rounded-xl border border-sky-200 bg-sky-50 p-5 dark:border-sky-900/80 dark:bg-sky-950/40">
              <p className="text-xs font-semibold text-sky-800 dark:text-sky-300">
                True Negative (TN)
              </p>
              <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-sky-950 dark:text-sky-200">
                {tn}
              </p>
            </div>
          </div>
        </div>

        {/* Live derived metrics table */}
        <div className="grid grid-cols-2 gap-4 border-t border-slate-200 pt-5 sm:grid-cols-3 dark:border-slate-800">
          {[
            { label: 'Accuracy', value: pct(metrics.accuracy), note: '(TP+TN) / N' },
            { label: 'Precision', value: pct(metrics.precision), note: 'TP / (TP+FP)' },
            { label: 'Recall (TPR)', value: pct(metrics.recall), note: 'TP / (TP+FN)' },
            { label: 'F1-Score', value: pct(metrics.f1), note: 'Harmonic mean' },
            { label: 'Specificity', value: pct(metrics.specificity), note: 'TN / (TN+FP)' },
            { label: 'Balanced Acc.', value: pct(metrics.balancedAccuracy), note: '(TPR+TNR) / 2' },
          ].map((m) => (
            <div key={m.label}>
              <p className="text-xs text-slate-500 dark:text-slate-400">{m.label}</p>
              <p className="mt-0.5 font-mono text-xl font-semibold tabular-nums text-slate-900 dark:text-slate-50">
                {m.value}
              </p>
              <p className="font-mono text-[11px] text-slate-400 dark:text-slate-500">{m.note}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-950">
        <div className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Quick Scenarios
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-500 hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {[
            { id: 'cm-tp', label: 'True Positives (TP)', val: tp, set: setTp, max: 300 },
            { id: 'cm-fp', label: 'False Positives (FP)', val: fp, set: setFp, max: 300 },
            { id: 'cm-fn', label: 'False Negatives (FN)', val: fn, set: setFn, max: 300 },
            { id: 'cm-tn', label: 'True Negatives (TN)', val: tn, set: setTn, max: 1000 },
          ].map((ctrl) => (
            <div key={ctrl.id}>
              <div className="flex items-center justify-between text-sm">
                <label htmlFor={ctrl.id} className="font-medium text-slate-900 dark:text-slate-100">
                  {ctrl.label}
                </label>
                <span className="font-mono tabular-nums text-sky-700 dark:text-sky-400">
                  {ctrl.val}
                </span>
              </div>
              <input
                id={ctrl.id}
                type="range"
                min="0"
                max={ctrl.max}
                step="1"
                value={ctrl.val}
                onChange={(e) => ctrl.set(parseInt(e.target.value, 10))}
                className="mt-1.5 w-full accent-sky-600 dark:accent-sky-400"
              />
            </div>
          ))}
        </div>

        <p className="border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
          Notice how the <strong className="font-semibold text-slate-800 dark:text-slate-200">Imbalanced Fraud</strong> preset reports over 98% accuracy even when precision and F1 are far lower. Always pair F1 or Balanced Accuracy with Recall on skewed datasets.
        </p>
      </div>
    </div>
  );
}
