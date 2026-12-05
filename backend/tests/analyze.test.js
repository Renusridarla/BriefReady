import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeRequest, getHealth } from '../src/controllers/analyzeController.js';
import {
  extractJsonFromText,
  normalizeAnalysisResult,
  validateAnalyzeInput,
} from '../src/utils/validation.js';

function createMockRes() {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

test('validateAnalyzeInput rejects empty, short, and non-string inputs', () => {
  assert.equal(validateAnalyzeInput(null).valid, false);
  assert.equal(validateAnalyzeInput({ requestText: 'hi' }).valid, false);
  assert.equal(validateAnalyzeInput({ requestText: 123 }).valid, false);
  assert.equal(
    validateAnalyzeInput({ requestText: '   Build a website   ' }).requestText,
    'Build a website'
  );
});

test('extractJsonFromText strips markdown code fences', () => {
  const parsed = extractJsonFromText('```json\n{"projectTitle": "Test"}\n```');
  assert.equal(parsed.projectTitle, 'Test');
});

test('normalizeAnalysisResult enforces source evidence and null for Missing', () => {
  const input = 'Build a shopping website with login.';
  const normalized = normalizeAnalysisResult(
    {
      projectTitle: 'Shop',
      requirements: [
        {
          name: 'Shopping website',
          description: 'Online shop',
          status: 'Confirmed',
          sourcePhrase: 'shopping website',
          reason: 'Explicit',
        },
        {
          name: 'Invented feature',
          description: 'Not actually in request',
          status: 'Confirmed',
          sourcePhrase: 'blockchain integration',
          reason: 'Hallucinated',
        },
        {
          name: 'Exact deadline',
          description: 'Launch date',
          status: 'Missing',
          sourcePhrase: 'should be ignored',
          reason: 'Not specified',
        },
      ],
      brief: {
        overview: 'Overview',
        objectives: [],
        deliverables: [],
        features: [],
        technicalConstraints: [],
        timeline: '',
        additionalRequirements: '',
      },
      clarificationQuestions: [{ question: 'Deadline?', priority: 'High' }],
    },
    input,
    { mode: 'demo', model: null }
  );

  assert.equal(normalized.requirements[0].status, 'Confirmed');
  assert.equal(normalized.requirements[0].sourcePhrase, 'shopping website');
  assert.equal(normalized.requirements[1].status, 'Unclear');
  assert.equal(normalized.requirements[1].sourcePhrase, null);
  assert.equal(normalized.requirements[2].status, 'Missing');
  assert.equal(normalized.requirements[2].sourcePhrase, null);
  assert.equal(normalized.brief.timeline, 'To Be Confirmed');
  assert.equal(normalized.brief.additionalRequirements, 'To Be Confirmed');
});

test('getHealth and analyzeRequest return valid demo analysis for canonical sample', async () => {
  const prevKey = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;

  try {
    const healthRes = createMockRes();
    getHealth({}, healthRes);
    assert.equal(healthRes.statusCode, 200);
    assert.equal(healthRes.body.mode, 'demo');
    assert.equal(healthRes.body.geminiConfigured, false);

    const sampleInput =
      'Build a simple shopping website with login, product pages and payment options.';
    const analyzeRes = createMockRes();
    await analyzeRequest({ body: { requestText: sampleInput } }, analyzeRes);

    assert.equal(analyzeRes.statusCode, 200);
    const data = analyzeRes.body;

    assert.equal(data.meta.mode, 'demo');
    assert.equal(data.meta.originalRequest, sampleInput);
    assert.equal(data.brief.timeline, 'To Be Confirmed');

    const simpleReq = data.requirements.find((r) =>
      r.name.toLowerCase().includes('simple')
    );
    assert.ok(simpleReq);
    assert.equal(simpleReq.status, 'Unclear');
    assert.equal(simpleReq.sourcePhrase, 'simple');

    const paymentReq = data.requirements.find((r) =>
      r.name.toLowerCase().includes('payment options')
    );
    assert.ok(paymentReq);
    assert.equal(paymentReq.status, 'Confirmed');

    const gatewayReq = data.requirements.find((r) =>
      r.name.toLowerCase().includes('gateway')
    );
    assert.ok(gatewayReq);
    assert.equal(gatewayReq.status, 'Missing');
    assert.equal(gatewayReq.sourcePhrase, null);

    const badRes = createMockRes();
    await analyzeRequest({ body: { requestText: 'ab' } }, badRes);
    assert.equal(badRes.statusCode, 400);
    assert.ok(badRes.body.error);
  } finally {
    if (prevKey !== undefined) process.env.GEMINI_API_KEY = prevKey;
  }
});

test('analyzeRequest handles arbitrary custom requests cleanly in demo mode', async () => {
  const prevKey = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;

  try {
    const customInput =
      'We need a modern mobile app for booking appointments with Stripe payments quickly.';
    const res = createMockRes();
    await analyzeRequest({ body: { requestText: customInput } }, res);

    assert.equal(res.statusCode, 200);
    assert.equal(res.body.meta.mode, 'demo');
    assert.ok(res.body.requirements.some((r) => r.status === 'Confirmed'));
    assert.ok(res.body.requirements.some((r) => r.status === 'Unclear'));
    assert.ok(res.body.requirements.some((r) => r.status === 'Missing'));
    assert.ok(res.body.brief.technicalConstraints.includes('Stripe'));
  } finally {
    if (prevKey !== undefined) process.env.GEMINI_API_KEY = prevKey;
  }
});
