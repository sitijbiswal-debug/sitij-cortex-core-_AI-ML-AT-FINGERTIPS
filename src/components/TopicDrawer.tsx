import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Copy, ExternalLink, X } from 'lucide-react';
import type { TopicItem } from '../data/curriculum';

interface TopicDrawerProps {
  topic: TopicItem | null;
  completed: boolean;
  onToggleComplete: (topicId: string) => void;
  onClose: () => void;
}

export function TopicDrawer({
  topic,
  completed,
  onToggleComplete,
  onClose,
}: TopicDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    if (!topic) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [topic, onClose]);

  if (!topic) return null;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(topic.codeSnippet.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="topic-drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-950"
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
          <div className="min-w-0 text-xs text-slate-500 dark:text-slate-400">
            <span>Module {topic.number}</span>
            <span aria-hidden="true"> · </span>
            <span>{topic.trackLabel}</span>
            <span aria-hidden="true"> · </span>
            <span>{topic.semester}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close topic notes"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-8 p-6 sm:p-8">
          <div>
            <h2
              id="topic-drawer-title"
              className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50"
            >
              {topic.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {topic.summary}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
              <span>{topic.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{topic.estimatedHours} hrs study</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onToggleComplete(topic.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  completed
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400'
                    : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {completed ? 'Completed' : 'Mark Complete'}
              </button>
            </div>
          </div>

          {/* Key Formula */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Key Formulation
            </p>
            <p className="mt-2 font-mono text-base font-medium text-slate-900 sm:text-lg dark:text-sky-300">
              {topic.formula.expression}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {topic.formula.caption}
            </p>
          </div>

          {/* Syllabus */}
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Essential Syllabus Checklist
            </h3>
            <ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {topic.syllabus.map((point) => (
                <li
                  key={point}
                  className="py-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Code Example */}
          <div>
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {topic.codeSnippet.title}
              </h3>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Code
                  </>
                )}
              </button>
            </div>
            <pre className="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-xs leading-6 text-slate-100 dark:border-slate-800">
              <code>{topic.codeSnippet.code}</code>
            </pre>
          </div>

          {/* Study Links */}
          <div>
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
              Verified Study Materials
            </h3>
            <ul className="mt-3 space-y-3">
              {topic.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4 transition-colors hover:border-sky-500 hover:bg-slate-50 dark:border-slate-800 dark:hover:border-sky-500 dark:hover:bg-slate-900"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {link.label}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {link.provider} · {link.kind}
                      </p>
                    </div>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}
