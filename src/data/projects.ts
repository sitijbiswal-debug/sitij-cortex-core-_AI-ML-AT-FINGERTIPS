export type ProjectLevel = 'All' | 'Beginner' | 'Intermediate' | 'Capstone';

export interface ProjectBlueprint {
  id: string;
  title: string;
  level: Exclude<ProjectLevel, 'All'>;
  duration: string;
  summary: string;
  stack: string[];
  datasetName: string;
  datasetUrl: string;
  repoGuide: string;
  milestones: string[];
}

export const PROJECT_LEVELS: ProjectLevel[] = ['All', 'Beginner', 'Intermediate', 'Capstone'];

export const PROJECTS: ProjectBlueprint[] = [
  {
    id: 'sms-phishing-classifier',
    title: 'SMS & Phishing Threat Classifier',
    level: 'Beginner',
    duration: '1–2 weeks',
    summary: 'End-to-end NLP classification pipeline using TF-IDF n-grams, calibrated Logistic Regression, and an interactive threshold tester.',
    stack: ['Python', 'scikit-learn', 'Pandas', 'FastAPI'],
    datasetName: 'UCI SMS Spam Collection',
    datasetUrl: 'https://archive.ics.uci.edu/dataset/228/sms+spam+collection',
    repoGuide: 'src/preprocess.py → src/train.py → app.py → tests/test_model.py',
    milestones: [
      'Run exploratory analysis on class balance and message length',
      'Build a leak-free Pipeline with TF-IDF and LogisticRegression',
      'Tune classification threshold for high recall without excess false positives',
      'Export model artifact with joblib and add 5 unit tests for edge inputs',
    ],
  },
  {
    id: 'digit-cnn-studio',
    title: 'Handwritten Digit & Symbol CNN',
    level: 'Beginner',
    duration: '2 weeks',
    summary: 'Train a compact convolutional network in PyTorch with live augmentation, confusion matrix analysis, and ONNX browser export.',
    stack: ['PyTorch', 'Torchvision', 'ONNX Runtime', 'NumPy'],
    datasetName: 'MNIST & EMNIST Balanced',
    datasetUrl: 'https://pytorch.org/vision/stable/datasets.html',
    repoGuide: 'data/ → models/cnn.py → train.py → export_onnx.py',
    milestones: [
      'Implement a 3-block CNN with BatchNorm, ReLU, and Dropout',
      'Compare convergence curves across SGD, Momentum, and AdamW',
      'Plot misclassified digit errors to diagnose rotation/thickness issues',
      'Export checkpoint to ONNX and verify parity against PyTorch outputs',
    ],
  },
  {
    id: 'credit-xai-pipeline',
    title: 'Explainable Credit Risk Pipeline',
    level: 'Intermediate',
    duration: '3 weeks',
    summary: 'Balanced tabular modeling workflow comparing Random Forests, XGBoost, and SHAP explanations for transparent lending decisions.',
    stack: ['XGBoost', 'SHAP', 'scikit-learn', 'MLflow'],
    datasetName: 'UCI Default of Credit Card Clients',
    datasetUrl: 'https://archive.ics.uci.edu/dataset/350/default+of+credit+card+clients',
    repoGuide: 'notebooks/eda.ipynb → src/features.py → src/train_xgb.py → reports/shap/',
    milestones: [
      'Create stratified train/validation/test splits with imbalance metrics',
      'Log baseline and tuned XGBoost runs with Precision-Recall AUC',
      'Generate global and per-applicant SHAP waterfall explanations',
      'Audit false-negative slices across payment delay buckets',
    ],
  },
  {
    id: 'edge-pose-coach',
    title: 'Real-Time Ergonomics & Pose Coach',
    level: 'Intermediate',
    duration: '3–4 weeks',
    summary: 'Lightweight webcam posture detector calculating joint angles from landmark keypoints to alert on slouching in real time.',
    stack: ['MediaPipe', 'OpenCV', 'Python', 'WebRTC'],
    datasetName: 'OpenCV / MediaPipe Pose Landmarks',
    datasetUrl: 'https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker',
    repoGuide: 'capture/ → geometry/angles.py → rules/posture.py → ui/',
    milestones: [
      'Extract shoulder, ear, and hip landmarks smoothly with EMA filtering',
      'Compute neck inclination angle and normalize by camera distance',
      'Implement hysteresis timers to avoid flickering posture alerts',
      'Benchmark frame latency on CPU and package setup instructions',
    ],
  },
  {
    id: 'campus-rag-assistant',
    title: 'Syllabus-Grounded Study Q&A (RAG)',
    level: 'Capstone',
    duration: '5–6 weeks',
    summary: 'Hybrid dense + keyword retrieval over lecture PDFs with inline citation spans, chunk evaluation, and hallucination checks.',
    stack: ['Python', 'FAISS', 'Sentence-Transformers', 'FastAPI'],
    datasetName: 'Your Own Lecture PDFs + arXiv Abstracts',
    datasetUrl: 'https://huggingface.co/datasets/ccdv/arxiv-summarization',
    repoGuide: 'ingest/chunker.py → index/faiss_store.py → eval/recall_at_k.py → api/',
    milestones: [
      'Parse lecture PDFs into overlapping section-aware chunks with page metadata',
      'Build hybrid BM25 + embedding retrieval and rerank top candidates',
      'Create a 30-question golden test set and measure Recall@5 & citation accuracy',
      'Containerize the API and write an architecture decision README',
    ],
  },
  {
    id: 'tiny-transformer-scratch',
    title: 'Tiny GPT Transformer from Scratch',
    level: 'Capstone',
    duration: '6 weeks',
    summary: 'Minimal decoder-only language model implemented cleanly in PyTorch with BPE tokenization, causal masking, and sampling controls.',
    stack: ['PyTorch', 'tiktoken', 'Weights & Biases', 'CUDA / MPS'],
    datasetName: 'TinyStories & OpenWebText Subset',
    datasetUrl: 'https://huggingface.co/datasets/roneneldan/TinyStories',
    repoGuide: 'model/transformer.py → tokenizer/ → train.py → sample.py',
    milestones: [
      'Implement multi-head causal self-attention, LayerNorm, and SwiGLU MLP',
      'Add cosine learning rate warmup, gradient clipping, and mixed precision',
      'Track training/validation perplexity and visualize attention heatmaps',
      'Support temperature and top-p nucleus sampling in a clean CLI script',
    ],
  },
];
