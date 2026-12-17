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
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.6rem 1.2rem;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: var(--radius-full);
  color: #ffffff;
  font-family: var(--font-display);
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.back-button:hover {
  background: rgba(255, 255, 255, 0.22);
  border-color: rgba(255, 255, 255, 0.4);
}

.hero-content {
  max-width: 820px;
}

.news-date-badge {
  display: inline-flex;
  padding: 0.35rem 0.9rem;
  background: rgba(255, 255, 255, 0.94);
  color: var(--color-text);
  border-radius: var(--radius-full);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.78rem;
  margin-bottom: 1.15rem;
}

.news-title {
  font-size: clamp(1.9rem, 4vw, 3rem);
  font-weight: 800;
  line-height: 1.15;
  color: #ffffff;
}

/* Body Section */
.news-body {
  padding: 0 0 5rem;
  margin-top: -3rem;
  position: relative;
  z-index: 5;
}

.content-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  padding: 3rem;
  border-radius: var(--radius-xl);
  color: var(--color-text);
  box-shadow: var(--shadow-md);
  max-width: 860px;
  margin: 0 auto;
}

.news-text {
  font-size: 1.06rem;
  line-height: 1.8;
  color: var(--color-text-secondary);
}

.news-footer {
  margin-top: 2.5rem;
  padding-top: 2rem;
  border-top: 1px solid var(--color-border);
  text-align: center;
}

.not-found {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 75vh;
  text-align: center;
  padding: 8rem 1.5rem 4rem;
}

.not-found h1 {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  margin-bottom: 0.75rem;
}

.not-found p {
  margin-bottom: 1.75rem;
}

@media (max-width: 768px) {
  .news-hero {
    min-height: 44vh;
    padding: 6.25rem 0 4.5rem;
  }

  .content-card {
    padding: 1.75rem 1.35rem;
    border-radius: var(--radius-lg);
  }

  .news-text {
    font-size: 0.98rem;
  }
}
</style>
