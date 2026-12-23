<script setup>
import { ref, computed } from 'vue';
import ChristmasDecor from './ChristmasDecor.vue';
import { useChristmasSeason } from '../utils/season';

const { isChristmas } = useChristmasSeason();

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
    floor: 'Floor 3 — Rooftop',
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

const floorOrnamentMap = {
  ground: 'star-ornament-3d',
  'floor-1': 'stocking-3d',
  'floor-2': 'gingerbread-3d',
  'floor-3': 'snowflake-ornament-3d',
};

const getFloorOrnament = (floorId) => floorOrnamentMap[floorId] || 'star-ornament-3d';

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
  <section id="stores" class="stores-section section" :class="{ 'is-christmas': isChristmas }">
    <ChristmasDecor variant="string-lights" class="stores-string-lights" />
    <div v-if="isChristmas" class="stores-corner-baubles stores-corner-baubles--left" aria-hidden="true">
      <ChristmasDecor variant="bauble-cluster-left" />
    </div>
    <div v-if="isChristmas" class="stores-corner-baubles stores-corner-baubles--right" aria-hidden="true">
      <ChristmasDecor variant="bauble-cluster-right" />
    </div>
    <div class="container">
      <ChristmasDecor variant="section-divider" />
      <div class="stores-header-stage">
        <ChristmasDecor variant="wreath-3d" class="stores-side-prop" />
        <div class="section-header text-center">
          <span class="section-eyebrow">Direktori lantai</span>
          <h2>Tenants</h2>
          <p>Temukan tenant kuliner, kopi, kebugaran, dan hiburan di setiap lantai JTown Food &amp; Entertainment Center</p>
        </div>
        <ChristmasDecor variant="gift-right" class="stores-side-prop" />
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
          <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            v-model="searchQuery"
            type="search"
            class="search-input"
            placeholder="Cari tenant atau kategori"
            aria-label="Cari tenant atau kategori"
          />
          <button
            v-if="searchQuery"
            type="button"
            class="search-clear"
            aria-label="Hapus pencarian"
            @click="searchQuery = ''"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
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
            <div class="floor-title-wrap">
              <div v-if="isChristmas" class="floor-ornament" aria-hidden="true">
                <ChristmasDecor :variant="getFloorOrnament(floorData.id)" />
              </div>
              <h3 class="floor-title">{{ floorData.floor }}</h3>
            </div>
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
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                  <span class="hours-text">
                    <span>{{ parseHours(store.hours).day }}</span>
                    <template v-if="parseHours(store.hours).time">
                      <span class="hours-sep">,</span>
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

.stores-string-lights {
  opacity: 0.7;
}

.stores-corner-baubles {
  position: absolute;
  top: 2px;
  width: clamp(64px, 5.8vw, 90px);
  z-index: 2;
  pointer-events: none;
}

.stores-corner-baubles--left {
  left: max(8px, calc(50% - 704px));
}

.stores-corner-baubles--right {
  right: max(8px, calc(50% - 704px));
}

.stores-corner-baubles :deep(svg) {
  width: 100%;
  height: auto;
}

.floor-title-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.floor-ornament {
  width: 24px;
  flex-shrink: 0;
  line-height: 0;
}

.floor-ornament :deep(svg) {
  width: 100%;
  height: auto;
}

@media (max-width: 960px) {
  .stores-corner-baubles {
    width: 60px;
  }
}

@media (max-width: 640px) {
  .stores-corner-baubles {
    display: none;
  }
}

.stores-header-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
}

.stores-side-prop {
  width: 60px;
  height: 60px;
  flex-shrink: 0;
}

@media (max-width: 768px) {
  .stores-header-stage {
    gap: 8px;
  }

  .stores-side-prop {
    width: 42px;
    height: 42px;
  }
}

@media (max-width: 480px) {
  .stores-side-prop {
    display: none;
  }
}

/* Directory Filter Controls */
.directory-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 36px;
  flex-wrap: wrap;
}

.floor-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  background: var(--color-surface-muted);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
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
  gap: 8px;
  min-height: 36px;
  padding: 0 14px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-family);
  font-size: 0.875rem;
  font-weight: 500;
  white-space: nowrap;
  scroll-snap-align: center;
  cursor: pointer;
  transition:
    color var(--transition-fast),
    background-color var(--transition-fast);
}

.floor-tab:hover {
  color: var(--color-text);
}

.floor-tab.active {
  background: var(--color-dark);
  color: #ffffff;
}

.stores-section.is-christmas .floor-tab.active {
  background: var(--season-crimson);
  color: #ffffff;
}

.floor-tab-count {
  font-size: 0.75rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-muted);
}

.floor-tab.active .floor-tab-count {
  color: rgba(255, 255, 255, 0.7);
}

.stores-section.is-christmas .floor-tab.active .floor-tab-count {
  color: #f3deb0;
}

.search-box {
  position: relative;
  width: 280px;
  max-width: 100%;
}

.search-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-muted);
  pointer-events: none;
}

.search-input {
  width: 100%;
  min-height: 44px;
  padding: 0 36px 0 38px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border-strong);
  background: var(--color-background);
  color: var(--color-text);
  font-size: 0.875rem;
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
  right: 4px;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  border: none;
  border-radius: var(--radius-xs);
  background: transparent;
  color: var(--color-text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.search-clear:hover {
  background: rgba(20, 28, 25, 0.06);
  color: var(--color-text);
}

/* Floor Groups */
.floors-container {
  display: flex;
  flex-direction: column;
  gap: 44px;
}

.floor-divider {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 12px;
  margin-bottom: 20px;
  border-bottom: 1px solid var(--color-border);
}

.stores-section.is-christmas .floor-divider {
  border-bottom-color: var(--season-gold-border);
}

.floor-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--color-text);
  letter-spacing: -0.015em;
}

.floor-count {
  font-family: var(--font-family);
  font-size: 0.8125rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-muted);
}

/* Tenant Grid & Card */
.stores-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.store-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  max-width: 100%;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  overflow: hidden;
  transition:
    box-shadow var(--transition-fast),
    border-color var(--transition-fast);
}

.store-card:hover {
  box-shadow: var(--shadow-sm);
  border-color: var(--color-border-strong);
}

.stores-section.is-christmas .store-card {
  border-color: rgba(184, 141, 62, 0.2);
}

.stores-section.is-christmas .store-card:hover {
  border-color: var(--season-gold-border);
}

.store-logo-stage {
  height: 112px;
  padding: 16px 20px;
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
}

.store-logo--tile {
  height: 80px;
  width: 80px;
  border-radius: var(--radius-sm);
  object-fit: cover;
  border: 1px solid var(--color-border);
}

.store-info {
  padding: 16px;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
}

.store-category {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--color-text-muted);
  margin-bottom: 4px;
}

.store-name {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.35;
  overflow-wrap: break-word;
  margin-bottom: 12px;
}

.store-hours {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-secondary);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  padding: 6px 8px;
  border-radius: var(--radius-xs);
  width: fit-content;
  max-width: 100%;
}

.store-hours svg {
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.hours-text {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 2px;
  line-height: 1.35;
}

.hours-text strong {
  font-weight: 500;
  color: var(--color-text);
  margin-left: 2px;
}

.hours-sep {
  color: var(--color-text-muted);
}

.coming-soon-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 4px 8px;
  border-radius: var(--radius-xs);
  background: var(--color-primary);
  color: #ffffff;
  font-family: var(--font-family);
  font-size: 0.75rem;
  font-weight: 500;
}

.stores-empty {
  text-align: center;
  padding: 48px 24px;
  border-radius: var(--radius-lg);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.stores-empty p {
  margin: 0;
  font-size: 0.9375rem;
}

@media (max-width: 1120px) {
  .stores-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .directory-controls {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    margin-bottom: 28px;
    width: 100%;
    min-width: 0;
  }

  .floor-tabs {
    width: 100%;
    min-width: 0;
  }

  .floor-tab {
    min-height: 40px;
    padding: 0 14px;
  }

  .search-box {
    width: 100%;
    min-width: 0;
  }

  .search-input {
    min-height: 44px;
    font-size: 0.9375rem;
  }

  .floors-container {
    gap: 32px;
  }

  .floor-divider {
    margin-bottom: 16px;
  }

  .stores-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .store-logo-stage {
    height: 96px;
    padding: 12px 16px;
  }

  .store-logo--tile {
    height: 68px;
    width: 68px;
  }

  .store-info {
    padding: 12px;
  }

  .store-name {
    font-size: 0.875rem;
    margin-bottom: 8px;
  }

  .store-hours {
    font-size: 0.75rem;
    padding: 4px 8px;
  }
}

@media (max-width: 460px) {
  .stores-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }

  .store-card {
    flex-direction: row;
    align-items: stretch;
    width: 100%;
  }

  .store-logo-stage {
    width: 96px;
    height: auto;
    min-height: 88px;
    flex-shrink: 0;
    border-bottom: none;
    border-right: 1px solid var(--color-border);
    padding: 12px;
  }

  .store-logo--tile {
    height: 64px;
    width: 64px;
  }
}
</style>
