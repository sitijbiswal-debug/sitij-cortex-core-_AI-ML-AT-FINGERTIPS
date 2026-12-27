import { REPO_METADATA } from '../data/repoAudit';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-slate-400">
        <p>
          BTech AIML Hub · Built for Sitij Biswal (Invince) · B.Tech CSE (AI &amp; ML)
        </p>
        <div className="flex flex-wrap items-center gap-5">
          {['topics', 'tutorials', 'projects', 'resources'].map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(id);
              }}
              className="capitalize transition-colors hover:text-slate-900 dark:hover:text-slate-100"
            >
              {id}
            </a>
          ))}
          <a
            href={REPO_METADATA.url}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-sky-700 dark:hover:text-sky-400"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
