const SCRIPT_URL = (import.meta.env.VITE_GOOGLE_SCRIPT_URL || '').trim();
const SESSION_KEY = 'jtown_admin_session';
const CACHE_TTL_MS = 60 * 1000; // 60 detik cache ringan di memori
const FETCH_TIMEOUT_MS = 18000;

const memoryCache = new Map();

export const isSheetsConfigured = () => Boolean(SCRIPT_URL);

export const getStoredToken = () => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.token) return null;
    if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed.token;
  } catch {
    return null;
  }
};

export const getStoredSession = () => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.token) return null;
    if (parsed.expiresAt && Date.now() > parsed.expiresAt) {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

export const saveStoredSession = (sessionData) => {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
  } catch {
    // Abaikan jika browser memblokir storage (mis. Private Mode ketat)
  }
};

export const clearStoredSession = () => {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {
    // Abaikan error storage
  }
};

export const invalidateCache = (resource) => {
  if (!resource) {
    memoryCache.clear();
    return;
  }
  for (const key of memoryCache.keys()) {
    if (key.startsWith(`${resource}:`)) {
      memoryCache.delete(key);
    }
  }
};

const fetchWithTimeout = async (url, options = {}, timeoutMs = FETCH_TIMEOUT_MS) => {
  const hasAbort = typeof AbortController !== 'undefined';
  const controller = hasAbort ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

  try {
    const response = await fetch(url, {
      ...options,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: controller ? controller.signal : undefined,
    });
    return response;
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error('Koneksi ke server Google Sheets melebihi batas waktu. Silakan coba lagi.');
    }
    throw err;
  } finally {
    if (timer) clearTimeout(timer);
  }
};

const parseJsonSafe = async (response) => {
  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(
      'Respon server tidak valid. Pastikan Google Apps Script sudah di-deploy dengan akses "Anyone".'
    );
  }
};

export const sheetsGet = async (resource, id = null) => {
  if (!SCRIPT_URL) {
    throw new Error('VITE_GOOGLE_SCRIPT_URL belum diatur di environment.');
  }

  const cacheKey = `${resource}:${id ?? 'all'}`;
  const cached = memoryCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.data;
  }

  const url = new URL(SCRIPT_URL);
  url.searchParams.set('resource', resource);
  if (id !== null && id !== undefined && id !== '') {
    url.searchParams.set('id', String(id));
  }

  const response = await fetchWithTimeout(url.toString(), {
    method: 'GET',
    redirect: 'follow',
  });

  if (!response.ok) {
    throw new Error(`Google Sheets API error (${response.status})`);
  }

  const result = await parseJsonSafe(response);
  if (!result.ok) {
    throw new Error(result.error || 'Gagal membaca data dari Google Sheets');
  }

  memoryCache.set(cacheKey, { data: result.data, ts: Date.now() });
  return result.data;
};

export const sheetsPost = async (payload, { requireAuth = true } = {}) => {
  if (!SCRIPT_URL) {
    throw new Error(
      'VITE_GOOGLE_SCRIPT_URL belum diatur. Ikuti panduan GOOGLE_SHEETS_SETUP.md untuk menghubungkan Google Sheets.'
    );
  }

  const body = { ...payload };
  if (requireAuth) {
    const token = getStoredToken();
    if (!token) {
      throw new Error('Sesi admin habis. Silakan login kembali.');
    }
    body.token = token;
  }

  // Gunakan text/plain agar terhindar dari CORS preflight pada Google Apps Script Web App
  const response = await fetchWithTimeout(SCRIPT_URL, {
    method: 'POST',
    redirect: 'follow',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Google Sheets API error (${response.status})`);
  }

  const result = await parseJsonSafe(response);
  if (!result.ok) {
    if (result.error?.toLowerCase().includes('unauthorized')) {
      clearStoredSession();
    }
    throw new Error(result.error || 'Gagal menyimpan data ke Google Sheets');
  }

  if (payload.resource) {
    invalidateCache(payload.resource);
  }

  return result;
};
