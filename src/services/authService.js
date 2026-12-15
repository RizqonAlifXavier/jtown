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

  async getSession() {
    const stored = getStoredSession();
    if (!stored) return null;

    if (!isSheetsConfigured()) {
      return null;
    }

    try {
      const res = await sheetsPost(
        {
          action: 'verifySession',
          token: stored.token,
        },
        { requireAuth: false }
      );
      if (res.ok && res.session) {
        return stored;
      }
      clearStoredSession();
      return null;
    } catch {
      // Jika jaringan sedang lambat tetapi token lokal belum kedaluwarsa, tetap kembalikan sesi lokal
      return stored;
    }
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
