import { useState } from 'react';
import { ActivationLab } from './labs/ActivationLab';
import { ConfusionMatrixLab } from './labs/ConfusionMatrixLab';
import { GradientDescentLab } from './labs/GradientDescentLab';

type LabId = 'gradient' | 'activation' | 'metrics';

const LAB_TABS: Array<{ id: LabId; label: string; subtitle: string }> = [
  { id: 'gradient', label: 'Gradient Descent', subtitle: 'Optimizer step behavior' },
  { id: 'activation', label: 'Activation Functions', subtitle: 'Curves & derivatives' },
  { id: 'metrics', label: 'Confusion Matrix', subtitle: 'Precision, Recall & F1' },
];

export function TutorialsSection() {
  const [activeLab, setActiveLab] = useState<LabId>('gradient');

  return (
    <section
      id="tutorials"
      className="border-b border-slate-200 bg-white py-16 lg:py-20 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Interactive Tutorials Lab
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
            Adjust hyperparameters directly in your browser to build intuition before coding in PyTorch or scikit-learn. Every plot updates instantaneously with zero external compute.
          </p>
        </div>

        {/* Lab selector tabs */}
        <div
          role="tablist"
          aria-label="Select interactive ML tutorial"
          className="mt-8 grid grid-cols-1 gap-2 rounded-xl bg-slate-100 p-1.5 sm:grid-cols-3 dark:bg-slate-900"
        >
          {LAB_TABS.map((tab) => {
            const active = activeLab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveLab(tab.id)}
                className={`rounded-lg px-4 py-3 text-left transition-colors ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <p className="text-sm font-semibold">{tab.label}</p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {tab.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-6">
          {activeLab === 'gradient' && <GradientDescentLab />}
          {activeLab === 'activation' && <ActivationLab />}
          {activeLab === 'metrics' && <ConfusionMatrixLab />}
        </div>
      </div>
    </section>
  );
}
