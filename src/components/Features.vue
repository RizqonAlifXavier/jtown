<script setup>
import ChristmasDecor from './ChristmasDecor.vue';
import { useChristmasSeason } from '../utils/season';

const { isChristmas } = useChristmasSeason();

const flagshipFeatures = [
  {
    icon: 'padel',
    tag: 'Pertama di Jakarta Timur',
    location: 'Floor 3, Rooftop',
    title: 'Padeleon Rooftop Court',
    description:
      'Lapangan padel terbuka di lantai rooftop dengan pemandangan kota Jakarta Timur, cocok untuk latihan kasual hingga pertandingan komunitas.',
  },
  {
    icon: 'ev',
    tag: '240kW Supercharger',
    location: 'Area Parkir, All EV',
    title: 'Ultra Fast EV Charging Station',
    description:
      'Stasiun pengisian daya kendaraan listrik pertama di Jakarta Timur berdaya hingga 240kW sehingga Anda dapat mengisi daya sembari bersantap.',
  },
];

const lifestyleFeatures = [
  {
    icon: 'dining',
    title: 'Kuliner Beragam',
    meta: 'Ground & Floor 1',
    description:
      'Pilihan restoran dan jajanan populer mulai dari Yoshinoya, Solaria, Sate Malibu, Street Sushi, hingga Pisang Goreng Madu Bu Nanik.',
  },
  {
    icon: 'coffee',
    title: 'Coffee & Beverages',
    meta: 'Ground Floor',
    description:
      'Fore Coffee dan Coffee Agam siap menemani sesi kerja, pertemuan santai, maupun waktu istirahat Anda.',
  },
  {
    icon: 'fitness',
    title: '24/7 Fitness & Wellness',
    meta: 'Floor 2',
    description:
      'Anytime Fitness buka 24 jam penuh di lantai 2 dengan peralatan lengkap untuk rutinitas kebugaran Anda.',
  },
  {
    icon: 'entertainment',
    title: 'Entertainment & Play',
    meta: 'Floor 1 & Floor 2',
    description:
      'Mulai dari arena bermain anak Kiddie Crabs hingga ruang berkumpul malam bersama teman di Outbreak dan Tomlex.',
  },
  {
    icon: 'community',
    title: 'Community & Learning',
    meta: 'Floor 1',
    description:
      'Ruang komunitas GBI dan pusat edukasi Gemilang Edukasi Indonesia untuk kegiatan sosial dan pengembangan diri.',
  },
];
</script>

<template>
  <section id="features" class="features-section section" :class="{ 'is-christmas': isChristmas }">
    <div v-if="isChristmas" class="features-corner-baubles features-corner-baubles--left" aria-hidden="true">
      <ChristmasDecor variant="bauble-cluster-left" />
    </div>
    <div v-if="isChristmas" class="features-corner-baubles features-corner-baubles--right" aria-hidden="true">
      <ChristmasDecor variant="bauble-cluster-right" />
    </div>
    <div class="container">
      <ChristmasDecor variant="section-divider" />
      <div class="features-header-stage">
        <ChristmasDecor variant="bell-3d" class="features-side-prop" />
        <div class="section-header text-center">
          <span class="section-eyebrow">Fasilitas utama</span>
          <h2>Facilities</h2>
          <p>Fasilitas gaya hidup di JTown Food &amp; Entertainment Center untuk bersantap, berolahraga, dan bersosialisasi</p>
        </div>
        <ChristmasDecor variant="tree-3d" class="features-side-prop features-side-prop--tree" />
      </div>

      <!-- Flagship Spotlight Tier -->
      <div class="flagship-grid">
        <article
          v-for="(feature, idx) in flagshipFeatures"
          :key="idx"
          class="flagship-card"
        >
          <ChristmasDecor variant="string-lights" class="flagship-string-lights" />
          <div v-if="isChristmas" class="flagship-corner-ornament" aria-hidden="true">
            <ChristmasDecor :variant="idx === 0 ? 'star-ornament-3d' : 'snowflake-ornament-3d'" />
          </div>
          <svg
            v-if="isChristmas"
            class="flagship-xmas-star"
            xmlns="http://www.w3.org/2000/svg"
            width="84"
            height="84"
            viewBox="0 0 84 84"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="currentColor" stroke-width="1" stroke-linecap="round">
              <line x1="42" y1="8" x2="42" y2="76" />
              <line x1="8" y1="42" x2="76" y2="42" />
              <line x1="18" y1="18" x2="66" y2="66" />
              <line x1="66" y1="18" x2="18" y2="66" />
              <circle cx="42" cy="42" r="9" />
            </g>
          </svg>
          <div class="flagship-top">
            <div class="flagship-icon-box" aria-hidden="true">
              <!-- Padel Racket & Ball -->
              <svg v-if="feature.icon === 'padel'" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M10.5 13.5 5 19a1.4 1.4 0 0 1-2-2l5.5-5.5"/>
                <path d="M9.6 14.4c-1.5-2.6-1.1-6.5 1.4-9 2.4-2.4 6.1-2.5 8.2-.4s2 5.8-.4 8.2c-2.5 2.5-6.4 2.9-9 .4z"/>
                <circle cx="19" cy="18.5" r="2"/>
              </svg>
              <!-- EV Charging Station -->
              <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 20V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5V20"/>
                <path d="M3.5 20h13"/>
                <path d="M15 9h1.5a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0v-4.5L19.5 8"/>
                <path d="M10.5 8.5 8.5 12h2.2L9.5 15.5l2.5-4H9.8l.7-3z"/>
              </svg>
            </div>
            <span class="flagship-badge">{{ feature.tag }}</span>
          </div>

          <div class="flagship-body">
            <h3 class="flagship-title">{{ feature.title }}</h3>
            <p class="flagship-desc">{{ feature.description }}</p>
          </div>

          <div class="flagship-footer">
            <span class="flagship-location">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              {{ feature.location }}
            </span>
          </div>
        </article>
      </div>

      <!-- Lifestyle Pillars Grid -->
      <div class="pillars-grid">
        <article
          v-for="(feature, idx) in lifestyleFeatures"
          :key="idx"
          class="pillar-card"
        >
          <div class="pillar-header">
            <div class="pillar-icon-box" aria-hidden="true">
              <!-- Dining -->
              <svg v-if="feature.icon === 'dining'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M7 3v7a2.5 2.5 0 0 0 5 0V3"/>
                <path d="M9.5 3v18"/>
                <path d="M17 3v18"/>
                <path d="M17 3c2 1.2 2.8 3.6 2.5 7H17"/>
              </svg>
              <!-- Coffee -->
              <svg v-else-if="feature.icon === 'coffee'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 8h1.5a3 3 0 0 1 0 6H17"/>
                <path d="M4 8h13v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8z"/>
                <line x1="7" y1="3" x2="7" y2="5"/>
                <line x1="11" y1="3" x2="11" y2="5"/>
                <line x1="15" y1="3" x2="15" y2="5"/>
              </svg>
              <!-- Fitness -->
              <svg v-else-if="feature.icon === 'fitness'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6.5 6.5v11"/>
                <path d="M17.5 6.5v11"/>
                <path d="M3.5 9v6"/>
                <path d="M20.5 9v6"/>
                <line x1="6.5" y1="12" x2="17.5" y2="12"/>
              </svg>
              <!-- Entertainment -->
              <svg v-else-if="feature.icon === 'entertainment'" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1.5a1.5 1.5 0 0 0 0 3V15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1.5a1.5 1.5 0 0 0 0-3V9z"/>
                <line x1="9" y1="7" x2="9" y2="17" stroke-dasharray="2 2"/>
              </svg>
              <!-- Community -->
              <svg v-else xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20"/>
                <circle cx="10" cy="8" r="3.5"/>
                <path d="M20 20v-1.5a3.5 3.5 0 0 0-2.5-3.35"/>
                <path d="M15.5 4.7a3.5 3.5 0 0 1 0 6.6"/>
              </svg>
            </div>
            <span class="pillar-meta">{{ feature.meta }}</span>
          </div>
          <h3 class="pillar-title">{{ feature.title }}</h3>
          <p class="pillar-desc">{{ feature.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.features-section {
  background: var(--color-background);
  border-bottom: 1px solid var(--color-border);
}

.features-corner-baubles {
  position: absolute;
  top: 0;
  width: clamp(72px, 7.2vw, 102px);
  z-index: 1;
  pointer-events: none;
}

.features-corner-baubles--left {
  left: max(12px, calc(50% - 690px));
}

.features-corner-baubles--right {
  right: max(12px, calc(50% - 690px));
}

.features-corner-baubles :deep(svg) {
  width: 100%;
  height: auto;
}

.flagship-corner-ornament {
  position: absolute;
  right: 20px;
  bottom: 10px;
  width: 44px;
  opacity: 0.92;
  pointer-events: none;
  z-index: 1;
}

.flagship-corner-ornament :deep(svg) {
  width: 100%;
  height: auto;
}

@media (max-width: 960px) {
  .features-corner-baubles {
    width: 60px;
  }
}

@media (max-width: 640px) {
  .features-corner-baubles {
    display: none;
  }

  .flagship-corner-ornament {
    width: 36px;
    right: 14px;
    bottom: 8px;
  }
}

.features-header-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
}

.features-side-prop {
  width: 62px;
  height: auto;
  flex-shrink: 0;
}

.features-side-prop--tree {
  width: 78px;
  height: 78px;
}

.flagship-string-lights {
  top: -2px;
  opacity: 0.85;
}

.features-section.is-christmas .flagship-card {
  padding-top: 52px;
}

@media (max-width: 768px) {
  .features-header-stage {
    gap: 8px;
  }

  .features-side-prop {
    width: 42px;
  }

  .features-side-prop--tree {
    width: 52px;
    height: 52px;
  }
}

@media (max-width: 480px) {
  .features-side-prop {
    display: none;
  }
}

/* Flagship Spotlight Row */
.flagship-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.flagship-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 28px;
  border-radius: var(--radius-xl);
  background: var(--color-dark);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #ffffff;
  overflow: hidden;
  transition: border-color var(--transition-fast);
}

.flagship-card:hover {
  border-color: rgba(255, 255, 255, 0.16);
}

.flagship-xmas-star {
  position: absolute;
  right: -12px;
  bottom: -12px;
  color: var(--season-gold-light, #e7cb8f);
  opacity: 0.14;
  pointer-events: none;
}

.features-section.is-christmas .flagship-card {
  border-color: rgba(231, 203, 143, 0.16);
  border-top: 2px solid rgba(231, 203, 143, 0.44);
}

.features-section.is-christmas .flagship-icon-box {
  border-color: rgba(231, 203, 143, 0.24);
  color: var(--season-gold-light, #e7cb8f);
}

.features-section.is-christmas .flagship-badge {
  background: rgba(155, 34, 38, 0.28);
  border-color: rgba(231, 203, 143, 0.3);
  color: var(--season-gold-light, #e7cb8f);
}

.features-section.is-christmas .pillar-card {
  border-color: rgba(184, 141, 62, 0.18);
}

.features-section.is-christmas .pillar-card:hover {
  border-color: var(--season-gold-border);
}

.features-section.is-christmas .pillar-icon-box {
  border-color: rgba(184, 141, 62, 0.24);
}

.flagship-top {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
}

.flagship-icon-box {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.84);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.flagship-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: var(--radius-xs);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.8);
  font-family: var(--font-family);
  font-size: 0.75rem;
  font-weight: 500;
}

.flagship-body {
  position: relative;
  z-index: 2;
  flex: 1;
}

.flagship-title {
  font-size: 1.375rem;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 8px;
  letter-spacing: -0.02em;
}

.flagship-desc {
  font-size: 0.9375rem;
  color: rgba(255, 255, 255, 0.72);
  line-height: 1.6;
  margin: 0;
}

.flagship-footer {
  position: relative;
  z-index: 2;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.flagship-location {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-family);
  font-size: 0.8125rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.72);
}

/* Lifestyle Pillars Row */
.pillars-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
}

.pillar-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 20px;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-xs);
  transition:
    box-shadow var(--transition-fast),
    border-color var(--transition-fast);
}

.pillar-card:hover {
  box-shadow: var(--shadow-sm);
  border-color: var(--color-border-strong);
}

.pillar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 16px;
}

.pillar-icon-box {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.pillar-meta {
  font-size: 0.75rem;
  font-weight: 400;
  color: var(--color-text-muted);
  text-align: right;
}

.pillar-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 8px;
}

.pillar-desc {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  line-height: 1.55;
  margin: 0;
}

@media (max-width: 1120px) {
  .pillars-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .flagship-grid {
    grid-template-columns: 1fr;
    gap: 12px;
    margin-bottom: 12px;
  }

  .flagship-card {
    padding: 20px;
    border-radius: var(--radius-lg);
  }

  .flagship-top {
    margin-bottom: 16px;
  }

  .flagship-title {
    font-size: 1.25rem;
  }

  .flagship-desc {
    font-size: 0.875rem;
  }

  .flagship-footer {
    margin-top: 16px;
    padding-top: 12px;
  }

  .pillars-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .pillar-card {
    padding: 16px;
    border-radius: var(--radius-md);
  }
}

@media (max-width: 520px) {
  .pillars-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .pillar-header {
    margin-bottom: 12px;
  }
}
</style>
