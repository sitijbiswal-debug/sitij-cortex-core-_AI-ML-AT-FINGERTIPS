export type ResourceCategory = 'All' | 'Textbooks' | 'Courses' | 'Datasets' | 'Toolkits';

export interface ResourceEntry {
  id: string;
  title: string;
  category: Exclude<ResourceCategory, 'All'>;
  author: string;
  cost: 'Free' | 'Open Source';
  description: string;
  url: string;
}

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  'All',
  'Textbooks',
  'Courses',
  'Datasets',
  'Toolkits',
];

export const RESOURCES: ResourceEntry[] = [
  {
    id: 'd2l',
    title: 'Dive into Deep Learning',
    category: 'Textbooks',
    author: 'Zhang, Lipton, Li & Smola',
    cost: 'Free',
    description: 'Interactive deep learning book with runnable PyTorch, JAX, and TensorFlow code covering MLPs through Transformers.',
    url: 'https://d2l.ai/',
  },
  {
    id: 'islp',
    title: 'An Introduction to Statistical Learning (Python)',
    category: 'Textbooks',
    author: 'James, Witten, Hastie, Tibshirani & Taylor',
    cost: 'Free',
    description: 'Gold-standard textbook for regression, classification, resampling, trees, and unsupervised methods with Python labs.',
    url: 'https://www.statlearning.com/',
  },
  {
    id: 'mml',
    title: 'Mathematics for Machine Learning',
    category: 'Textbooks',
    author: 'Deisenroth, Faisal & Ong',
    cost: 'Free',
    description: 'Bridges linear algebra, analytic geometry, calculus, and probability directly into PCA, GMMs, and SVMs.',
    url: 'https://mml-book.github.io/',
  },
  {
    id: 'fastai',
    title: 'Practical Deep Learning for Coders',
    category: 'Courses',
    author: 'Jeremy Howard · fast.ai',
    cost: 'Free',
    description: 'Top-down project-first course taking you from fine-tuning vision and NLP models to building neural nets from scratch.',
    url: 'https://course.fast.ai/',
  },
  {
    id: 'karpathy-z2h',
    title: 'Neural Networks: Zero to Hero',
    category: 'Courses',
    author: 'Andrej Karpathy',
    cost: 'Free',
    description: 'Build micrograd, makemore, and a GPT tokenizer/transformer line-by-line in Python with deep intuition.',
    url: 'https://karpathy.ai/zero-to-hero.html',
  },
  {
    id: 'hf-courses',
    title: 'Hugging Face Learn Hub',
    category: 'Courses',
    author: 'Hugging Face',
    cost: 'Free',
    description: 'Hands-on tracks covering Transformers, Diffusion models, Reinforcement Learning, and LLM fine-tuning.',
    url: 'https://huggingface.co/learn',
  },
  {
    id: 'hf-datasets',
    title: 'Hugging Face Datasets Hub',
    category: 'Datasets',
    author: 'Hugging Face Community',
    cost: 'Open Source',
    description: 'Over 200k curated NLP, speech, vision, and code datasets loadable with one line in Python.',
    url: 'https://huggingface.co/datasets',
  },
  {
    id: 'uci-ml',
    title: 'UCI Machine Learning Repository',
    category: 'Datasets',
    author: 'UC Irvine',
    cost: 'Free',
    description: 'Classic clean tabular, time-series, and text benchmark datasets ideal for B.Tech lab submissions.',
    url: 'https://archive.ics.uci.edu/',
  },
  {
    id: 'kaggle-datasets',
    title: 'Kaggle Datasets & Competitions',
    category: 'Datasets',
    author: 'Kaggle',
    cost: 'Free',
    description: 'Real-world messy datasets, starter notebooks, and community benchmarks for portfolio projects.',
    url: 'https://www.kaggle.com/datasets',
  },
  {
    id: 'pytorch-tutorials',
    title: 'PyTorch Official Tutorials',
    category: 'Toolkits',
    author: 'PyTorch Team',
    cost: 'Open Source',
    description: 'Recipes for tensors, datasets, distributed training, TorchCompile, quantization, and mobile deployment.',
    url: 'https://pytorch.org/tutorials/',
  },
  {
    id: 'papers-with-code',
    title: 'Papers With Code',
    category: 'Toolkits',
    author: 'Community / Meta AI',
    cost: 'Free',
    description: 'Find recent AI research papers paired directly with open GitHub implementations and evaluation leaderboards.',
    url: 'https://paperswithcode.com/',
  },
  {
    id: 'uv-python',
    title: 'uv Fast Python Package Manager',
    category: 'Toolkits',
    author: 'Astral',
    cost: 'Open Source',
    description: 'Reproducible virtualenvs and dependency locks 10–100× faster than pip for ML project repositories.',
    url: 'https://docs.astral.sh/uv/',
  },
];
