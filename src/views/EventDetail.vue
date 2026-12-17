<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { eventService } from '../services/eventService';
import { applyPageSeo, setDynamicJsonLd, clearDynamicJsonLd, toAbsoluteUrl } from '../utils/seo';

const route = useRoute();
const router = useRouter();

const event = ref(null);

const loadEvent = async () => {
  const id = parseInt(route.params.id, 10);
  const loaded = await eventService.getById(id);
  event.value = loaded;

  if (loaded) {
    const desc =
      loaded.subtitle ||
      (loaded.fullDescription ? loaded.fullDescription.slice(0, 155) : 'Event seru di JTown Food & Entertainment Center Jatinegara, Jakarta Timur.');
    applyPageSeo({
      title: `${loaded.title} | JTown Food & Entertainment Center Jatinegara`,
      description: desc,
      path: `/event/${loaded.id}`,
      image: loaded.image || '/BG-Homepage.jpeg',
    });
    setDynamicJsonLd({
      '@context': 'https://schema.org',
      '@type': 'Event',
      name: loaded.title,
      description: loaded.fullDescription || desc,
      image: [toAbsoluteUrl(loaded.image || '/BG-Homepage.jpeg')],
      endDate: loaded.endDate || undefined,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: {
        '@type': 'Place',
        name: loaded.location
          ? `${loaded.location} — JTown Food & Entertainment Center`
          : 'JTown Food & Entertainment Center',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Jl. Raya Jatinegara Timur No. 60, RT.11/RW.3, Bali Mester',
          addressLocality: 'Jatinegara, Kota Jakarta Timur',
          addressRegion: 'DKI Jakarta',
          postalCode: '13310',
          addressCountry: 'ID',
        },
      },
      organizer: {
        '@type': 'Organization',
        name: 'JTown Food & Entertainment Center',
        url: 'https://www.jtown.id/',
      },
    });
  } else {
    clearDynamicJsonLd();
    applyPageSeo({
      title: 'Event Tidak Ditemukan | JTown Food & Entertainment Center',
      description: 'Event yang Anda cari tidak tersedia atau telah berakhir.',
      path: route.fullPath || '/event',
      robots: 'noindex, nofollow',
    });
  }
};

onMounted(() => {
  loadEvent();
});

onUnmounted(() => {
  clearDynamicJsonLd();
});

watch(() => route.params.id, loadEvent);

const goBack = () => {
  router.push('/');
};

const shareEvent = (platform) => {
  const url = encodeURIComponent(window.location.href);
  const title = encodeURIComponent(event.value?.title || 'JTown Food & Entertainment Center Event');
  const targets = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    x: `https://twitter.com/intent/tweet?text=${title}&url=${url}`,
    whatsapp: `https://wa.me/?text=${title}%20${url}`,
  };
  if (targets[platform]) {
    window.open(targets[platform], '_blank', 'noopener,noreferrer');
  }
};
</script>

<template>
  <div class="event-detail" v-if="event">
    <!-- Hero Section -->
    <div
      class="event-hero"
      :style="event.image ? { backgroundImage: `url(${event.image})` } : {}"
    >
      <div class="hero-overlay"></div>
      <div class="container hero-inner">
        <button type="button" @click="goBack" class="back-button">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          <span>Back to Home</span>
        </button>

        <div class="hero-content">
          <span v-if="event.badge" class="event-badge">
            {{ event.badge }}
          </span>
          <h1 class="event-title">{{ event.title }}</h1>
          <p v-if="event.subtitle" class="event-discount">{{ event.subtitle }}</p>

          <div class="event-meta">
            <span v-if="event.date" class="meta-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span>{{ event.date }}</span>
            </span>
            <span v-if="event.location" class="meta-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>{{ event.location }}</span>
            </span>
            <span v-if="event.category" class="meta-item">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
                <line x1="7" y1="7" x2="7.01" y2="7"/>
              </svg>
              <span>{{ event.category }}</span>
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Content Section -->
    <div class="event-content">
      <div class="container">
        <div class="content-grid">
          <!-- Main Content -->
          <div class="main-content">
            <section class="content-card">
              <h2>About This Event</h2>
              <p class="description">{{ event.fullDescription }}</p>
            </section>

            <section v-if="event.terms && event.terms.length" class="content-card">
              <h2>Terms &amp; Conditions</h2>
              <ul class="terms-list">
                <li v-for="(term, index) in event.terms" :key="index">
                  {{ term }}
                </li>
              </ul>
            </section>
          </div>

          <!-- Sidebar -->
          <aside class="sidebar">
            <div class="info-card">
              <h3>Event Details</h3>
              <div class="info-item">
                <span class="info-label">Schedule</span>
                <span class="info-value">{{ event.date }}</span>
              </div>
              <div v-if="event.location" class="info-item">
                <span class="info-label">Location</span>
                <span class="info-value">{{ event.location }}</span>
              </div>
              <div v-if="event.category" class="info-item">
                <span class="info-label">Category</span>
                <span class="info-value">{{ event.category }}</span>
              </div>
            </div>

            <div class="share-card">
              <h3>Share This Event</h3>
              <div class="share-buttons">
                <button
                  type="button"
                  class="share-btn"
                  aria-label="Share to WhatsApp"
                  @click="shareEvent('whatsapp')"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <span>WhatsApp</span>
                </button>
                <button
                  type="button"
                  class="share-btn"
                  aria-label="Share to Facebook"
                  @click="shareEvent('facebook')"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                  </svg>
                  <span>Facebook</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  </div>

  <!-- Event not found -->
  <div v-else class="not-found">
    <div class="container">
      <h1>Event Not Found</h1>
      <p>Maaf, event yang Anda cari tidak tersedia atau telah berakhir.</p>
      <button type="button" @click="goBack" class="btn btn-primary">Back to Home</button>
    </div>
  </div>
</template>

<style scoped>
.event-detail {
  min-height: 100vh;
  background: var(--color-background);
}

/* Hero Section */
.event-hero {
  position: relative;
  min-height: 46vh;
  min-height: clamp(300px, 46vh, 460px);
  min-height: clamp(300px, 46dvh, 460px);
  background-color: var(--color-dark);
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: flex-end;
  padding: 5.5rem 0 2.5rem;
  padding: calc(clamp(5.25rem, 10vh, 7rem) + env(safe-area-inset-top)) 0 clamp(2rem, 4vh, 3.25rem);
  padding: calc(clamp(5.25rem, 10dvh, 7rem) + env(safe-area-inset-top)) 0 clamp(2rem, 4dvh, 3.25rem);
  overflow: hidden;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(10, 19, 17, 0.56) 0%,
    rgba(10, 19, 17, 0.88) 100%
  );
  z-index: 1;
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

.event-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.9rem;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.94);
  color: var(--color-text);
  font-family: var(--font-display);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 1.15rem;
}

.event-title {
  font-size: clamp(2rem, 4.2vw, 3.25rem);
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 0.9rem;
  line-height: 1.12;
}

.event-discount {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.84);
  margin-bottom: 1.5rem;
  line-height: 1.65;
}

.event-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.92);
  font-size: 0.88rem;
  font-weight: 500;
  background: rgba(14, 23, 21, 0.55);
  backdrop-filter: blur(8px);
  padding: 0.55rem 1rem;
  border-radius: var(--radius-full);
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.meta-item svg {
  flex-shrink: 0;
  opacity: 0.8;
}

/* Body Section */
.event-content {
  padding: 3.5rem 0 5rem;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 2rem;
  align-items: start;
}

.main-content,
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.content-card,
.info-card,
.share-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 2rem;
  box-shadow: var(--shadow-xs);
}

.content-card h2 {
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 1rem;
}

.description {
  font-size: 1rem;
  line-height: 1.75;
  color: var(--color-text-secondary);
  margin: 0;
}

.terms-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.terms-list li {
  padding: 0.85rem 0 0.85rem 1.65rem;
  color: var(--color-text-secondary);
  border-bottom: 1px solid var(--color-border);
  position: relative;
  font-size: 0.95rem;
}

.terms-list li:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.terms-list li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 1.35rem;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--color-primary);
}

.info-card h3,
.share-card h3 {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 1.1rem;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--color-border);
}

.info-item:last-of-type {
  border-bottom: none;
  padding-bottom: 0;
}

.info-label {
  color: var(--color-text-muted);
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.info-value {
  color: var(--color-text);
  font-weight: 600;
  font-size: 0.95rem;
  line-height: 1.5;
}

.share-buttons {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
}

.share-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-height: 44px;
  padding: 0.65rem 1rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border-strong);
  background: var(--color-background);
  color: var(--color-text);
  font-family: var(--font-display);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color var(--transition-fast), background-color var(--transition-fast), color var(--transition-fast);
}

.share-btn:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
  background: var(--color-surface);
}

/* Not Found */
.not-found {
  min-height: 75vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 8rem 1.5rem 4rem;
}

.not-found h1 {
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  margin-bottom: 0.75rem;
}

.not-found p {
  font-size: 1rem;
  color: var(--color-text-secondary);
  margin-bottom: 1.75rem;
}

@media (max-width: 960px) {
  .content-grid {
    grid-template-columns: 1fr;
  }

  .sidebar {
    order: -1;
  }
}

@media (max-width: 768px) {
  .event-hero {
    min-height: 46vh;
    padding: 6.25rem 0 2.5rem;
  }

  .event-content {
    padding: 2.25rem 0 3.5rem;
  }

  .content-card,
  .info-card,
  .share-card {
    padding: 1.45rem;
  }
}
</style>
