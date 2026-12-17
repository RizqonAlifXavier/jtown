<script setup>
const flagshipFeatures = [
  {
    icon: 'padel',
    tag: 'First in East Jakarta',
    location: 'Floor 3 · Rooftop',
    title: 'Padeleon Rooftop Court',
    description:
      'Fasilitas olahraga Padel modern pertama di Jakarta Timur dengan pemandangan terbuka dari rooftop. Lengkap untuk latihan kasual hingga pertandingan komunitas.',
  },
  {
    icon: 'ev',
    tag: '240kW Supercharger',
    location: 'Parking Area · All EV',
    title: 'Ultra Fast EV Charging Station',
    description:
      'Pertama di Jakarta Timur. Stasiun pengisian daya kendaraan listrik berdaya hingga 240kW — isi penuh kendaraan listrik Anda sembari bersantai dan bersantap.',
  },
];

const lifestyleFeatures = [
  {
    icon: 'dining',
    title: 'Kuliner Beragam',
    meta: 'Ground & Floor 1',
    description:
      'Pilihan kuliner favorit mulai dari Yoshinoya, Solaria, Sate Malibu, Street Sushi, hingga Pisang Goreng Madu Bu Nanik.',
  },
  {
    icon: 'coffee',
    title: 'Coffee & Beverages',
    meta: 'Ground Floor',
    description:
      'Fore Coffee dan Coffee Agam siap menemani sesi kerja, meeting santai, maupun hangout sore Anda.',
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
      'Dari arena bermain anak Kiddie Crabs hingga hiburan malam bersama teman di Outbreak dan Tomlex.',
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
  <section id="features" class="features-section section">
    <div class="container">
      <div class="section-header text-center">
        <span class="section-eyebrow">Destination Highlights</span>
        <h2>Why Choose JTown Food &amp; Entertainment Center?</h2>
        <p>Fasilitas gaya hidup modern yang dirancang untuk kenyamanan bersantap, berolahraga, dan bersosialisasi</p>
      </div>

      <!-- Flagship Spotlight Tier -->
      <div class="flagship-grid">
        <article
          v-for="(feature, idx) in flagshipFeatures"
          :key="idx"
          class="flagship-card"
        >
          <div class="flagship-top">
            <div class="flagship-icon-box" aria-hidden="true">
              <!-- Padel Racket & Ball -->
              <svg v-if="feature.icon === 'padel'" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M10.5 13.5 5 19a1.4 1.4 0 0 1-2-2l5.5-5.5"/>
                <path d="M9.6 14.4c-1.5-2.6-1.1-6.5 1.4-9 2.4-2.4 6.1-2.5 8.2-.4s2 5.8-.4 8.2c-2.5 2.5-6.4 2.9-9 .4z"/>
                <circle cx="14" cy="8.5" r="0.65" fill="currentColor" stroke="none"/>
                <circle cx="16.5" cy="9.5" r="0.65" fill="currentColor" stroke="none"/>
                <circle cx="15" cy="11.5" r="0.65" fill="currentColor" stroke="none"/>
                <circle cx="19" cy="18.5" r="2"/>
              </svg>
              <!-- EV Charging Station -->
              <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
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
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
              <svg v-if="feature.icon === 'dining'" xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M7 3v7a2.5 2.5 0 0 0 5 0V3"/>
                <path d="M9.5 3v18"/>
                <path d="M17 3v18"/>
                <path d="M17 3c2 1.2 2.8 3.6 2.5 7H17"/>
              </svg>
              <!-- Coffee -->
              <svg v-else-if="feature.icon === 'coffee'" xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 8h1.5a3 3 0 0 1 0 6H17"/>
                <path d="M4 8h13v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8z"/>
                <line x1="7" y1="3" x2="7" y2="5"/>
                <line x1="11" y1="3" x2="11" y2="5"/>
                <line x1="15" y1="3" x2="15" y2="5"/>
              </svg>
              <!-- Fitness -->
              <svg v-else-if="feature.icon === 'fitness'" xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M6.5 6.5v11"/>
                <path d="M17.5 6.5v11"/>
                <path d="M3.5 9v6"/>
                <path d="M20.5 9v6"/>
                <line x1="6.5" y1="12" x2="17.5" y2="12"/>
              </svg>
              <!-- Entertainment -->
              <svg v-else-if="feature.icon === 'entertainment'" xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1.5a1.5 1.5 0 0 0 0 3V15a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1.5a1.5 1.5 0 0 0 0-3V9z"/>
                <line x1="9" y1="7" x2="9" y2="17" stroke-dasharray="2 2"/>
              </svg>
              <!-- Community -->
              <svg v-else xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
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

/* Flagship Spotlight Row */
.flagship-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.flagship-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 2.25rem;
  border-radius: var(--radius-xl);
  background: linear-gradient(160deg, #15211e 0%, #0e1614 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #ffffff;
  overflow: hidden;
  box-shadow: var(--shadow-md);
  transition: transform var(--transition-base), box-shadow var(--transition-base), border-color var(--transition-base);
}

.flagship-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  border-color: rgba(255, 255, 255, 0.2);
}

.flagship-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.75rem;
}

.flagship-icon-box {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.flagship-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.36rem 0.85rem;
  border-radius: var(--radius-full);
  background: rgba(198, 157, 89, 0.14);
  border: 1px solid rgba(198, 157, 89, 0.32);
  color: #e2c58d;
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.flagship-body {
  flex: 1;
}

.flagship-title {
  font-size: 1.55rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 0.7rem;
  letter-spacing: -0.025em;
}

.flagship-desc {
  font-size: 0.96rem;
  color: rgba(255, 255, 255, 0.76);
  line-height: 1.68;
  margin: 0;
}

.flagship-footer {
  margin-top: 1.75rem;
  padding-top: 1.15rem;
  border-top: 1px solid rgba(255, 255, 255, 0.09);
}

.flagship-location {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.78);
}

/* Lifestyle Pillars Row */
.pillars-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 1.25rem;
}

.pillar-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 1.5rem;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-xs);
  transition:
    transform var(--transition-base),
    box-shadow var(--transition-base),
    border-color var(--transition-base);
}

.pillar-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: var(--color-border-strong);
}

.pillar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 1.15rem;
}

.pillar-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--color-background);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: border-color var(--transition-fast), background-color var(--transition-fast);
}

.pillar-card:hover .pillar-icon-box {
  border-color: var(--color-border-strong);
  background: var(--color-surface-muted);
}

.pillar-meta {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--color-text-muted);
  text-align: right;
}

.pillar-title {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 0.5rem;
}

.pillar-desc {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin: 0;
}

@media (max-width: 1120px) {
  .pillars-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 820px) {
  .flagship-grid {
    grid-template-columns: 1fr;
    gap: 1.15rem;
  }

  .flagship-card {
    padding: 1.75rem;
    border-radius: var(--radius-lg);
  }

  .flagship-title {
    font-size: 1.35rem;
  }

  .pillars-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }
}

@media (max-width: 520px) {
  .pillars-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .flagship-top {
    flex-direction: column;
    gap: 0.85rem;
  }
}
</style>
