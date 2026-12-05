const API_BASE = import.meta.env.VITE_API_URL || '/api';

/**
 * Check backend health and whether Gemini API or Demo Mode is active.
 */
export async function fetchApiHealth() {
  const response = await fetch(`${API_BASE}/health`);
  if (!response.ok) {
    throw new Error('Unable to reach BriefReady backend.');
  }
  return response.json();
}

/**
 * Send client request text to POST /api/analyze.
 */
export async function analyzeClientRequest(requestText) {
  const response = await fetch(`${API_BASE}/analyze`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ requestText }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.error || `Analysis request failed (HTTP ${response.status}).`
    );
  }

  return data;
}
