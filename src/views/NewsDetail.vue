<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { newsService } from '../services/newsService';
import { sanitizeHtml } from '../utils/sanitize';
import { applyPageSeo, setDynamicJsonLd, clearDynamicJsonLd, toAbsoluteUrl } from '../utils/seo';

const route = useRoute();
const router = useRouter();

const newsItem = ref(null);
const isLoading = ref(true);

const loadNews = async () => {
  isLoading.value = true;
  const id = route.params.id;
  try {
    const loaded = await newsService.getById(id);
    newsItem.value = loaded;
    if (loaded) {
      const plainText = String(loaded.content || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
      const desc = plainText ? plainText.slice(0, 155) : 'Berita terbaru dari JTown Food & Entertainment Center Jatinegara, Jakarta Timur.';
      applyPageSeo({
        title: `${loaded.title} | JTown Food & Entertainment Center`,
        description: desc,
        path: `/news/${loaded.id}`,
        image: loaded.image || '/BG-Homepage.jpeg',
      });
      setDynamicJsonLd({
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: loaded.title,
        datePublished: loaded.date || undefined,
        image: [toAbsoluteUrl(loaded.image || '/BG-Homepage.jpeg')],
        publisher: {
          '@type': 'Organization',
          name: 'JTown Food & Entertainment Center',
          url: 'https://www.jtown.id/',
        },
      });
    } else {
      clearDynamicJsonLd();
      applyPageSeo({
        title: 'Berita Tidak Ditemukan | JTown Food & Entertainment Center',
        description: 'Berita yang Anda cari tidak tersedia.',
        path: route.fullPath || '/news',
        robots: 'noindex, nofollow',
      });
    }
  } catch (error) {
    console.error('Error loading news:', error);
  } finally {
    isLoading.value = false;
  }
};

const goBack = () => {
  router.push('/');
};

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

onMounted(() => {
  loadNews();
});

onUnmounted(() => {
  clearDynamicJsonLd();
});

watch(() => route.params.id, loadNews);
</script>

<template>
  <div class="news-detail-page">
    <div v-if="isLoading" class="container loading-container">
      <div class="loader"></div>
      <p>Memuat berita...</p>
    </div>

    <div v-else-if="newsItem" class="news-detail">
      <!-- Hero Section -->
      <div
        class="news-hero"
        :style="newsItem.image ? { backgroundImage: `url(${newsItem.image})` } : {}"
      >
        <div class="hero-overlay"></div>
        <div class="container hero-inner">
          <button type="button" @click="goBack" class="back-button">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7"/>
            </svg>
            <span>Kembali</span>
          </button>

          <div class="hero-content">
            <span v-if="newsItem.date" class="news-date-badge">{{ formatDate(newsItem.date) }}</span>
            <h1 class="news-title">{{ newsItem.title }}</h1>
          </div>
        </div>
      </div>

      <!-- Content Section -->
      <div class="news-body">
        <div class="container">
          <article class="content-card">
            <div class="news-text" v-html="sanitizeHtml(newsItem.content)"></div>

            <div class="news-footer">
              <button type="button" @click="goBack" class="btn btn-primary">
                Kembali ke Beranda
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>

    <!-- News not found -->
    <div v-else class="not-found">
      <div class="container">
        <h1>Berita Tidak Ditemukan</h1>
        <p>Maaf, berita yang Anda cari tidak tersedia.</p>
        <button type="button" @click="goBack" class="btn btn-primary">Kembali ke Beranda</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.news-detail-page {
  min-height: 100vh;
  background: var(--color-background);
  color: var(--color-text);
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 75vh;
  padding-top: 6rem;
}

.loader {
  width: 40px;
  height: 40px;
  border: 3px solid var(--color-border-strong);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 0.9s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Hero Section */
.news-hero {
  position: relative;
  min-height: 44vh;
  min-height: clamp(290px, 44vh, 440px);
  min-height: clamp(290px, 44dvh, 440px);
  background-color: var(--color-dark);
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
  padding: 5.5rem 0 4rem;
  padding: calc(clamp(5.25rem, 10vh, 7rem) + env(safe-area-inset-top)) 0 clamp(3.75rem, 7vh, 5rem);
  padding: calc(clamp(5.25rem, 10dvh, 7rem) + env(safe-area-inset-top)) 0 clamp(3.75rem, 7dvh, 5rem);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(10, 19, 17, 0.56) 0%,
    rgba(10, 19, 17, 0.88) 100%
  );
}

.hero-inner {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2rem;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 16px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: var(--radius-sm);
  color: #ffffff;
  font-family: var(--font-family);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.back-button:hover {
  background: rgba(255, 255, 255, 0.18);
  border-color: rgba(255, 255, 255, 0.32);
}

.hero-content {
  max-width: 800px;
}

.news-date-badge {
  display: inline-flex;
  padding: 4px 10px;
  background: rgba(255, 255, 255, 0.94);
  color: var(--color-text);
  border-radius: var(--radius-xs);
  font-family: var(--font-family);
  font-weight: 500;
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
  margin-bottom: 16px;
}

.news-title {
  font-size: clamp(1.875rem, 3.8vw, 2.75rem);
  font-weight: 600;
  line-height: 1.14;
  letter-spacing: -0.025em;
  color: #ffffff;
}

/* Body Section */
.news-body {
  padding: 0 0 72px;
  margin-top: -40px;
  position: relative;
  z-index: 5;
}

.content-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  padding: 36px;
  border-radius: var(--radius-lg);
  color: var(--color-text);
  box-shadow: var(--shadow-sm);
  max-width: 820px;
  margin: 0 auto;
}

.news-text {
  font-size: 1rem;
  line-height: 1.75;
  color: var(--color-text-secondary);
}

.news-footer {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--color-border);
  text-align: center;
}

.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 75vh;
  text-align: center;
  padding: 120px 24px 64px;
}

.not-found h1 {
  font-size: clamp(1.625rem, 3.5vw, 2.25rem);
  margin-bottom: 12px;
}

.not-found p {
  margin-bottom: 24px;
}

@media (max-width: 768px) {
  .news-hero {
    min-height: 44vh;
    padding: 96px 0 64px;
  }

  .content-card {
    padding: 24px 20px;
    border-radius: var(--radius-md);
  }

  .news-text {
    font-size: 0.9375rem;
  }
}
</style>
