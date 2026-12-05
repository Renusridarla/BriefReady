import { analyzeWithGemini } from '../services/geminiService.js';
import { runDemoAnalysis } from '../services/demoAnalysisService.js';
import {
  normalizeAnalysisResult,
  validateAnalyzeInput,
} from '../utils/validation.js';

export function isGeminiConfigured() {
  const forceDemo = process.env.DEMO_MODE?.toLowerCase() === 'true';
  return !forceDemo && Boolean(process.env.GEMINI_API_KEY?.trim());
}

/**
 * GET /api/health
 */
export function getHealth(req, res) {
  const geminiConfigured = isGeminiConfigured();
  res.json({
    status: 'ok',
    mode: geminiConfigured ? 'gemini' : 'demo',
    geminiConfigured,
    model: geminiConfigured
      ? process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash'
      : null,
  });
}

/**
 * POST /api/analyze
 */
export async function analyzeRequest(req, res) {
  const validation = validateAnalyzeInput(req.body);
  if (!validation.valid) {
    return res.status(400).json({ error: validation.error });
  }

  const { requestText } = validation;

  if (!isGeminiConfigured()) {
    const demoRaw = runDemoAnalysis(requestText);
    const normalized = normalizeAnalysisResult(demoRaw, requestText, {
      mode: 'demo',
      model: null,
      disclaimer:
        'Demo Mode: Sample heuristic analysis shown because GEMINI_API_KEY is not configured. Do not treat demo output as live AI analysis.',
    });
    return res.json(normalized);
  }

  try {
    const { parsed, model } = await analyzeWithGemini(requestText);
    const normalized = normalizeAnalysisResult(parsed, requestText, {
      mode: 'gemini',
      model,
      disclaimer:
        'AI-generated analysis should be reviewed and verified by a human before sharing with clients.',
    });
    return res.json(normalized);
  } catch (error) {
    console.error('[BriefReady] Gemini analysis failed:', error.message);
    const msg = String(error?.message || '');
    let userMessage =
      'Failed to analyze the request with Gemini AI. Please verify your API key and network connection, or enable Demo Mode.';

    if (msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('high demand')) {
      userMessage =
        'Gemini AI is temporarily experiencing high demand (503). Please click "Analyze Request" again in a few seconds.';
    } else if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
      userMessage =
        'Gemini API rate limit or quota exceeded (429). Please wait a moment or check your Google AI Studio quota.';
    } else if (msg.includes('401') || msg.includes('403') || msg.includes('API_KEY_INVALID')) {
      userMessage =
        'Gemini API key was rejected (401/403). Please check GEMINI_API_KEY in backend/.env.';
    }

    return res.status(502).json({
      error: userMessage,
      details:
        process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
}
