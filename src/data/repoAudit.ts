export interface AuditFinding {
  id: string;
  area: string;
  before: string;
  improvement: string;
  impact: 'High' | 'Medium';
}

export const REPO_METADATA = {
  fullName: 'sitijbiswal-debug/btech-aiml-hub-',
  url: 'https://github.com/sitijbiswal-debug/btech-aiml-hub-',
  pagesUrl: 'https://sitijbiswal-debug.github.io/btech-aiml-hub-/',
  initialCommit: 'a17abfa',
  initialFileCount: 1,
  initialReadmeBytes: 108,
  hasPagesEnabled: false,
};

export const AUDIT_FINDINGS: AuditFinding[] = [
  {
    id: 'missing-app-shell',
    area: 'Repository Content',
    before: 'Only a single 108-byte README.md exists on main (no HTML, CSS, React components, datasets, or workflows).',
    improvement: 'Ships a complete, modular Vite + React + TypeScript + Tailwind application ready to push directly over main.',
    impact: 'High',
  },
  {
    id: 'readme-formatting',
    area: 'README Copy & Formatting',
    before: 'Heading runs into body text with a missing space ("forB.Tech") and literal HTML entity ("&amp;").',
    improvement: 'Replaced with a clean Markdown README documenting topics, tutorials, local dev, and GitHub Pages deployment.',
    impact: 'Medium',
  },
  {
    id: 'interactive-learning',
    area: 'Interactive Tutorials & Practice',
    before: 'Static study links alone do not let students experiment with learning rates, gradients, or class imbalance.',
    improvement: 'Built 3 zero-dependency SVG interactive labs (Gradient Descent, Activation Functions, Confusion Matrix) with pure unit-tested math.',
    impact: 'High',
  },
  {
    id: 'theme-accessibility',
    area: 'Dark Mode & Mobile UX',
    before: 'No theme preference persistence, responsive navigation drawer, or accessible keyboard/focus affordances.',
    improvement: 'Added Tailwind v4 class-based dark mode with zero-flash reload bootstrap, semantic HTML landmarks, and 390px mobile responsiveness.',
    impact: 'High',
  },
  {
    id: 'pages-automation',
    area: 'GitHub Pages Deployment',
    before: 'has_pages is currently false and no CI/CD workflow exists to build or host the portal.',
    improvement: 'Added .github/workflows/deploy.yml and conditional GITHUB_PAGES base path in vite.config.ts for automatic subpath publishing.',
    impact: 'High',
  },
];
