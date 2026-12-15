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
  min-height: 100svh;
  display: flex;
  align-items: flex-end;
  padding: 7.5rem 0 3rem;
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
  background: linear-gradient(
    180deg,
    rgba(10, 19, 17, 0.72) 0%,
    rgba(10, 19, 17, 0.44) 42%,
    rgba(10, 19, 17, 0.88) 88%,
    rgba(10, 19, 17, 0.96) 100%
  );
}

.hero-container {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

.hero-content {
  max-width: 760px;
  padding-top: 3rem;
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
  padding: 0.45rem 1rem;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  color: rgba(255, 255, 255, 0.94);
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  margin-bottom: 1.5rem;
}

.pill-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #34d399;
}

.hero-title {
  font-size: clamp(2.4rem, 5.4vw, 4.35rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.035em;
  color: #ffffff;
  margin-bottom: 1.35rem;
}

.title-accent {
  color: #34d399;
}

.hero-subtitle {
  font-size: clamp(1rem, 1.35vw, 1.15rem);
  color: rgba(255, 255, 255, 0.84);
  max-width: 600px;
  line-height: 1.72;
  margin-bottom: 2.25rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
}

.hero-btn-primary {
  padding: 1rem 2rem;
  font-size: 0.98rem;
}

.hero-btn-glass {
  padding: 1rem 1.85rem;
  font-size: 0.98rem;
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
  gap: 0.9rem;
  padding: 1.15rem 1.35rem;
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
  .hero-section {
    min-height: 92svh;
    padding: 6.5rem 0 2.25rem;
  }

  .hero-container {
    gap: 2.25rem;
  }

  .hero-content {
    padding-top: 1.5rem;
  }

  .hero-pill {
    margin-bottom: 1.15rem;
    font-size: 0.76rem;
  }

  .hero-subtitle {
    margin-bottom: 1.75rem;
  }

  .hero-actions {
    flex-direction: column;
  }

  .hero-btn-primary,
  .hero-btn-glass {
    width: 100%;
    justify-content: center;
  }

  .strip-item {
    padding: 0.95rem 1rem;
    gap: 0.75rem;
  }

  .strip-icon {
    width: 34px;
    height: 34px;
  }

  .strip-value {
    font-size: 0.84rem;
  }
}

@media (max-width: 480px) {
  .hero-section {
    min-height: 88svh;
    padding: 6rem 0 1.75rem;
  }

  .hero-strip {
    grid-template-columns: repeat(2, 1fr);
  }

  .strip-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
    padding: 0.85rem;
  }

  .strip-icon {
    width: 32px;
    height: 32px;
    border-radius: 50%;
  }

  .strip-label {
    font-size: 0.66rem;
  }

  .strip-value {
    font-size: 0.8rem;
    white-space: normal;
    line-height: 1.3;
  }
}

@media (max-height: 540px) and (orientation: landscape) {
  .hero-section {
    min-height: auto;
    padding: 5.5rem 0 2rem;
  }

  .hero-content {
    padding-top: 0.5rem;
  }
}
</style>
