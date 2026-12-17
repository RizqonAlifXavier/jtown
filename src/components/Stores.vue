<script setup>
import { ref, computed } from 'vue';

const storesByFloor = [
  {
    id: 'ground',
    floor: 'Ground Floor',
    shortLabel: 'Ground',
    stores: [
      {
        name: 'Yoshinoya',
        category: 'Japanese Food Restaurant',
        logo: '/logo/yoshinoya.webp',
        w: 220,
        h: 220,
        hours: 'Setiap Hari | 10.00 - 22.00',
        logoScale: 1.32,
      },
      {
        name: 'Solaria',
        category: 'Indonesian Food Restaurant',
        logo: '/logo/solaria.png',
        w: 320,
        h: 183,
        hours: 'Setiap Hari | 08.00 - 22.00',
      },
      {
        name: 'Fore Coffee',
        category: 'Coffee & Beverages',
        logo: '/logo/fore-sg.webp',
        w: 320,
        h: 132,
        hours: 'Setiap Hari | 08.00 - 23.00',
      },
      {
        name: 'Coffee Agam',
        category: 'Coffee & Beverages',
        logo: '/logo/agam web.webp',
        w: 220,
        h: 220,
        hours: 'Setiap Hari | 09.00 - 22.00',
        logoScale: 1.18,
      },
      {
        name: 'Pisang Goreng Madu Bu Nanik',
        category: 'Snacks & Desserts',
        logo: '/logo/Logo PGM PNG.webp',
        w: 221,
        h: 220,
        hours: 'Setiap Hari | 07.00 - 22.00',
        logoScale: 1.06,
      },
      {
        name: 'Paparonz Pizza',
        category: 'Italian Food Restaurant',
        logo: '/logo/paparonz.webp',
        w: 200,
        h: 200,
        hours: 'Setiap Hari | 10.00 - 22.00',
        squareTile: true,
      },
    ],
  },
  {
    id: 'floor-1',
    floor: 'Floor 1',
    shortLabel: 'Floor 1',
    stores: [
      {
        name: 'Sate Malibu',
        category: 'Indonesian Food Restaurant',
        logo: '/logo/Sate Malibu Tegal.webp',
        w: 220,
        h: 220,
        hours: 'Setiap Hari | 10.00 - 22.00',
        logoScale: 1.1,
      },
      {
        name: 'Kiddie Crabs',
        category: 'Playground',
        logo: '/logo/logo Kiddie Crab.webp',
        w: 320,
        h: 160,
        hours: 'Setiap Hari | 10.00 - 22.00',
        logoScale: 1.12,
      },
      {
        name: 'Gemilang Edukasi Indonesia (GEI)',
        category: 'Education',
        logo: '/logo/Gemilang.webp',
        w: 220,
        h: 220,
        hours: 'Setiap Hari | 10.00 - 22.00',
        logoScale: 1.16,
      },
      {
        name: 'Gereja GBI',
        category: 'Community',
        logo: '/logo/Logo GBI new.webp',
        w: 200,
        h: 200,
        hours: 'Minggu | 09.00 - 15.00',
        squareTile: true,
      },
      {
        name: 'Bakso Abang',
        category: 'Indonesian Food Restaurant',
        logo: '/logo/bakso abang web.webp',
        w: 220,
        h: 220,
        hours: 'Setiap Hari | 10.00 - 22.00',
        logoScale: 1.32,
      },
      {
        name: 'Bakmie Now',
        category: 'Noodles Restaurant',
        logo: '/logo/Bakmi Now Logo.webp',
        w: 200,
        h: 200,
        hours: 'Setiap Hari | 10.00 - 22.00',
        squareTile: true,
      },
      {
        name: 'Dapur Biranda',
        category: 'Indonesian Food Restaurant',
        logo: '/logo/Dapur Biranda.webp',
        w: 200,
        h: 200,
        hours: 'Setiap Hari | 10.00 - 22.00',
        squareTile: true,
      },
      {
        name: 'Street Sushi',
        category: 'Japanese Food Restaurant',
        logo: '/logo/Street Sushi.webp',
        w: 320,
        h: 137,
        hours: 'Setiap Hari | 10.00 - 22.00',
        logoScale: 1.08,
      },
      {
        name: 'Ayam Berkah',
        category: 'Indonesian Food Restaurant',
        logo: '/logo/AyBer-Signature-light.webp',
        w: 320,
        h: 180,
        hours: 'Setiap Hari | 10.00 - 22.00',
        logoScale: 1.15,
      },
      {
        name: 'Teh Kotjok',
        category: 'Beverages',
        logo: '/logo/teh kotjok.webp',
        w: 220,
        h: 220,
        hours: 'Setiap Hari | 10.00 - 22.00',
        logoScale: 1.32,
      },
    ],
  },
  {
    id: 'floor-2',
    floor: 'Floor 2',
    shortLabel: 'Floor 2',
    stores: [
      {
        name: 'Anytime Fitness',
        category: 'Gym & Fitness',
        logo: '/logo/Anytime-Fitness-light.webp',
        w: 320,
        h: 180,
        hours: 'Setiap Hari | 24 Jam',
        logoScale: 1.14,
      },
      {
        name: 'Outbreak',
        category: 'Entertainment',
        logo: '/logo/Outbreak 1.webp',
        w: 200,
        h: 200,
        hours: 'Setiap Hari | 12.00 - 03.00',
        squareTile: true,
      },
      {
        name: 'Tomlex',
        category: 'Bar & Lounge',
        logo: '/logo/tomlex.webp',
        w: 200,
        h: 200,
        hours: 'Senin - Sabtu | 11.00 - 03.00',
        squareTile: true,
      },
    ],
  },
  {
    id: 'floor-3',
    floor: 'Floor 3 · Rooftop',
    shortLabel: 'Rooftop',
    stores: [
      {
        name: 'Padeleon',
        category: 'Sports & Recreation',
        logo: '/logo/Padeleon.webp',
        w: 200,
        h: 200,
        comingSoon: false,
        hours: 'Setiap Hari | 06.00 - 23.00',
        squareTile: true,
      },
    ],
  },
];

const selectedFloor = ref('all');
const searchQuery = ref('');

const totalCount = storesByFloor.reduce((sum, f) => sum + f.stores.length, 0);

const floorTabs = [
  { id: 'all', label: 'All Floors', count: totalCount },
  ...storesByFloor.map((f) => ({
    id: f.id,
    label: f.shortLabel,
    count: f.stores.length,
  })),
];

const filteredGroups = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();

  return storesByFloor
    .filter((group) => selectedFloor.value === 'all' || group.id === selectedFloor.value)
    .map((group) => ({
      ...group,
      stores: q
        ? group.stores.filter(
            (s) =>
              s.name.toLowerCase().includes(q) ||
              s.category.toLowerCase().includes(q)
          )
        : group.stores,
    }))
    .filter((group) => group.stores.length > 0);
});

const selectFloor = (floorId, event) => {
  selectedFloor.value = floorId;
  event?.currentTarget?.scrollIntoView?.({
    behavior: 'smooth',
    inline: 'center',
    block: 'nearest',
  });
};

const resetFilters = () => {
  selectedFloor.value = 'all';
  searchQuery.value = '';
};

const parseHours = (hoursStr) => {
  if (!hoursStr) return { day: '', time: '' };
  if (hoursStr.includes('|')) {
    const [day, time] = hoursStr.split('|');
    return { day: day.trim(), time: time.trim() };
  }
  return { day: hoursStr.trim(), time: '' };
};
</script>

<template>
  <section id="stores" class="stores-section section">
    <div class="container">
      <div class="section-header text-center">
        <span class="section-eyebrow">Tenant Directory</span>
        <h2>Our Tenants</h2>
        <p>Temukan beragam tenant kuliner, kopi, kebugaran, dan hiburan di setiap lantai JTown Food &amp; Entertainment Center</p>
      </div>

      <!-- Filter Bar: Floor Tabs + Search -->
      <div class="directory-controls">
        <div class="floor-tabs" role="tablist" aria-label="Filter berdasarkan lantai">
          <button
            v-for="tab in floorTabs"
            :key="tab.id"
            type="button"
            role="tab"
            class="floor-tab"
            :class="{ active: selectedFloor === tab.id }"
            :aria-selected="selectedFloor === tab.id"
            @click="selectFloor(tab.id, $event)"
          >
            <span>{{ tab.label }}</span>
            <span class="floor-tab-count">{{ tab.count }}</span>
          </button>
        </div>

        <div class="search-box">
          <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            v-model="searchQuery"
            type="search"
            class="search-input"
            placeholder="Cari tenant atau kategori..."
            aria-label="Cari tenant atau kategori"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="search-clear"
            aria-label="Hapus pencarian"
            @click="searchQuery = ''"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Floors & Tenants List -->
      <div v-if="filteredGroups.length > 0" class="floors-container">
        <div
          v-for="floorData in filteredGroups"
          :key="floorData.id"
          class="floor-group"
        >
          <div class="floor-divider">
            <h3 class="floor-title">{{ floorData.floor }}</h3>
            <span class="floor-count">{{ floorData.stores.length }} Tenant</span>
          </div>

          <div class="stores-grid">
            <article
              v-for="(store, storeIndex) in floorData.stores"
              :key="storeIndex"
              class="store-card"
              :class="{ 'coming-soon': store.comingSoon }"
            >
              <div class="store-logo-stage">
                <img
                  :src="store.logo"
                  :alt="`${store.name} di JTown Food & Entertainment Center Jatinegara`"
                  :width="store.squareTile ? 84 : store.w"
                  :height="store.squareTile ? 84 : store.h"
                  class="store-logo"
                  :class="{ 'store-logo--tile': store.squareTile }"
                  :style="store.logoScale ? { '--logo-scale': store.logoScale } : undefined"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div class="store-info">
                <span class="store-category">{{ store.category }}</span>
                <h4 class="store-name">{{ store.name }}</h4>

                <div v-if="store.hours" class="store-hours">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  <span class="hours-text">
                    <span>{{ parseHours(store.hours).day }}</span>
                    <template v-if="parseHours(store.hours).time">
                      <span class="hours-sep">&middot;</span>
                      <strong>{{ parseHours(store.hours).time }}</strong>
                    </template>
                  </span>
                </div>
              </div>

              <span v-if="store.comingSoon" class="coming-soon-badge">
                Coming Soon
              </span>
            </article>
          </div>
        </div>
      </div>

      <!-- Empty Search State -->
      <div v-else class="stores-empty">
        <p>Tenant "{{ searchQuery }}" tidak ditemukan pada lantai yang dipilih.</p>
        <button type="button" class="btn btn-secondary" @click="resetFilters">
          Tampilkan Semua Tenant
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stores-section {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

/* Directory Filter Controls */
.directory-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  margin-bottom: 2.75rem;
  flex-wrap: wrap;
}

.floor-tabs {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem;
  background: var(--color-surface-muted);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x proximity;
  -webkit-overflow-scrolling: touch;
  max-width: 100%;
  scrollbar-width: none;
}

.floor-tabs::-webkit-scrollbar {
  display: none;
}

.floor-tab {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 38px;
  padding: 0.55rem 1.05rem;
  border: none;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
  scroll-snap-align: center;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.floor-tab:hover {
  color: var(--color-text);
}

.floor-tab.active {
  background: var(--color-dark);
  color: #ffffff;
  box-shadow: var(--shadow-xs);
}

.floor-tab-count {
  font-size: 0.72rem;
  font-weight: 700;
  padding: 0.1rem 0.45rem;
  border-radius: var(--radius-full);
  background: rgba(15, 23, 21, 0.08);
  color: var(--color-text-secondary);
}

.floor-tab.active .floor-tab-count {
  background: rgba(52, 211, 153, 0.22);
  color: #6ee7b7;
}

.search-box {
  position: relative;
  width: 280px;
  max-width: 100%;
}

.search-icon {
  position: absolute;
  left: 0.95rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-muted);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 0.68rem 2.25rem 0.68rem 2.55rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border-strong);
  background: var(--color-background);
  color: var(--color-text);
  font-size: 0.88rem;
  transition: border-color var(--transition-fast), background-color var(--transition-fast), box-shadow var(--transition-fast);
}

.search-input::placeholder {
  color: var(--color-text-muted);
}

.search-input:focus {
  outline: none;
  border-color: var(--color-primary);
  background: #ffffff;
  box-shadow: 0 0 0 3px var(--color-primary-soft);
}

.search-clear {
  position: absolute;
  right: 0.3rem;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--color-text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.search-clear:hover {
  background: rgba(15, 23, 21, 0.08);
  color: var(--color-text);
}

/* Floor Groups */
.floors-container {
  display: flex;
  flex-direction: column;
  gap: 3.25rem;
}

.floor-divider {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.9rem;
  margin-bottom: 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.floor-title {
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--color-text);
  letter-spacing: -0.02em;
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
}

.floor-title::before {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-primary);
}

.floor-count {
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--color-text-muted);
  background: var(--color-surface-muted);
  padding: 0.3rem 0.75rem;
  border-radius: var(--radius-full);
}

/* Tenant Grid & Card */
.stores-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}

.store-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  max-width: 100%;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition:
    transform var(--transition-base),
    box-shadow var(--transition-base),
    border-color var(--transition-base);
}

.store-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
  border-color: var(--color-primary-border);
}

.store-logo-stage {
  height: 120px;
  padding: 1rem 1.35rem;
  background: #ffffff;
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.store-logo {
  --logo-scale: 1;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  transform: scale(var(--logo-scale));
  transition: transform 0.38s var(--ease-out);
}

.store-logo--tile {
  height: 84px;
  width: 84px;
  border-radius: 14px;
  object-fit: cover;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-xs);
}

.store-card:hover .store-logo {
  transform: scale(calc(var(--logo-scale) * 1.05));
}

.store-info {
  padding: 1.1rem 1.15rem 1.2rem;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

.store-category {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--color-primary);
  letter-spacing: 0.03em;
  margin-bottom: 0.3rem;
}

.store-name {
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.32;
  overflow-wrap: break-word;
  margin-bottom: 0.85rem;
}

.store-hours {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.78rem;
  color: var(--color-text-secondary);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  padding: 0.4rem 0.65rem;
  border-radius: var(--radius-sm);
  width: fit-content;
  max-width: 100%;
}

.store-hours svg {
  color: var(--color-primary);
  flex-shrink: 0;
}

.hours-text {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem;
  line-height: 1.35;
}

.hours-text strong {
  font-weight: 600;
  color: var(--color-text);
}

.hours-sep {
  opacity: 0.5;
}

.coming-soon-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  padding: 0.28rem 0.65rem;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  color: #ffffff;
  font-family: var(--font-display);
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stores-empty {
  text-align: center;
  padding: 3.5rem 1.5rem;
  border-radius: var(--radius-lg);
  background: var(--color-background);
  border: 1px dashed var(--color-border-strong);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.stores-empty p {
  margin: 0;
  font-size: 0.95rem;
}

@media (max-width: 1120px) {
  .stores-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 820px) {
  .directory-controls {
    flex-direction: column;
    align-items: stretch;
    gap: 0.9rem;
    margin-bottom: 2rem;
    width: 100%;
    min-width: 0;
  }

  .floor-tabs {
    width: 100%;
    min-width: 0;
  }

  .floor-tab {
    min-height: 44px;
    padding: 0.6rem 1.05rem;
  }

  .search-box {
    width: 100%;
    min-width: 0;
  }

  .search-input {
    min-height: 46px;
    font-size: 1rem;
    padding: 0.72rem 2.75rem 0.72rem 2.65rem;
  }

  .stores-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.85rem;
  }

  .store-logo-stage {
    height: 96px;
    padding: 0.9rem 1rem;
  }

  .store-logo--tile {
    height: 68px;
    width: 68px;
    border-radius: 12px;
  }

  .store-info {
    padding: 0.9rem;
  }

  .store-name {
    font-size: 0.94rem;
    margin-bottom: 0.65rem;
  }

  .store-hours {
    font-size: 0.73rem;
    padding: 0.32rem 0.55rem;
  }
}

@media (max-width: 460px) {
  .stores-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .store-card {
    flex-direction: row;
    align-items: stretch;
    width: 100%;
  }

  .store-logo-stage {
    width: 104px;
    height: auto;
    min-height: 92px;
    flex-shrink: 0;
    border-bottom: none;
    border-right: 1px solid var(--color-border);
    padding: 0.65rem;
  }

  .store-logo--tile {
    height: 66px;
    width: 66px;
    border-radius: 10px;
  }
}
</style>
