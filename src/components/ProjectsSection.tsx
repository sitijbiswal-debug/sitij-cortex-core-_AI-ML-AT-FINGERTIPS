import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { PROJECTS, PROJECT_LEVELS, type ProjectLevel } from '../data/projects';
import { calculateProgressPercent } from '../utils/mlMath';
import projectsImg from '../assets/images/projects_capstone_lab_1798385549969.jpg';

interface ProjectsSectionProps {
  completedMilestones: string[];
  onToggleMilestone: (key: string) => void;
}

export function ProjectsSection({
  completedMilestones,
  onToggleMilestone,
}: ProjectsSectionProps) {
  const [level, setLevel] = useState<ProjectLevel>('All');
  const [expandedId, setExpandedId] = useState<string>(PROJECTS[0].id);
  const [imgFailed, setImgFailed] = useState(false);

  const doneSet = useMemo(() => new Set(completedMilestones), [completedMilestones]);

  const visibleProjects = useMemo(
    () => PROJECTS.filter((p) => level === 'All' || p.level === level),
    [level]
  );

  return (
    <section
      id="projects"
      className="border-b border-slate-200 bg-slate-50 py-16 lg:py-20 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial intro split */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Project Blueprints &amp; Build Sources
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Move beyond notebooks into portfolio-ready repositories. Each blueprint pairs a real open dataset with a clean folder layout and a persistent build checklist saved in your browser.
            </p>

            <div
              role="tablist"
              aria-label="Filter projects by level"
              className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-slate-800"
            >
              {PROJECT_LEVELS.map((opt) => {
                const active = level === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setLevel(opt)}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-200 dark:border-slate-800 dark:bg-slate-900">
              {imgFailed ? (
                <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-slate-600 dark:text-slate-400">
                  AI &amp; robotics engineering desk
                </div>
              ) : (
                <img
                  src={projectsImg}
                  alt="University AI and robotics desk with laptop, microcontroller board, calipers, and engineering notebook"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              )}
            </div>
          </div>
        </div>

        {/* Project Blueprints Accordion List */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {visibleProjects.map((project) => {
            const isExpanded = expandedId === project.id;
            const doneCount = project.milestones.filter((_, idx) =>
              doneSet.has(`${project.id}:${idx}`)
            ).length;
            const pct = calculateProgressPercent(doneCount, project.milestones.length);

            return (
              <article
                key={project.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <span>{project.level}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{project.duration}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="font-mono tabular-nums">
                          {doneCount}/{project.milestones.length} done ({pct}%)
                        </span>
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-50">
                        {project.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? '' : project.id)}
                      aria-expanded={isExpanded}
                      aria-label={
                        isExpanded
                          ? `Collapse ${project.title} checklist`
                          : `Expand ${project.title} checklist`
                      }
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.summary}
                  </p>

                  {/* Quiet unboxed stack list */}
                  <p className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Stack: {project.stack.join(' · ')}
                  </p>

                  {/* Subtle progress bar */}
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full bg-sky-600 transition-all duration-200 dark:bg-sky-400"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-slate-200 bg-slate-50/70 px-6 py-5 dark:border-slate-800 dark:bg-slate-900/40">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <p className="font-mono text-slate-600 dark:text-slate-300">
                        {project.repoGuide}
                      </p>
                      <a
                        href={project.datasetUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
                      >
                        Dataset: {project.datasetName}
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {project.milestones.map((step, idx) => {
                        const key = `${project.id}:${idx}`;
                        const checked = doneSet.has(key);
                        return (
                          <li key={key}>
                            <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggleMilestone(key)}
                                className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-sky-600 dark:border-slate-600 dark:accent-sky-400"
                              />
                              <span className={checked ? 'line-through text-slate-400 dark:text-slate-500' : ''}>
                                {step}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
