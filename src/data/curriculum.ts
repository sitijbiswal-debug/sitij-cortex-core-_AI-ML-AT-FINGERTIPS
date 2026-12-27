export type TrackId = 'all' | 'math' | 'cs' | 'ml' | 'dl';

export interface StudyLink {
  label: string;
  provider: string;
  url: string;
  kind: 'Course' | 'Notes' | 'Docs' | 'Video';
}

export interface TopicItem {
  id: string;
  number: string;
  title: string;
  track: Exclude<TrackId, 'all'>;
  trackLabel: string;
  semester: string;
  difficulty: 'Foundational' | 'Core' | 'Advanced';
  estimatedHours: number;
  summary: string;
  tags: string[];
  formula: {
    expression: string;
    caption: string;
  };
  syllabus: string[];
  codeSnippet: {
    title: string;
    language: string;
    code: string;
  };
  links: StudyLink[];
}

export const TRACK_OPTIONS: Array<{ id: TrackId; label: string }> = [
  { id: 'all', label: 'All Topics' },
  { id: 'math', label: 'Math & Stats' },
  { id: 'cs', label: 'Python & DSA' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'dl', label: 'Deep Learning & GenAI' },
];

export const TOPICS: TopicItem[] = [
  {
    id: 'linear-algebra',
    number: '01',
    title: 'Linear Algebra for ML',
    track: 'math',
    trackLabel: 'Math & Stats',
    semester: 'Sem 1–2',
    difficulty: 'Foundational',
    estimatedHours: 14,
    summary: 'Vector spaces, matrix factorizations, eigenvalues, and singular value decomposition that power embeddings, PCA, and neural layers.',
    tags: ['matrices', 'eigenvalues', 'svd', 'pca', 'numpy', 'vectors'],
    formula: {
      expression: 'A = U Σ Vᵀ   ·   Av = λv',
      caption: 'Singular Value Decomposition (SVD) and eigen-equation for dimensionality reduction and covariance geometry.',
    },
    syllabus: [
      'Vectors, norms (L1, L2), dot products, and cosine similarity',
      'Linear transformations, rank, null space, and orthogonality',
      'Eigenvalues, eigenvectors, and positive semi-definite matrices',
      'SVD and Principal Component Analysis (PCA) from first principles',
    ],
    codeSnippet: {
      title: 'PCA projection via NumPy SVD',
      language: 'python',
      code: `import numpy as np

X = np.random.randn(100, 5)
X_centered = X - X.mean(axis=0)
U, S, Vt = np.linalg.svd(X_centered, full_matrices=False)
X_2d = X_centered @ Vt[:2].T
print("Explained shape:", X_2d.shape)`,
    },
    links: [
      { label: 'MIT 18.06 Linear Algebra', provider: 'Gilbert Strang · MIT OCW', url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/', kind: 'Course' },
      { label: 'Essence of Linear Algebra', provider: '3Blue1Brown', url: 'https://www.3blue1brown.com/topics/linear-algebra', kind: 'Video' },
    ],
  },
  {
    id: 'probability-stats',
    number: '02',
    title: 'Probability & Bayesian Inference',
    track: 'math',
    trackLabel: 'Math & Stats',
    semester: 'Sem 2–3',
    difficulty: 'Foundational',
    estimatedHours: 16,
    summary: 'Random variables, distributions, Bayes theorem, maximum likelihood estimation, and hypothesis testing for modeling uncertainty.',
    tags: ['probability', 'bayes', 'mle', 'statistics', 'gaussian', 'distributions'],
    formula: {
      expression: 'P(θ | D) = [P(D | θ) · P(θ)] / P(D)',
      caption: 'Bayes rule updates prior belief P(θ) with observed likelihood P(D | θ) to produce the posterior distribution.',
    },
    syllabus: [
      'Conditional probability, independence, and Bayes theorem',
      'Gaussian, Bernoulli, Binomial, and Poisson distributions',
      'Expectation, variance, covariance matrices, and Central Limit Theorem',
      'Maximum Likelihood (MLE), MAP estimation, and p-value testing',
    ],
    codeSnippet: {
      title: 'Posterior update with discrete priors',
      language: 'python',
      code: `def bayes_update(prior, likelihood):
    unnormalized = prior * likelihood
    return unnormalized / unnormalized.sum()

# P(Spam), P(Not Spam)
prior = np.array([0.3, 0.7])
likelihood = np.array([0.85, 0.08])
print("Posterior:", bayes_update(prior, likelihood).round(3))`,
    },
    links: [
      { label: 'Stat 110: Probability', provider: 'Harvard University', url: 'https://projects.iq.harvard.edu/stat110/home', kind: 'Course' },
      { label: 'Seeing Theory', provider: 'Brown University', url: 'https://seeing-theory.brown.edu/', kind: 'Notes' },
    ],
  },
  {
    id: 'calculus-optimization',
    number: '03',
    title: 'Multivariable Calculus & Optimization',
    track: 'math',
    trackLabel: 'Math & Stats',
    semester: 'Sem 2–3',
    difficulty: 'Foundational',
    estimatedHours: 12,
    summary: 'Partial derivatives, Jacobians, chain rule, convex objectives, and gradient-based optimizers including SGD with Momentum and Adam.',
    tags: ['gradients', 'calculus', 'adam', 'sgd', 'jacobian', 'optimization'],
    formula: {
      expression: 'θₜ₊₁ = θₜ − η ∇L(θₜ)',
      caption: 'First-order gradient descent update moving parameters opposite the steepest ascent direction scaled by learning rate η.',
    },
    syllabus: [
      'Partial derivatives, gradients, Jacobians, and Hessian curvature',
      'Multivariable chain rule and computational graphs',
      'Convexity, saddle points, and local minima in non-convex loss landscapes',
      'SGD, Momentum, RMSProp, Adam, and cosine annealing schedules',
    ],
    codeSnippet: {
      title: '1D gradient descent loop',
      language: 'python',
      code: `x, lr = -3.0, 0.15
for step in range(25):
    grad = 2 * (x - 1.5)   # d/dx of (x - 1.5)^2
    x -= lr * grad
print(f"Minimum near x={x:.4f}")`,
    },
    links: [
      { label: 'Matrix Calculus for DL', provider: 'Parr & Howard', url: 'https://explained.ai/matrix-calculus/', kind: 'Notes' },
      { label: 'PyTorch Optimizers Docs', provider: 'PyTorch', url: 'https://pytorch.org/docs/stable/optim.html', kind: 'Docs' },
    ],
  },
  {
    id: 'python-data-stack',
    number: '04',
    title: 'Python, NumPy & Data Engineering',
    track: 'cs',
    trackLabel: 'Python & DSA',
    semester: 'Sem 2–3',
    difficulty: 'Foundational',
    estimatedHours: 15,
    summary: 'Vectorized numerical computing, relational data cleaning with Pandas/SQL, exploratory analysis, and reproducible notebook workflows.',
    tags: ['python', 'numpy', 'pandas', 'sql', 'eda', 'matplotlib'],
    formula: {
      expression: 'z = (x − μ) / σ',
      caption: 'Z-score standardization prevents wide-scale numeric features from dominating distance or gradient computations.',
    },
    syllabus: [
      'NumPy broadcasting, stride tricks, and vectorized matrix operations',
      'Pandas groupby, merges, missing-value imputation, and time-series resampling',
      'Exploratory Data Analysis (EDA), outlier detection, and leakage checks',
      'SQL window functions, CTEs, and virtual environment management (uv / venv)',
    ],
    codeSnippet: {
      title: 'Vectorized feature scaling with NumPy',
      language: 'python',
      code: `import pandas as pd

def standardize(df, cols):
    mu = df[cols].mean()
    sigma = df[cols].std().replace(0, 1)
    return (df[cols] - mu) / sigma`,
    },
    links: [
      { label: 'NumPy Absolute Beginners', provider: 'NumPy Docs', url: 'https://numpy.org/doc/stable/user/absolute_beginners.html', kind: 'Docs' },
      { label: 'Pandas 10-Minute Guide', provider: 'Pandas Docs', url: 'https://pandas.pydata.org/docs/user_guide/10min.html', kind: 'Docs' },
    ],
  },
  {
    id: 'dsa-complexity',
    number: '05',
    title: 'Data Structures & Algorithms',
    track: 'cs',
    trackLabel: 'Python & DSA',
    semester: 'Sem 3–4',
    difficulty: 'Core',
    estimatedHours: 24,
    summary: 'Asymptotic complexity, graphs, dynamic programming, heaps, and hash maps — essential for technical interviews and efficient AI systems.',
    tags: ['dsa', 'graphs', 'dp', 'trees', 'heaps', 'interviews', 'complexity'],
    formula: {
      expression: 'T(n) = 2T(n/2) + O(n)  ⇒  O(n log n)',
      caption: 'Master theorem recurrence for divide-and-conquer algorithms such as merge sort and spatial k-d trees.',
    },
    syllabus: [
      'Big-O time/space complexity, two-pointers, and sliding windows',
      'Trees, tries, priority queues (heaps), and union-find disjoint sets',
      'Graph traversals (BFS, DFS), Dijkstra, A* search, and topological sort',
      'Dynamic programming memoization, tabulation, and backtracking',
    ],
    codeSnippet: {
      title: 'Shortest path with Dijkstra (heapq)',
      language: 'python',
      code: `import heapq

def dijkstra(graph, start):
    dist = {start: 0}
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist.get(u, float("inf")):
            continue
        for v, w in graph[u]:
            if d + w < dist.get(v, float("inf")):
                dist[v] = d + w
                heapq.heappush(pq, (d + w, v))
    return dist`,
    },
    links: [
      { label: 'MIT 6.006 Intro to Algorithms', provider: 'MIT OCW', url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/', kind: 'Course' },
      { label: 'NeetCode Roadmap', provider: 'NeetCode', url: 'https://neetcode.io/roadmap', kind: 'Notes' },
    ],
  },
  {
    id: 'supervised-ml',
    number: '06',
    title: 'Supervised Learning & Evaluation',
    track: 'ml',
    trackLabel: 'Machine Learning',
    semester: 'Sem 4–5',
    difficulty: 'Core',
    estimatedHours: 18,
    summary: 'Regression, logistic classification, SVMs, cross-validation, regularization, and metric selection under severe class imbalance.',
    tags: ['regression', 'classification', 'svm', 'sklearn', 'regularization', 'cross-validation'],
    formula: {
      expression: 'J(w) = MSE(w) + λ‖w‖₂²',
      caption: 'L2 (Ridge) regularization penalizes large weight norms to reduce model variance and prevent overfitting.',
    },
    syllabus: [
      'Linear & polynomial regression with L1 (Lasso) and L2 (Ridge) penalties',
      'Logistic regression, decision boundaries, and log-loss cross-entropy',
      'Support Vector Machines (kernel trick) and k-Nearest Neighbors',
      'k-Fold cross-validation, bias-variance tradeoff, ROC-AUC, and PR curves',
    ],
    codeSnippet: {
      title: 'Leak-free scikit-learn pipeline',
      language: 'python',
      code: `from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score

pipe = make_pipeline(StandardScaler(), LogisticRegression(C=1.0))
scores = cross_val_score(pipe, X_train, y_train, cv=5, scoring="f1")
print(f"CV F1: {scores.mean():.3f} ± {scores.std():.3f}")`,
    },
    links: [
      { label: 'Stanford CS229 Notes', provider: 'Andrew Ng · Stanford', url: 'https://cs229.stanford.edu/syllabus-autumn2018.html', kind: 'Notes' },
      { label: 'Scikit-Learn User Guide', provider: 'scikit-learn', url: 'https://scikit-learn.org/stable/user_guide.html', kind: 'Docs' },
    ],
  },
  {
    id: 'ensembles-tabular',
    number: '07',
    title: 'Trees, Boosting & Tabular ML',
    track: 'ml',
    trackLabel: 'Machine Learning',
    semester: 'Sem 5',
    difficulty: 'Core',
    estimatedHours: 14,
    summary: 'Decision trees, Random Forests, XGBoost, LightGBM, and SHAP explainability for winning real-world structured data tasks.',
    tags: ['xgboost', 'lightgbm', 'random forest', 'decision trees', 'shap', 'tabular'],
    formula: {
      expression: 'Gini(p) = 1 − Σ pᵢ²   ·   Gain = H(parent) − Σ (nₖ/n)H(childₖ)',
      caption: 'Impurity reduction criteria used to select optimal axis-aligned feature splits in tree learners.',
    },
    syllabus: [
      'Entropy, information gain, Gini impurity, and cost-complexity pruning',
      'Bagging and Random Forests for variance reduction',
      'Gradient Boosted Decision Trees (XGBoost, LightGBM, CatBoost)',
      'Feature importance, permutation tests, and SHAP values for XAI',
    ],
    codeSnippet: {
      title: 'Gradient boosting baseline',
      language: 'python',
      code: `from sklearn.ensemble import HistGradientBoostingClassifier

model = HistGradientBoostingClassifier(
    max_depth=6, learning_rate=0.06, max_iter=250, random_state=42
)
model.fit(X_train, y_train)
print("Test accuracy:", round(model.score(X_test, y_test), 4))`,
    },
    links: [
      { label: 'XGBoost Documentation', provider: 'DMLC', url: 'https://xgboost.readthedocs.io/en/stable/', kind: 'Docs' },
      { label: 'Interpretable ML Book', provider: 'Christoph Molnar', url: 'https://christophm.github.io/interpretable-ml-book/', kind: 'Notes' },
    ],
  },
  {
    id: 'unsupervised-rl',
    number: '08',
    title: 'Unsupervised Learning & Intro RL',
    track: 'ml',
    trackLabel: 'Machine Learning',
    semester: 'Sem 5–6',
    difficulty: 'Core',
    estimatedHours: 15,
    summary: 'Clustering, anomaly detection, dimensionality reduction, Markov Decision Processes, Q-learning, and policy gradients.',
    tags: ['clustering', 'kmeans', 'dbscan', 'umap', 'reinforcement learning', 'mdp'],
    formula: {
      expression: 'Q(s,a) ← Q(s,a) + α[r + γ max Q(s′,a′) − Q(s,a)]',
      caption: 'Temporal-difference Q-learning update bootstrapping future discounted rewards inside an MDP.',
    },
    syllabus: [
      'k-Means, hierarchical clustering, DBSCAN, and silhouette scores',
      't-SNE, UMAP embeddings, and Isolation Forest anomaly detection',
      'Markov Decision Processes (MDPs), Bellman equations, and exploration',
      'Tabular Q-learning, DQN basics, and reward shaping pitfalls',
    ],
    codeSnippet: {
      title: 'Tabular Q-learning update step',
      language: 'python',
      code: `def q_update(Q, s, a, r, s_next, alpha=0.1, gamma=0.99):
    best_next = Q[s_next].max()
    td_target = r + gamma * best_next
    Q[s, a] += alpha * (td_target - Q[s, a])`,
    },
    links: [
      { label: 'Spinning Up in Deep RL', provider: 'OpenAI', url: 'https://spinningup.openai.com/en/latest/', kind: 'Course' },
      { label: 'Scikit-Learn Clustering', provider: 'scikit-learn', url: 'https://scikit-learn.org/stable/modules/clustering.html', kind: 'Docs' },
    ],
  },
  {
    id: 'neural-networks',
    number: '09',
    title: 'Neural Networks & Backpropagation',
    track: 'dl',
    trackLabel: 'Deep Learning & GenAI',
    semester: 'Sem 5–6',
    difficulty: 'Core',
    estimatedHours: 18,
    summary: 'Multi-layer perceptrons, autograd engines, weight initialization, BatchNorm/LayerNorm, dropout, and vanishing gradients.',
    tags: ['backpropagation', 'pytorch', 'mlp', 'autograd', 'dropout', 'layernorm'],
    formula: {
      expression: '∂L/∂Wₗ = (∂L/∂zₗ) · aₗ₋₁ᵀ',
      caption: 'Backpropagation applies the chain rule backward layer-by-layer to accumulate parameter gradients.',
    },
    syllabus: [
      'Forward pass, activation functions (ReLU, GELU, Sigmoid, Tanh), and loss design',
      'Reverse-mode automatic differentiation from scratch (micrograd style)',
      'Xavier/He initialization, LayerNorm, BatchNorm, and residual skip links',
      'Regularization with dropout, weight decay (AdamW), and label smoothing',
    ],
    codeSnippet: {
      title: 'Clean PyTorch training step',
      language: 'python',
      code: `import torch.nn as nn

criterion = nn.CrossEntropyLoss()
optimizer = torch.optim.AdamW(model.parameters(), lr=3e-4)

for x, y in loader:
    optimizer.zero_grad(set_to_none=True)
    logits = model(x)
    loss = criterion(logits, y)
    loss.backward()
    optimizer.step()`,
    },
    links: [
      { label: 'Neural Networks: Zero to Hero', provider: 'Andrej Karpathy', url: 'https://karpathy.ai/zero-to-hero.html', kind: 'Video' },
      { label: 'Dive into Deep Learning', provider: 'd2l.ai', url: 'https://d2l.ai/', kind: 'Notes' },
    ],
  },
  {
    id: 'computer-vision',
    number: '10',
    title: 'Computer Vision & CNNs',
    track: 'dl',
    trackLabel: 'Deep Learning & GenAI',
    semester: 'Sem 6',
    difficulty: 'Advanced',
    estimatedHours: 20,
    summary: 'Spatial convolutions, ResNets, Vision Transformers (ViT), transfer learning, object detection, and semantic segmentation.',
    tags: ['cnn', 'vision', 'resnet', 'vit', 'yolo', 'segmentation', 'opencv'],
    formula: {
      expression: 'O = ⌊(I − K + 2P) / S⌋ + 1',
      caption: 'Spatial output width/height of a 2D convolution given input size I, kernel K, padding P, and stride S.',
    },
    syllabus: [
      '2D convolutions, receptive fields, pooling, and residual connections',
      'Data augmentation (RandAugment, Mixup) and transfer learning fine-tuning',
      'Object detection fundamentals (YOLO/DETR) and IoU / mAP metrics',
      'Patch embeddings and Vision Transformers (ViT) for modern vision tasks',
    ],
    codeSnippet: {
      title: 'Fine-tuning a pretrained ResNet head',
      language: 'python',
      code: `import torchvision.models as models
import torch.nn as nn

net = models.resnet18(weights="DEFAULT")
for param in net.parameters():
    param.requires_grad = False
net.fc = nn.Linear(net.fc.in_features, 5)  # 5 target classes`,
    },
    links: [
      { label: 'Stanford CS231n', provider: 'Stanford Vision Lab', url: 'https://cs231n.github.io/', kind: 'Course' },
      { label: 'Torchvision Models Docs', provider: 'PyTorch', url: 'https://pytorch.org/vision/stable/models.html', kind: 'Docs' },
    ],
  },
  {
    id: 'transformers-genai',
    number: '11',
    title: 'Transformers, LLMs & RAG',
    track: 'dl',
    trackLabel: 'Deep Learning & GenAI',
    semester: 'Sem 6–7',
    difficulty: 'Advanced',
    estimatedHours: 24,
    summary: 'Tokenization, scaled dot-product self-attention, positional encoding, LoRA fine-tuning, and Retrieval-Augmented Generation.',
    tags: ['transformers', 'attention', 'llm', 'rag', 'lora', 'nlp', 'embeddings'],
    formula: {
      expression: 'Attention(Q,K,V) = softmax(QKᵀ / √dₖ) · V',
      caption: 'Scaled dot-product attention prevents large inner products from saturating softmax gradients.',
    },
    syllabus: [
      'Subword tokenization (BPE), embeddings, and sinusoidal / RoPE positions',
      'Multi-head causal self-attention, KV-cache, and decoder-only blocks',
      'Dense retrieval, chunking strategies, vector indexes, and RAG evaluation',
      'Parameter-efficient fine-tuning (LoRA / QLoRA) and hallucination mitigation',
    ],
    codeSnippet: {
      title: 'Scaled dot-product attention in PyTorch',
      language: 'python',
      code: `import math, torch
import torch.nn.functional as F

def attention(q, k, v, mask=None):
    scores = (q @ k.transpose(-2, -1)) / math.sqrt(q.size(-1))
    if mask is not None:
        scores = scores.masked_fill(mask == 0, float("-inf"))
    weights = F.softmax(scores, dim=-1)
    return weights @ v`,
    },
    links: [
      { label: 'Hugging Face NLP Course', provider: 'Hugging Face', url: 'https://huggingface.co/learn/nlp-course', kind: 'Course' },
      { label: 'The Illustrated Transformer', provider: 'Jay Alammar', url: 'https://jalammar.github.io/illustrated-transformer/', kind: 'Notes' },
    ],
  },
  {
    id: 'mlops-deployment',
    number: '12',
    title: 'MLOps, Serving & Evaluation',
    track: 'dl',
    trackLabel: 'Deep Learning & GenAI',
    semester: 'Sem 7–8',
    difficulty: 'Advanced',
    estimatedHours: 16,
    summary: 'Experiment tracking, quantization, FastAPI model serving, Docker containers, CI/CD evaluation gates, and drift monitoring.',
    tags: ['mlops', 'fastapi', 'docker', 'onnx', 'quantization', 'ci-cd', 'deployment'],
    formula: {
      expression: 'PSI = Σ (Aᵢ − Eᵢ) · ln(Aᵢ / Eᵢ)',
      caption: 'Population Stability Index quantifies feature distribution drift between training (E) and live traffic (A).',
    },
    syllabus: [
      'Dataset versioning, reproducible seeds, and experiment tracking (MLflow / W&B)',
      'Model optimization: ONNX export, INT8 quantization, and batching latency',
      'Serving REST/streaming APIs with FastAPI, Pydantic, and Docker',
      'Automated evaluation tests, canary rollouts, and data drift alerts',
    ],
    codeSnippet: {
      title: 'Minimal FastAPI inference endpoint',
      language: 'python',
      code: `from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class PredictIn(BaseModel):
    features: list[float]

@app.post("/predict")
def predict(body: PredictIn):
    score = model.predict_proba([body.features])[0][1]
    return {"probability": round(float(score), 4)}`,
    },
    links: [
      { label: 'Made With ML', provider: 'Goku Mohandas', url: 'https://madewithml.com/', kind: 'Course' },
      { label: 'FastAPI Tutorial', provider: 'Tiangolo', url: 'https://fastapi.tiangolo.com/tutorial/', kind: 'Docs' },
    ],
  },
];
