import { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { RESOURCES, RESOURCE_CATEGORIES, type ResourceCategory } from '../data/resources';
import studyDeskImg from '../assets/images/study_materials_desk_1798385551471.jpg';

export function ResourcesSection() {
  const [category, setCategory] = useState<ResourceCategory>('All');
  const [imgFailed, setImgFailed] = useState(false);

  const visibleResources = useMemo(
    () => RESOURCES.filter((r) => category === 'All' || r.category === category),
    [category]
  );

  return (
    <section
      id="resources"
      className="border-b border-slate-200 bg-white py-16 lg:py-20 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left sticky editorial rail */}
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Study Materials &amp; Open Sources
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Hand-picked textbooks, university courses, benchmark datasets, and reproducible Python tooling — all free or open source.
            </p>

            <div className="mt-6 aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
              {imgFailed ? (
                <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  Study textbooks and algorithm notes
                </div>
              ) : (
                <img
                  src={studyDeskImg}
                  alt="Overhead flatlay of mathematics textbooks, cobalt blue algorithm diagrams, and graph paper on a slate desk"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              )}
            </div>

            <div
              role="tablist"
              aria-label="Filter study materials by category"
              className="mt-6 flex flex-wrap gap-1.5"
            >
              {RESOURCE_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right hairline-separated resource list */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {visibleResources.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start justify-between gap-6 py-5 transition-colors hover:bg-slate-50/80 sm:px-3 dark:hover:bg-slate-900/50"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span>{item.category}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.author}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.cost}</span>
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-slate-900 group-hover:text-sky-700 dark:text-slate-100 dark:group-hover:text-sky-400">
                      {item.title}
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>
                  <ExternalLink
                    className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-sky-600 dark:group-hover:text-sky-400"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
