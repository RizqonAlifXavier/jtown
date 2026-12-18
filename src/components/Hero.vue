<script setup>
import { ref, onMounted } from 'vue';
import FunRunModal from './FunRunModal.vue';

const FUNRUN_POSTER = '/events/jtown-funrun-presale-2026.webp';
const FUNRUN_POSTER_SRCSET =
  '/events/jtown-funrun-presale-2026-sm.webp 600w, /events/jtown-funrun-presale-2026.webp 1024w';
const FUNRUN_REGISTER_URL = 'https://fun-run-azure.vercel.app/';

const isFunRunModalOpen = ref(false);

const quickHighlights = [
  {
    label: 'Opening hours',
    value: 'Daily, 10:00–22:00',
    icon: 'clock',
  },
  {
    label: 'Rooftop sports',
    value: 'Padeleon Court',
    icon: 'padel',
  },
  {
    label: 'EV charging',
    value: '240kW Ultra Fast',
    icon: 'bolt',
  },
  {
    label: 'Directory',
    value: '20+ Dining & Play',
    icon: 'store',
  },
];

// Tampilkan pop-up otomatis sekali saat pengunjung membuka website (tidak berulang saat back dari halaman lain)
let hasAutoShown = false;

onMounted(() => {
  if (!window.__jtownFunRunShown && !hasAutoShown) {
    window.__jtownFunRunShown = true;
    hasAutoShown = true;
    setTimeout(() => {
      isFunRunModalOpen.value = true;
    }, 150);
  }
});

const openFunRunModal = () => {
  isFunRunModalOpen.value = true;
};

const closeFunRunModal = () => {
  isFunRunModalOpen.value = false;
};
</script>

<template>
  <section id="home" class="hero-section">
    <div class="hero-media" aria-hidden="true">
      <img
        src="/BG-Homepage.webp"
        srcset="/BG-Homepage-mobile.webp 760w, /BG-Homepage.webp 1440w"
        sizes="100vw"
        width="1440"
        height="1080"
        alt=""
        fetchpriority="high"
        decoding="sync"
        class="hero-bg"
      />
      <div class="hero-scrim"></div>
    </div>

    <div class="container hero-container">
      <!-- Main Split: Left Headline + Right Persistent Fun Run Poster Card -->
      <div class="hero-main">
        <div class="hero-content">
          <p class="hero-location">Jatinegara, Jakarta Timur</p>

          <h1 class="hero-title">
            JTown Food &amp;<br />
            Entertainment Center
          </h1>

          <p class="hero-subtitle">
            Destinasi hangout terbuka di Jakarta Timur dengan kuliner pilihan, kopi artisan,
            padel rooftop pertama, dan stasiun pengisian EV 240kW dalam satu lokasi
          </p>

          <div class="hero-actions">
            <a href="#stores" class="btn btn-primary hero-btn-primary">
              <span>Explore Tenants</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
            <a href="#contact" class="btn hero-btn-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>Visit Us</span>
            </a>
          </div>
        </div>

        <!-- Persistent Fun Run Presale Poster Card -->
        <aside class="hero-event-card" aria-label="JTown Fun Run Presale">
          <button
            type="button"
            class="event-poster-trigger"
            aria-label="Perbesar poster JTown Fun Run Presale"
            @click="openFunRunModal"
          >
            <img
              :src="FUNRUN_POSTER"
              :srcset="FUNRUN_POSTER_SRCSET"
              sizes="(max-width: 768px) 92vw, 470px"
              width="1024"
              height="576"
              alt="JTown Fun Run Presale Ticket — 5K & 1K Kids Run"
              class="event-poster-img"
              decoding="async"
            />
            <span class="poster-expand-tag" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 3 21 3 21 9"/>
                <polyline points="9 21 3 21 3 15"/>
                <line x1="21" y1="3" x2="14" y2="10"/>
                <line x1="3" y1="21" x2="10" y2="14"/>
              </svg>
              Lihat poster
            </span>
          </button>

          <div class="event-card-bar">
            <div class="event-card-meta">
              <span class="event-card-kicker">Presale 14–26 Des</span>
              <strong class="event-card-title">Fun Run 5K &amp; 1K Kids</strong>
            </div>

            <a
              :href="FUNRUN_REGISTER_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary event-register-cta"
            >
              <span>Daftar</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
          </div>
        </aside>
      </div>

      <!-- Quick Highlights Bar -->
      <div class="hero-strip">
        <div v-for="(item, idx) in quickHighlights" :key="idx" class="strip-item">
          <div class="strip-icon" aria-hidden="true">
            <!-- Clock -->
            <svg v-if="item.icon === 'clock'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="9"/>
              <path d="M12 7v5l3.2 2"/>
            </svg>
            <!-- Padel Racket & Ball -->
            <svg v-else-if="item.icon === 'padel'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M10.5 13.5 5 19a1.4 1.4 0 0 1-2-2l5.5-5.5"/>
              <path d="M9.6 14.4c-1.5-2.6-1.1-6.5 1.4-9 2.4-2.4 6.1-2.5 8.2-.4s2 5.8-.4 8.2c-2.5 2.5-6.4 2.9-9 .4z"/>
              <circle cx="19" cy="18.5" r="2"/>
            </svg>
            <!-- EV Charging Station -->
            <svg v-else-if="item.icon === 'bolt'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 20V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V20"/>
              <path d="M3.5 20h13"/>
              <path d="M15 9h1.5a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0v-4.5L19.5 8"/>
              <path d="M10.5 8.5 8.5 12h2.2L9.5 15.5l2.5-4H9.8l.7-3z"/>
            </svg>
            <!-- Dining Utensils -->
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7 3v7a2.5 2.5 0 0 0 5 0V3"/>
              <path d="M9.5 3v18"/>
              <path d="M17 3v18"/>
              <path d="M17 3c2 1.2 2.8 3.6 2.5 7H17"/>
            </svg>
          </div>
          <div class="strip-text">
            <span class="strip-label">{{ item.label }}</span>
            <strong class="strip-value">{{ item.value }}</strong>
          </div>
        </div>
      </div>
    </div>

    <!-- Auto-opening Welcome Pop-up Modal -->
    <FunRunModal
      :open="isFunRunModalOpen"
      :poster-src="FUNRUN_POSTER"
      :poster-srcset="FUNRUN_POSTER_SRCSET"
      :register-url="FUNRUN_REGISTER_URL"
      @close="closeFunRunModal"
    />
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: calc(96px + env(safe-area-inset-top)) 0 calc(32px + env(safe-area-inset-bottom));
  overflow: hidden;
  background-color: var(--color-dark);
}

.hero-media {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.hero-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 42%;
  pointer-events: none;
  user-select: none;
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      90deg,
      rgba(12, 19, 17, 0.88) 0%,
      rgba(12, 19, 17, 0.74) 44%,
      rgba(12, 19, 17, 0.42) 76%,
      rgba(12, 19, 17, 0.34) 100%
    ),
    linear-gradient(
      180deg,
      rgba(12, 19, 17, 0.64) 0%,
      rgba(12, 19, 17, 0.24) 40%,
      rgba(12, 19, 17, 0.84) 86%,
      rgba(12, 19, 17, 0.96) 100%
    );
}

.hero-container {
  position: relative;
  z-index: 2;
  flex: 1;
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
}

.hero-main {
  margin: auto 0;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: center;
  gap: 40px;
  width: 100%;
  min-width: 0;
}

.hero-content {
  max-width: 600px;
  width: 100%;
  min-width: 0;
}

.hero-location {
  font-family: var(--font-family);
  font-size: 0.875rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.76);
  margin-bottom: 12px;
}

.hero-title {
  font-size: clamp(2.125rem, 4.2vw, 3.5rem);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: #ffffff;
  overflow-wrap: break-word;
  margin-bottom: 16px;
}

.hero-subtitle {
  font-size: clamp(0.9375rem, 1.15vw, 1.0625rem);
  font-weight: 400;
  color: rgba(240, 244, 242, 0.86);
  max-width: 520px;
  line-height: 1.6;
  margin-bottom: 28px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hero-btn-primary,
.hero-btn-secondary {
  min-height: 44px;
  padding: 0 20px;
  font-size: 0.9375rem;
}

.hero-btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.2);
}

.hero-btn-secondary:hover {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.32);
  color: #ffffff;
}

/* Persistent Fun Run Poster Card on Hero */
.hero-event-card {
  width: 100%;
  max-width: 464px;
  margin-left: auto;
  min-width: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: rgba(17, 25, 23, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.36);
}

.event-poster-trigger {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: #0d1412;
  cursor: pointer;
  overflow: hidden;
  line-height: 0;
}

.event-poster-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
  transition: opacity var(--transition-fast);
}

.event-poster-trigger:hover .event-poster-img {
  opacity: 0.94;
}

.poster-expand-tag {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: var(--radius-xs);
  background: rgba(17, 25, 23, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #ffffff;
  font-family: var(--font-family);
  font-size: 0.75rem;
  font-weight: 500;
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.event-poster-trigger:hover .poster-expand-tag,
.event-poster-trigger:focus-visible .poster-expand-tag {
  opacity: 1;
}

.event-card-bar {
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.event-card-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.event-card-kicker {
  font-family: var(--font-family);
  font-size: 0.75rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: rgba(255, 255, 255, 0.68);
}

.event-card-title {
  font-family: var(--font-display);
  font-size: 0.9375rem;
  font-weight: 600;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.event-register-cta {
  padding: 0 16px;
  min-height: 40px;
  font-size: 0.875rem;
  flex-shrink: 0;
}

/* Bottom Architectural Info Strip */
.hero-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.strip-item {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 16px 20px;
  background: rgba(17, 25, 23, 0.86);
}

.strip-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.74);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.strip-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.strip-label {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.62);
  font-weight: 400;
}

.strip-value {
  font-family: var(--font-display);
  font-size: 0.875rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 1024px) {
  .hero-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 960px) {
  .hero-main {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .hero-event-card {
    max-width: 520px;
    margin-left: 0;
  }
}

@media (max-width: 768px) {
  .hero-scrim {
    background: linear-gradient(
      180deg,
      rgba(12, 19, 17, 0.8) 0%,
      rgba(12, 19, 17, 0.74) 52%,
      rgba(12, 19, 17, 0.9) 86%,
      rgba(12, 19, 17, 0.96) 100%
    );
  }

  .hero-section {
    min-height: auto;
    padding: calc(84px + env(safe-area-inset-top)) 0 calc(24px + env(safe-area-inset-bottom));
  }

  .hero-container {
    gap: 20px;
  }

  .hero-main {
    margin: 0;
    gap: 20px;
  }

  .hero-location {
    font-size: 0.8125rem;
    margin-bottom: 8px;
  }

  .hero-title {
    font-size: clamp(1.875rem, 7vw, 2.25rem);
    margin-bottom: 12px;
  }

  .hero-subtitle {
    font-size: 0.875rem;
    line-height: 1.55;
    margin-bottom: 20px;
  }

  .hero-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    width: 100%;
  }

  .hero-btn-primary,
  .hero-btn-secondary {
    width: 100%;
    min-width: 0;
    padding: 0 12px;
    font-size: 0.875rem;
    gap: 6px;
    justify-content: center;
  }

  .hero-event-card {
    max-width: 100%;
    border-radius: var(--radius-md);
    background: rgba(17, 25, 23, 0.94);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.3);
  }

  .event-card-bar {
    padding: 12px;
    gap: 12px;
  }

  .event-card-title {
    font-size: 0.875rem;
  }

  .event-register-cta {
    min-height: 40px;
    padding: 0 14px;
    font-size: 0.8125rem;
  }

  .poster-expand-tag {
    display: none;
  }

  .hero-strip {
    border-radius: var(--radius-md);
  }

  .strip-item {
    min-width: 0;
    align-items: flex-start;
    padding: 12px;
    gap: 10px;
    background: rgba(17, 25, 23, 0.92);
  }

  .strip-icon {
    width: 32px;
    height: 32px;
  }

  .strip-icon svg {
    width: 16px;
    height: 16px;
  }

  .strip-label {
    font-size: 0.75rem;
  }

  .strip-value {
    font-size: 0.8125rem;
    white-space: normal;
    line-height: 1.3;
  }
}

@media (max-width: 360px) {
  .hero-actions {
    grid-template-columns: 1fr;
  }
}

@media (max-height: 520px) and (orientation: landscape) {
  .hero-section {
    min-height: auto;
    padding: 76px 0 24px;
  }

  .hero-main {
    margin: 0;
  }
}
</style>
