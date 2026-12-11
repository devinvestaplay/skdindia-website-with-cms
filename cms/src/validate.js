/**
 * Shared validation — same rules as the website's src/lib/youtube.ts.
 * YouTube: watch?v=, youtu.be/, shorts/, embed/, live/ (11-char video id).
 */
function extractYouTubeId(input) {
  const raw = String(input || '').trim();
  if (!raw) return null;
  let url;
  try {
    url = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\./, '').replace(/^m\./, '');
  const idPattern = /^[A-Za-z0-9_-]{11}$/;
  if (host === 'youtu.be') {
    const id = url.pathname.split('/').filter(Boolean)[0];
    return id && idPattern.test(id) ? id : null;
  }
  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const v = url.searchParams.get('v');
    if (v && idPattern.test(v)) return v;
    const parts = url.pathname.split('/').filter(Boolean);
    if (
      (parts[0] === 'shorts' || parts[0] === 'embed' || parts[0] === 'live' || parts[0] === 'v') &&
      parts[1] &&
      idPattern.test(parts[1])
    ) {
      return parts[1];
    }
  }
  return null;
}

function isValidYouTubeUrl(input) {
  return extractYouTubeId(input) !== null;
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120) || 'item';
}

function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || '').trim());
}

function isUrl(v) {
  if (!v) return true; // optional fields
  try {
    const u = new URL(String(v).startsWith('http') ? String(v) : `https://${v}`);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

function toBool(v, def = false) {
  if (v === undefined || v === null || v === '') return def;
  if (typeof v === 'boolean') return v;
  if (typeof v === 'number') return v !== 0;
  if (typeof v === 'string') return ['1', 'true', 'yes', 'on'].includes(v.toLowerCase());
  return def;
}

function toInt(v, def = 0) {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : def;
}

function toJsonArray(v) {
  if (Array.isArray(v)) return v;
  if (typeof v === 'string') {
    const t = v.trim();
    if (!t) return [];
    try {
      const parsed = JSON.parse(t);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      // one item per line fallback
      return t.split('\n').map((s) => s.trim()).filter(Boolean);
    }
  }
  return [];
}

const WEAK_PASSWORDS = new Set([
  'admin', 'admin123', 'password', 'password1', 'password123', 'changeme',
  'change-me', 'letmein', '123456', '12345678', 'qwerty', 'skd123', 'skdadmin',
  'india123', 'welcome', 'welcome1', 'test1234',
]);

function passwordError(pw) {
  if (!pw || typeof pw !== 'string') return 'Password is required.';
  if (pw.length < 10) return 'Password must be at least 10 characters.';
  if (WEAK_PASSWORDS.has(pw.toLowerCase())) return 'That password is too common — choose a stronger one.';
  if (!/[a-z]/.test(pw) || !/[A-Z]/.test(pw) || !/[0-9]/.test(pw)) {
    return 'Password must contain a lowercase letter, an uppercase letter and a number.';
  }
  return null;
}

module.exports = {
  extractYouTubeId,
  isValidYouTubeUrl,
  slugify,
  isEmail,
  isUrl,
  toBool,
  toInt,
  toJsonArray,
  passwordError,
};
