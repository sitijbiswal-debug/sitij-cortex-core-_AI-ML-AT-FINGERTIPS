import { ExternalLink, GitBranch, Rocket } from 'lucide-react';
import { AUDIT_FINDINGS, REPO_METADATA } from '../data/repoAudit';

export function RepoAuditSection() {
  return (
    <section
      id="repo-audit"
      className="bg-slate-50 py-16 lg:py-20 dark:bg-slate-900/40"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              Repository Review &amp; Deployment Plan
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
              Direct review of <span className="font-mono text-sm">{REPO_METADATA.fullName}</span> (initial commit{' '}
              <span className="font-mono text-sm">{REPO_METADATA.initialCommit}</span>) alongside the UI, UX, and GitHub Pages upgrades built into this portal.
            </p>
          </div>

          <a
            href={REPO_METADATA.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 lg:self-auto dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" />
            View GitHub Repo
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Baseline summary table */}
        <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              <tr>
                <th className="px-5 py-3.5">Area</th>
                <th className="px-5 py-3.5">Observed Baseline</th>
                <th className="px-5 py-3.5">Upgraded Portal</th>
                <th className="px-5 py-3.5 text-right">Priority</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {AUDIT_FINDINGS.map((row) => (
                <tr key={row.id}>
                  <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap dark:text-slate-100">
                    {row.area}
                  </td>
                  <td className="px-5 py-4 text-slate-600 dark:text-slate-400">
                    {row.before}
                  </td>
                  <td className="px-5 py-4 text-slate-700 dark:text-slate-200">
                    {row.improvement}
                  </td>
                  <td className="px-5 py-4 text-right font-mono text-xs font-semibold whitespace-nowrap text-sky-700 dark:text-sky-400">
                    {row.impact}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Automatic GitHub Pages deployment steps */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-slate-50">
            <Rocket className="h-5 w-5 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <h3 className="text-lg font-semibold">
              Automatic GitHub Sync &amp; Pages Deployment
            </h3>
          </div>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            This project already ships with <span className="font-mono text-xs">.github/workflows/deploy.yml</span>, an updated <span className="font-mono text-xs">README.md</span>, and subpath asset handling in <span className="font-mono text-xs">vite.config.ts</span>. To publish it over your repository:
          </p>
          <ol className="mt-4 grid grid-cols-1 gap-4 text-sm text-slate-700 md:grid-cols-3 dark:text-slate-300">
            <li className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                01. Sync Repo
              </span>
              <p className="mt-1">
                Use the GitHub action button in chat to connect and push this app to{' '}
                <span className="font-mono text-xs">{REPO_METADATA.fullName}</span>.
              </p>
            </li>
            <li className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                02. Enable Pages
              </span>
              <p className="mt-1">
                Open repository Settings → Pages and change Source to{' '}
                <strong className="font-semibold">GitHub Actions</strong>.
              </p>
            </li>
            <li className="border-t border-slate-200 pt-3 dark:border-slate-800">
              <span className="font-mono text-xs font-semibold text-sky-700 dark:text-sky-400">
                03. Live URL
              </span>
              <p className="mt-1">
                Every push to <span className="font-mono text-xs">main</span> automatically builds and deploys to{' '}
                <span className="break-all font-mono text-xs">
                  sitijbiswal-debug.github.io/btech-aiml-hub-/
                </span>
                .
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
