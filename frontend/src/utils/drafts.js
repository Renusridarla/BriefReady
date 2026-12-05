const DRAFTS_STORAGE_KEY = 'briefready_saved_drafts';

export function getSavedDrafts() {
  try {
    const raw = localStorage.getItem(DRAFTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBriefDraft(draftPayload) {
  const existing = getSavedDrafts();
  const newDraft = {
    id: `draft-${Date.now()}`,
    savedAt: new Date().toISOString(),
    ...draftPayload,
  };
  const updated = [
    newDraft,
    ...existing.filter((d) => d.projectTitle !== draftPayload.projectTitle),
  ].slice(0, 8);
  try {
    localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
  return updated;
}

export function deleteSavedDraft(draftId) {
  const updated = getSavedDrafts().filter((d) => d.id !== draftId);
  try {
    localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
  return updated;
}
