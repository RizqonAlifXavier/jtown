<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { authService } from '../services/authService';

const router = useRouter();
const email = ref('');
const password = ref('');
const errorMsg = ref('');
const isLoading = ref(false);

const handleLogin = async () => {
  errorMsg.value = '';
  isLoading.value = true;

  if (!import.meta.env.VITE_GOOGLE_SCRIPT_URL) {
    errorMsg.value =
      'VITE_GOOGLE_SCRIPT_URL belum dikonfigurasi. Lihat panduan GOOGLE_SHEETS_SETUP.md untuk menghubungkan Google Sheets.';
    isLoading.value = false;
    return;
  }

  try {
    await authService.login(email.value, password.value);
    router.push('/admin');
  } catch (error) {
    console.error('Login error details:', error);
    errorMsg.value = error.message || 'Login gagal. Silakan periksa kembali email dan kata sandi Anda.';

    if (error.message?.includes('fetch')) {
      errorMsg.value += ' (Periksa koneksi jaringan Anda)';
    }
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <img
          src="/logo/JTOWN Black no Background.webp"
          alt="JTown Food & Entertainment Center Logo"
          class="login-logo"
          width="85"
          height="38"
        />
        <h1>Admin Login</h1>
        <p>Masuk untuk mengelola event, berita, dan promosi JTown Food &amp; Entertainment Center</p>
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <div v-if="errorMsg" class="error-alert" role="alert">
          {{ errorMsg }}
        </div>

        <div class="form-group">
          <label for="email">Email Address</label>
          <input
            v-model="email"
            type="email"
            id="email"
            required
            autocomplete="email"
            placeholder="admin@jtown.com"
            :disabled="isLoading"
          />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            v-model="password"
            type="password"
            id="password"
            required
            autocomplete="current-password"
            placeholder="Masukkan kata sandi"
            :disabled="isLoading"
          />
        </div>

        <button type="submit" class="btn btn-primary btn-login" :disabled="isLoading">
          <span v-if="isLoading">Memproses...</span>
          <span v-else>Masuk</span>
        </button>
      </form>

      <div class="login-footer">
        <router-link to="/" class="back-link">&larr; Kembali ke Website</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-background);
  padding: 1.5rem;
}

.login-card {
  width: 100%;
  max-width: 420px;
  padding: 2rem 1.75rem;
  padding: clamp(1.75rem, 4vh, 2.5rem) clamp(1.5rem, 4vw, 2.25rem);
  padding: clamp(1.75rem, 4dvh, 2.5rem) clamp(1.5rem, 4vw, 2.25rem);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
  box-shadow: var(--shadow-md);
  border: 1px solid var(--color-border);
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.login-logo {
  height: 38px;
  width: auto;
  margin: 0 auto 1.25rem;
  object-fit: contain;
}

.login-header h1 {
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 0.45rem;
}

.login-header p {
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  margin: 0;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.form-group label {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.875rem;
  color: var(--color-text);
}

.form-group input {
  min-height: 46px;
  padding: 0.75rem 1rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  color: var(--color-text);
  font-size: 1rem;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.form-group input::placeholder {
  color: var(--color-text-muted);
}

.form-group input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-primary-soft);
}

.btn-login {
  width: 100%;
  min-height: 48px;
  margin-top: 0.35rem;
  border-radius: var(--radius-md);
}

.btn-login:disabled {
  opacity: 0.65;
  cursor: not-allowed;
  transform: none;
}

.error-alert {
  padding: 0.85rem 1rem;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: var(--radius-md);
  color: #b91c1c;
  font-size: 0.875rem;
  line-height: 1.5;
}

.login-footer {
  margin-top: 1.75rem;
  text-align: center;
}

.back-link {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  color: var(--color-text-secondary);
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 500;
  transition: color var(--transition-fast);
}

.back-link:hover {
  color: var(--color-primary);
}

@media (max-width: 480px) {
  .login-card {
    padding: 2rem 1.5rem;
    border-radius: var(--radius-lg);
  }
}
</style>
