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
    label: 'Opening Hours',
    value: 'Daily, 10:00 – 22:00',
    icon: 'clock',
  },
  {
    label: 'Rooftop Sports',
    value: 'Padeleon Court',
    icon: 'padel',
  },
  {
    label: 'EV Infrastructure',
    value: '240kW Ultra Fast',
    icon: 'bolt',
  },
  {
    label: 'Curated Directory',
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
          <div class="hero-pill">
            <span class="pill-dot"></span>
            <span>Jatinegara, Jakarta Timur</span>
          </div>

          <h1 class="hero-title">
            JTown <span class="title-accent">Food &amp;</span><br />
            Entertainment Center
          </h1>

          <p class="hero-subtitle">
            Destinasi hangout terbuka modern di Jakarta Timur — nikmati kuliner favorit,
            kopi artisan, padel rooftop pertama, dan stasiun pengisian EV 240kW dalam satu tempat.
          </p>

          <div class="hero-actions">
            <a href="#stores" class="btn btn-primary hero-btn-primary">
              <span>Explore Tenants</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </a>
            <a href="#contact" class="btn hero-btn-glass">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>Visit Us Today</span>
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
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 3 21 3 21 9"/>
                <polyline points="9 21 3 21 3 15"/>
                <line x1="21" y1="3" x2="14" y2="10"/>
                <line x1="3" y1="21" x2="10" y2="14"/>
              </svg>
              Lihat Poster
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
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
            <svg v-if="item.icon === 'clock'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="9"/>
              <path d="M12 7v5l3.2 2"/>
            </svg>
            <!-- Padel Racket & Ball -->
            <svg v-else-if="item.icon === 'padel'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M10.5 13.5 5 19a1.4 1.4 0 0 1-2-2l5.5-5.5"/>
              <path d="M9.6 14.4c-1.5-2.6-1.1-6.5 1.4-9 2.4-2.4 6.1-2.5 8.2-.4s2 5.8-.4 8.2c-2.5 2.5-6.4 2.9-9 .4z"/>
              <circle cx="14" cy="8.5" r="0.6" fill="currentColor" stroke="none"/>
              <circle cx="16.5" cy="9.5" r="0.6" fill="currentColor" stroke="none"/>
              <circle cx="15" cy="11.5" r="0.6" fill="currentColor" stroke="none"/>
              <circle cx="19" cy="18.5" r="2"/>
            </svg>
            <!-- EV Charging Station -->
            <svg v-else-if="item.icon === 'bolt'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 20V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V20"/>
              <path d="M3.5 20h13"/>
              <path d="M15 9h1.5a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0v-4.5L19.5 8"/>
              <path d="M10.5 8.5 8.5 12h2.2L9.5 15.5l2.5-4H9.8l.7-3z"/>
            </svg>
            <!-- Dining Utensils -->
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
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
  padding: 5.5rem 0 2rem;
  padding: calc(clamp(4.75rem, 8.8vh, 6.5rem) + env(safe-area-inset-top)) 0
    calc(clamp(1rem, 2.6vh, 2.25rem) + env(safe-area-inset-bottom));
  padding: calc(clamp(4.75rem, 8.8dvh, 6.5rem) + env(safe-area-inset-top)) 0
    calc(clamp(1rem, 2.6dvh, 2.25rem) + env(safe-area-inset-bottom));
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
  transform: scale(1.02);
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      90deg,
      rgba(10, 18, 16, 0.88) 0%,
      rgba(10, 18, 16, 0.76) 40%,
      rgba(10, 18, 16, 0.36) 72%,
      rgba(10, 18, 16, 0.24) 100%
    ),
    linear-gradient(
      180deg,
      rgba(10, 18, 16, 0.68) 0%,
      rgba(10, 18, 16, 0.22) 38%,
      rgba(10, 18, 16, 0.82) 86%,
      rgba(10, 18, 16, 0.96) 100%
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
  gap: clamp(1rem, 2.8vh, 2.4rem);
  gap: clamp(1rem, 2.8dvh, 2.4rem);
}

.hero-main {
  margin: auto 0;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: center;
  gap: clamp(1.5rem, 3vw, 3rem);
  width: 100%;
  min-width: 0;
}

.hero-content {
  max-width: 680px;
  width: 100%;
  min-width: 0;
}

.hero-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.42rem 0.95rem;
  border-radius: var(--radius-full);
  background: rgba(10, 18, 16, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: rgba(255, 255, 255, 0.95);
  font-family: var(--font-display);
  font-size: clamp(0.74rem, 1.1vw, 0.8rem);
  font-weight: 600;
  letter-spacing: 0.04em;
  margin-bottom: 1rem;
  margin-bottom: clamp(0.7rem, 1.8vh, 1.35rem);
  margin-bottom: clamp(0.7rem, 1.8dvh, 1.35rem);
}

.pill-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #34d399;
}

.hero-title {
  font-size: clamp(1.75rem, min(4.6vw, 5.8vh), 3.85rem);
  font-size: clamp(1.75rem, min(4.6vw, 5.8dvh), 3.85rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.035em;
  color: #ffffff;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.35);
  overflow-wrap: break-word;
  margin-bottom: clamp(0.6rem, 1.5vh, 1.15rem);
  margin-bottom: clamp(0.6rem, 1.5dvh, 1.15rem);
}

.title-accent {
  color: #34d399;
}

.hero-subtitle {
  font-size: clamp(0.88rem, min(1.22vw, 1.9vh), 1.06rem);
  font-size: clamp(0.88rem, min(1.22vw, 1.9dvh), 1.06rem);
  font-weight: 500;
  color: rgba(248, 250, 249, 0.94);
  max-width: 520px;
  line-height: 1.65;
  text-shadow: 0 1px 12px rgba(0, 0, 0, 0.55);
  margin-bottom: clamp(1rem, 2.4vh, 1.85rem);
  margin-bottom: clamp(1rem, 2.4dvh, 1.85rem);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.hero-btn-primary {
  padding: clamp(0.76rem, 1.4vh, 0.94rem) clamp(1.3rem, 2vw, 1.85rem);
  padding: clamp(0.76rem, 1.4dvh, 0.94rem) clamp(1.3rem, 2vw, 1.85rem);
  font-size: clamp(0.86rem, 1.05vw, 0.95rem);
}

.hero-btn-glass {
  padding: clamp(0.76rem, 1.4vh, 0.94rem) clamp(1.2rem, 1.9vw, 1.7rem);
  padding: clamp(0.76rem, 1.4dvh, 0.94rem) clamp(1.2rem, 1.9vw, 1.7rem);
  font-size: clamp(0.86rem, 1.05vw, 0.95rem);
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.28);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.hero-btn-glass:hover {
  background: rgba(255, 255, 255, 0.22);
  border-color: rgba(255, 255, 255, 0.55);
  color: #ffffff;
  transform: translateY(-2px);
}

/* Persistent Fun Run Poster Card on Hero */
.hero-event-card {
  width: 100%;
  max-width: 470px;
  margin-left: auto;
  min-width: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: rgba(14, 23, 21, 0.84);
  border: 1px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 22px 48px rgba(0, 0, 0, 0.42);
}

.event-poster-trigger {
  position: relative;
  display: block;
  width: 100%;
  padding: 0;
  border: none;
  background: #0a110f;
  cursor: pointer;
  overflow: hidden;
  line-height: 0;
}

.event-poster-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
  transition: transform 0.45s var(--ease-out);
}

.event-poster-trigger:hover .event-poster-img {
  transform: scale(1.025);
}

.poster-expand-tag {
  position: absolute;
  right: 0.65rem;
  bottom: 0.65rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.34rem 0.68rem;
  border-radius: var(--radius-full);
  background: rgba(10, 18, 16, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #ffffff;
  font-family: var(--font-display);
  font-size: 0.7rem;
  font-weight: 600;
  opacity: 0;
  transform: translateY(3px);
  transition: opacity var(--transition-fast), transform var(--transition-fast);
}

.event-poster-trigger:hover .poster-expand-tag,
.event-poster-trigger:focus-visible .poster-expand-tag {
  opacity: 1;
  transform: translateY(0);
}

.event-card-bar {
  padding: 0.85rem 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.event-card-meta {
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
  min-width: 0;
}

.event-card-kicker {
  font-family: var(--font-display);
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #34d399;
}

.event-card-title {
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 700;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.event-register-cta {
  padding: 0.62rem 1.1rem;
  min-height: 40px;
  font-size: 0.84rem;
  flex-shrink: 0;
}

/* Bottom Architectural Info Strip */
.hero-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: var(--radius-lg);
  overflow: hidden;
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.strip-item {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-width: 0;
  padding: clamp(0.7rem, 1.4vh, 1.05rem) clamp(0.8rem, 1.4vw, 1.25rem);
  padding: clamp(0.7rem, 1.4dvh, 1.05rem) clamp(0.8rem, 1.4vw, 1.25rem);
  background: rgba(14, 23, 21, 0.68);
}

.strip-icon {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: rgba(255, 255, 255, 0.82);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.strip-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.strip-label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.62);
  font-weight: 600;
}

.strip-value {
  font-family: var(--font-display);
  font-size: 0.92rem;
  font-weight: 700;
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
    gap: 1.25rem;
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
      rgba(10, 18, 16, 0.78) 0%,
      rgba(10, 18, 16, 0.72) 52%,
      rgba(10, 18, 16, 0.9) 88%,
      rgba(10, 18, 16, 0.96) 100%
    );
  }

  .hero-section {
    min-height: auto;
    padding: calc(4.85rem + env(safe-area-inset-top)) 0 calc(1.35rem + env(safe-area-inset-bottom));
  }

  .hero-bg {
    transform: none;
  }

  .hero-pill,
  .hero-btn-glass,
  .hero-event-card,
  .hero-strip {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
  }

  .hero-pill {
    background: rgba(10, 18, 16, 0.78);
  }

  .hero-btn-glass {
    background: rgba(14, 23, 21, 0.72);
  }

  .hero-event-card {
    max-width: 100%;
    border-radius: var(--radius-md);
    background: rgba(14, 23, 21, 0.94);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.34);
  }

  .hero-strip {
    background: rgba(255, 255, 255, 0.14);
  }

  .strip-item {
    min-width: 0;
    padding: 0.7rem 0.8rem;
    gap: 0.6rem;
    background: rgba(14, 23, 21, 0.9);
  }

  .hero-container {
    gap: 1.15rem;
  }

  .hero-main {
    margin: 0;
    gap: 1.05rem;
  }

  .hero-title {
    font-size: clamp(1.65rem, 6.4vw, 2.2rem);
  }

  .hero-subtitle {
    font-size: 0.86rem;
    line-height: 1.55;
    margin-bottom: 0.95rem;
  }

  .hero-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.6rem;
    width: 100%;
  }

  .hero-btn-primary,
  .hero-btn-glass {
    width: 100%;
    min-width: 0;
    padding: 0.72rem 0.65rem;
    font-size: 0.82rem;
    gap: 0.35rem;
    justify-content: center;
  }

  .event-card-bar {
    padding: 0.72rem 0.85rem;
    gap: 0.65rem;
  }

  .event-card-title {
    font-size: 0.86rem;
  }

  .event-register-cta {
    min-height: 40px;
    padding: 0.58rem 0.95rem;
    font-size: 0.82rem;
  }

  .poster-expand-tag {
    display: none;
  }

  .strip-icon {
    width: 30px;
    height: 30px;
  }

  .strip-value {
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .hero-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .strip-item {
    min-width: 0;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.35rem;
    padding: 0.65rem 0.72rem;
  }

  .strip-icon {
    width: 28px;
    height: 28px;
    border-radius: 50%;
  }

  .strip-icon svg {
    width: 15px;
    height: 15px;
  }

  .strip-label {
    font-size: 0.64rem;
  }

  .strip-value {
    font-size: 0.76rem;
    white-space: normal;
    line-height: 1.25;
  }
}

@media (max-width: 340px) {
  .hero-actions {
    grid-template-columns: 1fr;
  }
}

@media (max-height: 520px) and (orientation: landscape) {
  .hero-section {
    min-height: auto;
    padding: 4.75rem 0 1.5rem;
  }

  .hero-main {
    margin: 0;
  }
}
</style>
