# BTech AIML Hub

All-in-one study portal for **B.Tech CSE (AI & ML)** — created by **Sitij Biswal (Invince)**.

## What's Inside

- **Essential AI & ML Curriculum**: 12 structured topics spanning Engineering Math, DSA, Core Machine Learning, Deep Learning, NLP/Transformers, and MLOps with formulas, Python/PyTorch snippets, and persistent completion tracking.
- **Interactive Browser Tutorials**:
  - **Gradient Descent Visualizer** — adjust learning rate, initial weights, and loss landscape to inspect convergence vs. oscillation.
  - **Activation Functions Lab** — compare ReLU, Leaky ReLU, Sigmoid, Tanh, and GELU alongside live derivatives.
  - **Confusion Matrix & Metrics Calculator** — test imbalanced datasets and observe Accuracy, Precision, Recall, Specificity, and F1-Score update live.
- **Project Blueprints**: 6 portfolio-ready projects (Beginner to Capstone) with datasets, architecture notes, and persistent milestone checklists.
- **Study Materials Directory**: Curated open textbooks, university lecture series, datasets, and project toolkits.
- **Light & Dark Mode**: Accessible dual-theme palette with saved preference.

## Local Development

```bash
npm install
npm run dev
```

## Build & Deploy to GitHub Pages

```bash
GITHUB_PAGES=true npm run build
```

This repository includes `.github/workflows/deploy.yml`. Once pushed to `main`, open **Settings → Pages** and set **Source** to **GitHub Actions** to publish automatically at:

`https://sitijbiswal-debug.github.io/btech-aiml-hub-/`
