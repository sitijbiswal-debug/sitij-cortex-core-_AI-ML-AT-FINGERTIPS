# Sitij Cortex Core — AI & ML at Your Fingertips

A curated, interactive web portal for **AI & Machine Learning** — built for **B.Tech CSE (AI & ML)** learners by **Sitij Biswal (Invince)**.

## What's Inside

- **Essential AI & ML Curriculum**: 12 structured modules spanning Engineering Math, DSA, Core Machine Learning, Deep Learning, NLP/Transformers, and MLOps with formulas, copyable Python/PyTorch snippets, curated open references, and persistent completion tracking.
- **Interactive Browser Labs**:
  - **Gradient Descent Visualizer** — adjust learning rate, initial weights, and loss landscape (convex quadratic, non-convex double well, rippled valley) to inspect convergence vs. oscillation.
  - **Activation Functions Lab** — explore ReLU, Leaky ReLU, Sigmoid, Tanh, and GELU alongside live derivatives and probe values.
  - **Confusion Matrix & Metrics Calculator** — test imbalanced datasets and observe Accuracy, Precision, Recall, Specificity, F1-Score, and Balanced Accuracy update in real time.
- **Project Blueprints**: 6 portfolio-ready projects (Beginner to Capstone) with datasets, architecture layouts, and persistent milestone checklists.
- **Open Study Materials**: Curated free textbooks, university lecture series, benchmark datasets, and reproducible Python toolkits.
- **Light & Dark Mode**: Accessible dual-theme palette with a sticky header toggle and zero-flash reload persistence.

## Local Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint   # TypeScript typecheck
npm test       # Unit tests for math & filtering utilities
npm run build  # Production bundle
```

## GitHub Pages Deployment

```bash
GITHUB_PAGES=true npm run build
```

This repository includes `.github/workflows/deploy.yml` configured with `npm ci`, typechecking, unit tests, and the subpath base `/sitij-cortex-core-_AI-ML-AT-FINGERTIPS/`. Once merged to `main`, open **Settings → Pages** and set **Source** to **GitHub Actions** to publish automatically at:

`https://sitijbiswal-debug.github.io/sitij-cortex-core-_AI-ML-AT-FINGERTIPS/`
