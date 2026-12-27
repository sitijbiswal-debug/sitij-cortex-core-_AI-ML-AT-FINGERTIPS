import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeGradientDescentStep,
  runGradientDescentTrajectory,
  classifyConvergence,
  evaluateActivation,
  sampleActivationCurve,
  computeConfusionMetrics,
  calculateProgressPercent,
  filterByQueryAndCategory,
} from './mlMath';

test('gradient descent moves toward convex minimum and converges', () => {
  const step1 = computeGradientDescentStep('quadratic', -3.5, 0.25);
  assert.ok(step1.nextX > -3.5, 'step should move right toward x = 0.5');
  assert.equal(step1.clamped, false);

  const trajectory = runGradientDescentTrajectory('quadratic', -3.5, 0.25, 30);
  const last = trajectory[trajectory.length - 1];
  assert.ok(Math.abs(last.x - 0.5) < 0.05, `expected near 0.5, got ${last.x}`);
  assert.equal(classifyConvergence(trajectory), 'converged');
});

test('gradient descent detects diverging learning rate', () => {
  const trajectory = runGradientDescentTrajectory('quadratic', -3.0, 2.4, 15);
  assert.equal(classifyConvergence(trajectory), 'diverging');
});

test('activation functions return expected values and derivatives', () => {
  assert.deepEqual(evaluateActivation('relu', -2), { y: 0, dy: 0 });
  assert.deepEqual(evaluateActivation('relu', 3), { y: 3, dy: 1 });

  const leakyNeg = evaluateActivation('leakyRelu', -2, 0.2);
  assert.ok(Math.abs(leakyNeg.y - -0.4) < 1e-9);
  assert.ok(Math.abs(leakyNeg.dy - 0.2) < 1e-9);

  const sig0 = evaluateActivation('sigmoid', 0);
  assert.ok(Math.abs(sig0.y - 0.5) < 1e-9);
  assert.ok(Math.abs(sig0.dy - 0.25) < 1e-9);

  const tanh0 = evaluateActivation('tanh', 0);
  assert.ok(Math.abs(tanh0.y) < 1e-9);
  assert.ok(Math.abs(tanh0.dy - 1) < 1e-9);

  const gelu0 = evaluateActivation('gelu', 0);
  assert.ok(Math.abs(gelu0.y) < 1e-9);
  assert.ok(Math.abs(gelu0.dy - 0.5) < 1e-9);

  const curve = sampleActivationCurve('sigmoid', -4, 4, 41);
  assert.equal(curve.length, 41);
  assert.equal(curve[0].x, -4);
  assert.equal(curve[40].x, 4);
});

test('confusion matrix computes accurate metrics and handles zero denominators', () => {
  const metrics = computeConfusionMetrics({ tp: 80, fp: 20, fn: 10, tn: 90 });
  assert.equal(metrics.total, 200);
  assert.ok(Math.abs(metrics.accuracy - 0.85) < 1e-9);
  assert.ok(Math.abs(metrics.precision - 0.8) < 1e-9);
  assert.ok(Math.abs(metrics.recall - 80 / 90) < 1e-9);
  assert.ok(Math.abs(metrics.specificity - 90 / 110) < 1e-9);
  assert.ok(Math.abs(metrics.f1 - (2 * 0.8 * (80 / 90)) / (0.8 + 80 / 90)) < 1e-9);

  const zeros = computeConfusionMetrics({ tp: 0, fp: 0, fn: 0, tn: 0 });
  assert.equal(zeros.total, 0);
  assert.equal(zeros.accuracy, 0);
  assert.equal(zeros.precision, 0);
  assert.equal(zeros.f1, 0);
});

test('progress percentage and filtering work predictably', () => {
  assert.equal(calculateProgressPercent(0, 12), 0);
  assert.equal(calculateProgressPercent(6, 12), 50);
  assert.equal(calculateProgressPercent(15, 12), 100);
  assert.equal(calculateProgressPercent(3, 0), 0);

  const sample = [
    { title: 'Transformers', summary: 'Self-attention architecture', track: 'dl', tags: ['nlp'] },
    { title: 'Linear Algebra', summary: 'Eigenvalues and SVD', track: 'math', tags: ['matrix'] },
  ];
  assert.equal(filterByQueryAndCategory(sample, 'attention', () => true).length, 1);
  assert.equal(filterByQueryAndCategory(sample, 'nlp', (x) => x.track === 'math').length, 0);
  assert.equal(filterByQueryAndCategory(sample, '', (x) => x.track === 'math').length, 1);
});
