<script setup>
import { ref, onMounted } from 'vue';

const isVisible = ref(false);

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

onMounted(() => {
  requestAnimationFrame(() => {
    isVisible.value = true;
  });
});
</script>

<template>
  <section id="home" class="hero-section">
    <div class="hero-media" aria-hidden="true">
      <div class="hero-bg"></div>
      <div class="hero-scrim"></div>
    </div>

    <div class="container hero-container">
      <div class="hero-content" :class="{ 'is-visible': isVisible }">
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

      <!-- Quick Highlights Bar -->
      <div class="hero-strip" :class="{ 'is-visible': isVisible }">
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
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: calc(clamp(4.75rem, 9dvh, 6.75rem) + env(safe-area-inset-top)) 0
    calc(clamp(1rem, 2.8dvh, 2.25rem) + env(safe-area-inset-bottom));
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
  background-image: url('/BG-Homepage.jpeg');
  background-size: cover;
  background-position: center 42%;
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
  gap: clamp(1.1rem, 3.2dvh, 2.75rem);
}

.hero-content {
  max-width: 760px;
  width: 100%;
  min-width: 0;
  margin: auto 0;
  padding-top: clamp(0.5rem, 1.5dvh, 1.75rem);
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.8s var(--ease-out), transform 0.8s var(--ease-out);
}

.hero-content.is-visible {
  opacity: 1;
  transform: translateY(0);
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
  margin-bottom: clamp(0.75rem, 1.9dvh, 1.4rem);
}

.pill-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #34d399;
}

.hero-title {
  font-size: clamp(1.75rem, min(6.6vw, 6.2dvh), 4.2rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.035em;
  color: #ffffff;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.35);
  overflow-wrap: break-word;
  margin-bottom: clamp(0.65rem, 1.6dvh, 1.25rem);
}

.title-accent {
  color: #34d399;
}

.hero-subtitle {
  font-size: clamp(0.9rem, min(1.3vw, 2dvh), 1.1rem);
  font-weight: 500;
  color: rgba(248, 250, 249, 0.94);
  max-width: 540px;
  line-height: 1.68;
  text-shadow: 0 1px 12px rgba(0, 0, 0, 0.55);
  margin-bottom: clamp(1rem, 2.6dvh, 2rem);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.hero-btn-primary {
  padding: clamp(0.78rem, 1.5dvh, 0.98rem) clamp(1.35rem, 2.2vw, 1.95rem);
  font-size: clamp(0.88rem, 1.1vw, 0.96rem);
}

.hero-btn-glass {
  padding: clamp(0.78rem, 1.5dvh, 0.98rem) clamp(1.25rem, 2vw, 1.8rem);
  font-size: clamp(0.88rem, 1.1vw, 0.96rem);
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

/* Bottom Architectural Info Strip */
.hero-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: var(--radius-lg);
  overflow: hidden;
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.9s var(--ease-out) 0.15s,
    transform 0.9s var(--ease-out) 0.15s;
}

.hero-strip.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.strip-item {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: clamp(0.75rem, 1.5dvh, 1.1rem) clamp(0.85rem, 1.5vw, 1.3rem);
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
    grid-template-columns: repeat(2, 1fr);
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
    min-height: 100dvh;
    padding: calc(4.75rem + env(safe-area-inset-top)) 0 calc(1.15rem + env(safe-area-inset-bottom));
  }

  .hero-container {
    gap: clamp(1rem, 2.5dvh, 1.75rem);
  }

  .hero-content {
    padding-top: 0.35rem;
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
    padding: 0.76rem 0.65rem;
    font-size: 0.82rem;
    gap: 0.35rem;
    justify-content: center;
  }

  .strip-item {
    min-width: 0;
    padding: 0.75rem 0.85rem;
    gap: 0.65rem;
  }

  .strip-icon {
    width: 32px;
    height: 32px;
  }

  .strip-value {
    font-size: 0.82rem;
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
    gap: 0.4rem;
    padding: 0.68rem 0.72rem;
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
    font-size: 0.78rem;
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

  .hero-content {
    margin: 0;
    padding-top: 0.25rem;
  }
}
</style>
