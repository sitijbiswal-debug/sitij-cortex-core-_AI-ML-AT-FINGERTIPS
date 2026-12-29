import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import heroImage from '../assets/images/hero_aiml_workbench_1798385551031.jpg';
import { SITE_CONFIG } from '../data/site';

interface HeroSectionProps {
  completedTopics: number;
  totalTopics: number;
  completedHours: number;
  totalHours: number;
  completedMilestones: number;
  totalMilestones: number;
  totalProjects: number;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({
  completedTopics,
  totalTopics,
  completedHours,
  totalHours,
  completedMilestones,
  totalMilestones,
  totalProjects,
  onNavigate,
}: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const topicPct = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
  const milestonePct =
    totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;

  return (
    <section
      id="top"
      className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
              {SITE_CONFIG.tagline} · Curated by {SITE_CONFIG.author}
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl dark:text-slate-50">
              Core AI &amp; Machine Learning from math to production.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              A focused B.Tech CSE (AI &amp; ML) workspace pairing foundational algorithms, Python/PyTorch snippets, live browser labs, open textbooks, and portfolio-ready project blueprints — built for clarity, speed, and deep understanding.
            </p>

            {/* Primary actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                id="hero-explore-curriculum"
                onClick={() => onNavigate('topics')}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                Explore Curriculum
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                id="hero-open-lab"
                onClick={() => onNavigate('tutorials')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Open Interactive Lab
              </button>

              <a
                href={SITE_CONFIG.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:text-sky-700 whitespace-nowrap shrink-0 dark:text-slate-300 dark:hover:text-sky-400"
              >
                GitHub
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right visual anchor */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:h-full lg:min-h-[340px] dark:border-slate-800 dark:bg-slate-900">
              {imgFailed ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200 p-8 text-center dark:from-slate-900 dark:via-slate-800 dark:to-slate-950">
                  <svg
                    viewBox="0 0 240 120"
                    className="mb-3 h-24 w-48 text-sky-600 dark:text-sky-400"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 95 Q65 20 120 65 T230 30"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M10 105 Q70 50 120 80 T230 55"
                      stroke="currentColor"
                      strokeOpacity="0.4"
                      strokeWidth="1.5"
                    />
                    <circle cx="120" cy="65" r="5" fill="currentColor" />
                  </svg>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Loss surface &amp; neural coordinate geometry
                  </p>
                </div>
              ) : (
                <img
                  src={heroImage}
                  alt="Isometric scientific diagram of a smooth neural network loss landscape with cobalt blue contour grid lines"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-center transition-all dark:brightness-[0.92] dark:contrast-[1.04]"
                />
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip directly below hero split */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 md:grid-cols-4 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onNavigate('topics')}
            className="group text-left transition-colors"
          >
            <p className="text-xs font-medium text-slate-500 transition-colors group-hover:text-sky-700 dark:text-slate-400 dark:group-hover:text-sky-400">
              Curriculum Topics
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {completedTopics} / {totalTopics}
            </p>
            <div className="mt-2 h-1 w-full max-w-[160px] overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full bg-sky-600 transition-all duration-300 dark:bg-sky-400"
                style={{ width: `${topicPct}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              {topicPct}% completed locally
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('topics')}
            className="group text-left transition-colors"
          >
            <p className="text-xs font-medium text-slate-500 transition-colors group-hover:text-sky-700 dark:text-slate-400 dark:group-hover:text-sky-400">
              Estimated Study Time
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {completedHours} / {totalHours}h
            </p>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Across 4 core tracks
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('tutorials')}
            className="group text-left transition-colors"
          >
            <p className="text-xs font-medium text-slate-500 transition-colors group-hover:text-sky-700 dark:text-slate-400 dark:group-hover:text-sky-400">
              Interactive Labs
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              3 Live Labs
            </p>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Optimizer, activations, metrics
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="group text-left transition-colors"
          >
            <p className="text-xs font-medium text-slate-500 transition-colors group-hover:text-sky-700 dark:text-slate-400 dark:group-hover:text-sky-400">
              Project Milestones
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
              {completedMilestones} / {totalMilestones}
            </p>
            <div className="mt-2 h-1 w-full max-w-[160px] overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full bg-sky-600 transition-all duration-300 dark:bg-sky-400"
                style={{ width: `${milestonePct}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              {totalProjects} structured blueprints
            </p>
          </button>
        </div>
      </div>
    </section>
  );
}
