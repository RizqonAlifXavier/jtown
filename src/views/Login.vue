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
  padding: 24px 16px;
}

.login-card {
  width: 100%;
  max-width: 400px;
  padding: 32px;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--color-border);
}

.login-header {
  text-align: center;
  margin-bottom: 24px;
}

.login-logo {
  height: 36px;
  width: auto;
  margin: 0 auto 16px;
  object-fit: contain;
}

.login-header h1 {
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 8px;
}

.login-header p {
  color: var(--color-text-secondary);
  font-size: 0.875rem;
  margin: 0;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-group label {
  font-family: var(--font-family);
  font-weight: 500;
  font-size: 0.875rem;
  color: var(--color-text);
}

.form-group input {
  min-height: 44px;
  padding: 0 12px;
  background: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  color: var(--color-text);
  font-size: 0.9375rem;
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
  min-height: 44px;
  margin-top: 4px;
  border-radius: var(--radius-sm);
}

.btn-login:disabled {
  opacity: 0.65;
  cursor: not-allowed;
  transform: none;
}

.error-alert {
  padding: 12px 16px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: var(--radius-sm);
  color: #b91c1c;
  font-size: 0.875rem;
  line-height: 1.5;
}

.login-footer {
  margin-top: 24px;
  text-align: center;
}

.back-link {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  color: var(--color-text-secondary);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  transition: color var(--transition-fast);
}

.back-link:hover {
  color: var(--color-primary);
}

@media (max-width: 480px) {
  .login-card {
    padding: 24px 20px;
    border-radius: var(--radius-md);
  }
}
</style>
