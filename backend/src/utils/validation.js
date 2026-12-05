const VALID_STATUSES = ['Confirmed', 'Unclear', 'Missing'];
const VALID_PRIORITIES = ['High', 'Medium', 'Low'];
const MAX_REQUEST_LENGTH = 10000;
const MIN_REQUEST_LENGTH = 5;

/**
 * Validate and sanitize incoming POST /api/analyze request body.
 */
export function validateAnalyzeInput(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Request body must be a JSON object.' };
  }

  const { requestText } = body;

  if (typeof requestText !== 'string') {
    return { valid: false, error: 'requestText must be a string.' };
  }

  const trimmed = requestText.trim();

  if (trimmed.length < MIN_REQUEST_LENGTH) {
    return {
      valid: false,
      error: `Please provide a longer project request (at least ${MIN_REQUEST_LENGTH} characters).`,
    };
  }

  if (trimmed.length > MAX_REQUEST_LENGTH) {
    return {
      valid: false,
      error: `Project request is too long (maximum ${MAX_REQUEST_LENGTH} characters).`,
    };
  }

  return { valid: true, requestText: trimmed };
}

/**
 * Find exact case-preserved substring in original text if present.
 */
export function verifySourcePhrase(phrase, originalText) {
  if (typeof phrase !== 'string') return null;
  const cleaned = phrase.trim();
  if (!cleaned) return null;

  const exactIndex = originalText.indexOf(cleaned);
  if (exactIndex !== -1) {
    return originalText.slice(exactIndex, exactIndex + cleaned.length);
  }

  const lowerIndex = originalText.toLowerCase().indexOf(cleaned.toLowerCase());
  if (lowerIndex !== -1) {
    return originalText.slice(lowerIndex, lowerIndex + cleaned.length);
  }

  return null;
}

function normalizeStringArray(value) {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item) => typeof item === 'string' && item.trim().length > 0)
    .map((item) => item.trim());
}

function normalizeRequirement(reqItem, originalText) {
  if (!reqItem || typeof reqItem !== 'object') return null;

  const name = typeof reqItem.name === 'string' ? reqItem.name.trim() : '';
  const description =
    typeof reqItem.description === 'string' ? reqItem.description.trim() : '';
  const reason =
    typeof reqItem.reason === 'string' ? reqItem.reason.trim() : '';

  if (!name || !description) return null;

  let status = VALID_STATUSES.includes(reqItem.status)
    ? reqItem.status
    : 'Unclear';

  let sourcePhrase = null;
  if (status === 'Missing') {
    sourcePhrase = null;
  } else {
    const verified = verifySourcePhrase(reqItem.sourcePhrase, originalText);
    if (verified) {
      sourcePhrase = verified;
    } else if (status === 'Confirmed') {
      // Never classify a requirement as Confirmed without verifiable source evidence
      status = 'Unclear';
      sourcePhrase = null;
    }
  }

  return {
    name,
    description,
    status,
    sourcePhrase,
    reason:
      reason ||
      (status === 'Confirmed'
        ? 'Explicitly stated in the client request.'
        : status === 'Unclear'
          ? 'Mentioned in the request without sufficient detail or clear source phrasing.'
          : 'Not mentioned in the original client request.'),
  };
}

function normalizeQuestion(qItem) {
  if (!qItem || typeof qItem !== 'object') return null;
  const question =
    typeof qItem.question === 'string' ? qItem.question.trim() : '';
  if (!question) return null;

  const priority = VALID_PRIORITIES.includes(qItem.priority)
    ? qItem.priority
    : 'Medium';

  return { question, priority };
}

/**
 * Strip markdown code fences if the model wrapped JSON despite instructions.
 */
export function extractJsonFromText(rawText) {
  if (typeof rawText !== 'string') {
    throw new Error('Model response was empty.');
  }

  let cleaned = rawText.trim();
  const fenceMatch = cleaned.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  if (fenceMatch) {
    cleaned = fenceMatch[1].trim();
  }

  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    cleaned = cleaned.slice(firstBrace, lastBrace + 1);
  }

  return JSON.parse(cleaned);
}

/**
 * Validate and normalize AI or demo analysis output against BriefReady schema.
 */
export function normalizeAnalysisResult(rawResult, originalText, meta) {
  if (!rawResult || typeof rawResult !== 'object') {
    throw new Error('Analysis response is not a valid JSON object.');
  }

  const projectTitle =
    typeof rawResult.projectTitle === 'string' && rawResult.projectTitle.trim()
      ? rawResult.projectTitle.trim()
      : 'Untitled Project Brief';

  const requirements = Array.isArray(rawResult.requirements)
    ? rawResult.requirements
        .map((item) => normalizeRequirement(item, originalText))
        .filter(Boolean)
    : [];

  if (requirements.length === 0) {
    throw new Error('Analysis did not produce any valid requirements.');
  }

  const rawBrief =
    rawResult.brief && typeof rawResult.brief === 'object'
      ? rawResult.brief
      : {};

  const confirmedReqNames = requirements
    .filter((r) => r.status === 'Confirmed')
    .map((r) => r.name);

  const deliverables = normalizeStringArray(rawBrief.deliverables);
  const features = normalizeStringArray(rawBrief.features);
  const objectives = normalizeStringArray(rawBrief.objectives);
  const technicalConstraints = normalizeStringArray(
    rawBrief.technicalConstraints
  );

  const brief = {
    overview:
      typeof rawBrief.overview === 'string' && rawBrief.overview.trim()
        ? rawBrief.overview.trim()
        : 'Based on the submitted client request, only explicitly confirmed items are included below. Unresolved details require client clarification.',
    objectives:
      objectives.length > 0
        ? objectives
        : ['Clarify open scope questions and confirm project deliverables before implementation.'],
    deliverables: deliverables.length > 0 ? deliverables : confirmedReqNames,
    features: features.length > 0 ? features : confirmedReqNames,
    technicalConstraints,
    timeline:
      typeof rawBrief.timeline === 'string' && rawBrief.timeline.trim()
        ? rawBrief.timeline.trim()
        : 'To Be Confirmed',
    additionalRequirements:
      typeof rawBrief.additionalRequirements === 'string' &&
      rawBrief.additionalRequirements.trim()
        ? rawBrief.additionalRequirements.trim()
        : 'To Be Confirmed',
  };

  const priorityOrder = { High: 0, Medium: 1, Low: 2 };
  const clarificationQuestions = Array.isArray(rawResult.clarificationQuestions)
    ? rawResult.clarificationQuestions
        .map(normalizeQuestion)
        .filter(Boolean)
        .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
    : [];

  return {
    projectTitle,
    requirements,
    brief,
    clarificationQuestions,
    meta: {
      ...meta,
      originalRequest: originalText,
      analyzedAt: new Date().toISOString(),
    },
  };
}
