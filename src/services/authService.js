import {
  clearStoredSession,
  getStoredSession,
  isSheetsConfigured,
  saveStoredSession,
  sheetsPost,
} from './sheetsClient';

const listeners = new Set();

const notifyListeners = (event, session) => {
  listeners.forEach((cb) => {
    try {
      cb(event, session);
    } catch {
      // Abaikan error listener
    }
  });
};

export const authService = {
  async login(email, password) {
    const result = await sheetsPost(
      {
        action: 'login',
        email,
        password,
      },
      { requireAuth: false }
    );

    const session = {
      token: result.data.token,
      user: result.data.user,
      expiresAt: result.data.expiresAt,
    };
    saveStoredSession(session);
    notifyListeners('SIGNED_IN', session);
    return { session, user: session.user };
  },

  async logout() {
    clearStoredSession();
    notifyListeners('SIGNED_OUT', null);
  },

  // Cek sesi lokal secara instan tanpa memblokir navigasi dengan round-trip ekstra;
  // server Google Apps Script tetap memverifikasi tanda tangan HMAC di setiap aksi tulis/hapus/upload.
  async getSession() {
    if (!isSheetsConfigured()) return null;
    const stored = getStoredSession();
    if (!stored || !stored.token) return null;
    return stored;
  },

  onAuthStateChange(callback) {
    listeners.add(callback);
    return {
      data: {
        subscription: {
          unsubscribe: () => listeners.delete(callback),
        },
      },
    };
  },
};
