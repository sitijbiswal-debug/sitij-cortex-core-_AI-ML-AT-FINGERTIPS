import { SITE_CONFIG } from '../data/site';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

const FOOTER_LINKS = [
  { id: 'topics', label: 'Curriculum' },
  { id: 'tutorials', label: 'Labs' },
  { id: 'projects', label: 'Projects' },
  { id: 'resources', label: 'Resources' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-slate-400">
        <p>
          {SITE_CONFIG.name} · {SITE_CONFIG.tagline} · Built by {SITE_CONFIG.author}
        </p>
        <div className="flex flex-wrap items-center gap-5">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.id);
              }}
              className="transition-colors hover:text-slate-900 dark:hover:text-slate-100"
            >
              {link.label}
            </a>
          ))}
          <a
            href={SITE_CONFIG.repoUrl}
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
