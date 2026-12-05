const USERS_STORAGE_KEY = 'briefready_users';
const SESSION_STORAGE_KEY = 'briefready_session';

export const USER_ROLES = [
  'Freelancer',
  'Product Manager',
  'Agency Lead',
  'Software Developer',
  'UI/UX Designer',
  'Client / Stakeholder',
];

export const QUICK_PROFILES = [
  {
    id: 'quick-alex',
    name: 'Alex Rivera',
    email: 'alex@briefready.demo',
    role: 'Freelancer',
    avatarColor: 'bg-violet-600',
    tagline: 'Scopes client web & mobile builds',
  },
  {
    id: 'quick-priya',
    name: 'Priya Nair',
    email: 'priya@briefready.demo',
    role: 'Product Manager',
    avatarColor: 'bg-indigo-600',
    tagline: 'Turns stakeholder notes into specs',
  },
  {
    id: 'quick-sam',
    name: 'Sam Chen',
    email: 'sam@briefready.demo',
    role: 'Agency Lead',
    avatarColor: 'bg-emerald-600',
    tagline: 'Qualifies inbound project leads',
  },
];

async function hashPassword(password) {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(`briefready::${password}`);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return btoa(unescape(encodeURIComponent(`briefready::${password}`)));
}

export function getRegisteredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRegisteredUsers(users) {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch {
    // ignore storage errors
  }
}

export function getActiveSession() {
  try {
    const raw = localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.name) return null;
    return parsed;
  } catch {
    return null;
  }
}

function saveActiveSession(sessionUser) {
  try {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
  } catch {
    // ignore storage errors
  }
}

export function clearActiveSession() {
  try {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
}

export async function registerUser({ name, email, role, password }) {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  const cleanRole = role || 'Freelancer';

  if (cleanName.length < 2) {
    throw new Error('Please enter your full name (at least 2 characters).');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }
  if (!password || password.length < 4) {
    throw new Error('Password must be at least 4 characters long.');
  }

  const users = getRegisteredUsers();
  if (users.some((u) => u.email === cleanEmail)) {
    throw new Error('An account with this email already exists. Please sign in instead.');
  }

  const passwordHash = await hashPassword(password);
  const newUser = {
    id: `user-${Date.now()}`,
    name: cleanName,
    email: cleanEmail,
    role: cleanRole,
    passwordHash,
    isGuest: false,
    createdAt: new Date().toISOString(),
  };

  saveRegisteredUsers([newUser, ...users]);

  const sessionUser = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    role: newUser.role,
    isGuest: false,
  };
  saveActiveSession(sessionUser);
  return sessionUser;
}

export async function signInWithPassword({ email, password }) {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !password) {
    throw new Error('Please enter both your email and password.');
  }

  const users = getRegisteredUsers();
  const found = users.find((u) => u.email === cleanEmail);
  if (!found) {
    throw new Error('No account found for that email. Try creating an account or using Quick Login.');
  }

  const candidateHash = await hashPassword(password);
  if (candidateHash !== found.passwordHash) {
    throw new Error('Incorrect password. Please try again.');
  }

  const sessionUser = {
    id: found.id,
    name: found.name,
    email: found.email,
    role: found.role,
    isGuest: false,
  };
  saveActiveSession(sessionUser);
  return sessionUser;
}

export function signInQuickProfile(profile) {
  const sessionUser = {
    id: profile.id,
    name: profile.name,
    email: profile.email,
    role: profile.role,
    isGuest: false,
  };
  saveActiveSession(sessionUser);
  return sessionUser;
}

export function signInAsGuest() {
  const sessionUser = {
    id: 'guest',
    name: 'Guest User',
    email: '',
    role: 'Guest',
    isGuest: true,
  };
  saveActiveSession(sessionUser);
  return sessionUser;
}

export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getDraftsKey(userId) {
  return `briefready_drafts_${userId || 'guest'}`;
}

export function getSavedDrafts(userId) {
  try {
    const raw = localStorage.getItem(getDraftsKey(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBriefDraft(userId, draftPayload) {
  const existing = getSavedDrafts(userId);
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
    localStorage.setItem(getDraftsKey(userId), JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
  return updated;
}

export function deleteSavedDraft(userId, draftId) {
  const updated = getSavedDrafts(userId).filter((d) => d.id !== draftId);
  try {
    localStorage.setItem(getDraftsKey(userId), JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
  return updated;
}
