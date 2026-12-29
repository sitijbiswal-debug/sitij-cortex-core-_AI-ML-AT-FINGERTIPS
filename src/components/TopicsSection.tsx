import { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Circle, Search, X } from 'lucide-react';
import { TOPICS, TRACK_OPTIONS, type TopicItem, type TrackId } from '../data/curriculum';
import { filterByQueryAndCategory } from '../utils/mlMath';
import { TopicDrawer } from './TopicDrawer';

interface TopicsSectionProps {
  completedIds: string[];
  onToggleComplete: (topicId: string) => void;
}

export function TopicsSection({ completedIds, onToggleComplete }: TopicsSectionProps) {
  const [selectedTrack, setSelectedTrack] = useState<TrackId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTopic, setActiveTopic] = useState<TopicItem | null>(null);

  const filteredTopics = useMemo(
    () =>
      filterByQueryAndCategory(
        TOPICS,
        searchQuery,
        (topic) => selectedTrack === 'all' || topic.track === selectedTrack
      ),
    [selectedTrack, searchQuery]
  );

  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  return (
    <section
      id="topics"
      className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Essential AI &amp; ML Curriculum
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
              Twelve core B.Tech modules with key derivations, starter Python/PyTorch code, and curated open references. Select any topic to inspect notes or mark progress.
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-sm tabular-nums text-slate-500 dark:text-slate-400">
            <span>
              Showing {filteredTopics.length} of {TOPICS.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-700 dark:text-emerald-400">
              {completedSet.size} done
            </span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter curriculum by track"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
          >
            {TRACK_OPTIONS.map((option) => {
              const active = selectedTrack === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTrack(option.id)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="topic-search" className="sr-only">
              Search topics
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="topic-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics, SVD, RAG..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear topic search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Topics Grid */}
        {filteredTopics.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-white px-6 py-14 text-center dark:border-slate-800 dark:bg-slate-950">
            <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
              No matching topics found
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Try clearing your search term or switching back to All Topics.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedTrack('all');
                setSearchQuery('');
              }}
              className="mt-5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredTopics.map((topic) => {
              const isDone = completedSet.has(topic.id);
              return (
                <article
                  key={topic.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-sky-500/60 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-sky-400/60"
                >
                  <div>
                    {/* Quiet unboxed metadata line */}
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono tabular-nums">{topic.number}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{topic.trackLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{topic.semester}</span>
                    </p>

                    <h3 className="mt-2.5 text-lg font-semibold leading-snug text-slate-900 dark:text-slate-50">
                      {topic.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {topic.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => onToggleComplete(topic.id)}
                      aria-label={
                        isDone
                          ? `Mark ${topic.title} incomplete`
                          : `Mark ${topic.title} complete`
                      }
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                        isDone
                          ? 'text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300'
                          : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Circle className="h-4 w-4" aria-hidden="true" />
                      )}
                      {isDone ? 'Completed' : 'Mark done'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTopic(topic)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 transition-colors hover:text-sky-800 whitespace-nowrap shrink-0 dark:text-sky-400 dark:hover:text-sky-300"
                    >
                      Open Notes
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <TopicDrawer
        topic={activeTopic}
        completed={activeTopic ? completedSet.has(activeTopic.id) : false}
        onToggleComplete={onToggleComplete}
        onClose={() => setActiveTopic(null)}
      />
    </section>
  );
}
