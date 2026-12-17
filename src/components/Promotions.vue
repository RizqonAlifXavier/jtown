<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue';
import { promoService } from '../services/promoService';

const rawPromos = ref([]);
const selectedPromo = ref(null);
const isPaused = ref(false);
const isInView = ref(true);
const sectionRef = ref(null);
const closeBtnRef = ref(null);
let visibilityObserver = null;

const fallbackPromos = [
  { id: 'f1', title: 'Kiddie Crabs Happy Play Promo', image: '/promo/promo1.webp' },
  { id: 'f2', title: 'Pasar Literasi JTown Jatinegara', image: '/promo/promo2.webp' },
];

const sourcePromos = computed(() =>
  rawPromos.value.length > 0 ? rawPromos.value : fallbackPromos
);

// Build one seamless half-track with at least 6 cards so wide screens never show gaps
const trackSet = computed(() => {
  const source = sourcePromos.value;
  const repeatCount = Math.max(1, Math.ceil(6 / source.length));
  const result = [];
  for (let i = 0; i < repeatCount; i++) {
    source.forEach((item, idx) => {
      result.push({
        ...item,
        _uid: `${i}-${idx}-${item.id ?? idx}`,
      });
    });
  }
  return result;
});

const openLightbox = async (promo) => {
  selectedPromo.value = promo;
  document.body.style.overflow = 'hidden';
  await nextTick();
  closeBtnRef.value?.focus();
};

const closeLightbox = () => {
  selectedPromo.value = null;
  document.body.style.overflow = '';
};

const handleKeydown = (e) => {
  if (e.key === 'Escape' && selectedPromo.value) {
    closeLightbox();
  }
};

onMounted(async () => {
  window.addEventListener('keydown', handleKeydown);
  if (typeof IntersectionObserver !== 'undefined' && sectionRef.value) {
    visibilityObserver = new IntersectionObserver(
      (entries) => {
        isInView.value = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '120px 0px' }
    );
    visibilityObserver.observe(sectionRef.value);
  }
  try {
    const data = await promoService.getAll();
    if (data && data.length > 0) {
      rawPromos.value = data;
    }
  } catch (error) {
    console.error('Failed to load promotions:', error);
  }
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
  visibilityObserver?.disconnect();
  document.body.style.overflow = '';
});
</script>

<template>
  <section id="promotions" ref="sectionRef" class="promotions section">
    <div class="container">
      <div class="section-header text-center">
        <span class="section-eyebrow">Current Deals</span>
        <h2>Hot Promotions</h2>
        <p>Penawaran spesial dan promo menarik dari tenant pilihan di JTown Food &amp; Entertainment Center</p>
      </div>
    </div>

    <div class="marquee-viewport">
      <div
        class="marquee-track"
        :class="{ 'is-paused': isPaused || !isInView || Boolean(selectedPromo) }"
      >
        <!-- First half -->
        <div class="marquee-group">
          <button
            v-for="promo in trackSet"
            :key="`a-${promo._uid}`"
            type="button"
            class="promo-card"
            :aria-label="`Lihat detail ${promo.title || 'Promo'}`"
            @click="openLightbox(promo)"
          >
            <img
              :src="promo.image"
              :alt="promo.title || 'JTown Promotion'"
              width="250"
              height="333"
              class="promo-image"
              loading="lazy"
              decoding="async"
              referrerpolicy="no-referrer"
            />
            <span class="promo-zoom-pill" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                <line x1="11" y1="8" x2="11" y2="14"/>
                <line x1="8" y1="11" x2="14" y2="11"/>
              </svg>
              Preview
            </span>
          </button>
        </div>

        <!-- Duplicate half for seamless infinite scroll -->
        <div class="marquee-group" aria-hidden="true">
          <button
            v-for="promo in trackSet"
            :key="`b-${promo._uid}`"
            type="button"
            class="promo-card"
            tabindex="-1"
            @click="openLightbox(promo)"
          >
            <img
              :src="promo.image"
              :alt="promo.title || 'JTown Promotion'"
              width="250"
              height="333"
              class="promo-image"
              loading="lazy"
              decoding="async"
              referrerpolicy="no-referrer"
            />
            <span class="promo-zoom-pill">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                <line x1="11" y1="8" x2="11" y2="14"/>
                <line x1="8" y1="11" x2="14" y2="11"/>
              </svg>
              Preview
            </span>
          </button>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="promo-controls">
        <p class="promo-hint">
          Klik poster untuk memperbesar
        </p>
        <button
          type="button"
          class="marquee-toggle"
          :aria-pressed="isPaused"
          :aria-label="isPaused ? 'Lanjutkan animasi promo' : 'Jeda animasi promo'"
          @click="isPaused = !isPaused"
        >
          <svg v-if="isPaused" xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="6 4 20 12 6 20 6 4"/>
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6" y="4" width="4" height="16"/>
            <rect x="14" y="4" width="4" height="16"/>
          </svg>
          <span>{{ isPaused ? 'Play' : 'Pause' }}</span>
        </button>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <div
        v-if="selectedPromo"
        class="lightbox-overlay"
        role="dialog"
        aria-modal="true"
        :aria-label="selectedPromo.title || 'Preview Promo'"
        @click.self="closeLightbox"
      >
        <div class="lightbox-dialog">
          <button
            ref="closeBtnRef"
            type="button"
            class="lightbox-close"
            aria-label="Tutup preview"
            @click="closeLightbox"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          <img
            :src="selectedPromo.image"
            :alt="selectedPromo.title || 'Promo JTown Food & Entertainment Center'"
            class="lightbox-image"
            referrerpolicy="no-referrer"
          />
          <p v-if="selectedPromo.title" class="lightbox-caption">{{ selectedPromo.title }}</p>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<style scoped>
.promotions {
  background: var(--color-background);
  overflow: hidden;
  border-bottom: 1px solid var(--color-border);
}

.marquee-viewport {
  width: 100%;
  max-width: 1360px;
  min-height: 402px;
  margin: 0 auto;
  overflow: hidden;
  padding: 1rem 0 1.5rem;
  mask-image: linear-gradient(to right, transparent, black 6%, black 94%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 6%, black 94%, transparent);
}

.marquee-track {
  display: flex;
  width: max-content;
  will-change: transform;
  animation: promo-marquee 24s linear infinite;
}

@media (hover: hover) {
  .marquee-track:hover {
    animation-play-state: paused;
  }
}

.marquee-track.is-paused {
  animation-play-state: paused;
}

.marquee-group {
  display: flex;
  align-items: stretch;
  gap: 1.5rem;
  padding-right: 1.5rem;
  flex-shrink: 0;
}

.promo-card {
  position: relative;
  display: block;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  height: auto;
  width: auto;
  padding: 0;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-surface);
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  flex: 0 0 auto;
  transition:
    transform var(--transition-base),
    box-shadow var(--transition-base),
    border-color var(--transition-base);
}

.promo-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-primary-border);
}

.promo-card:active {
  transform: scale(0.985);
}

.promo-image {
  height: 360px;
  width: auto;
  min-width: 190px;
  max-width: 360px;
  object-fit: cover;
  display: block;
  transition: transform var(--transition-slow);
}

.promo-card:hover .promo-image {
  transform: scale(1.03);
}

.promo-zoom-pill {
  position: absolute;
  right: 0.75rem;
  bottom: 0.75rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.38rem 0.75rem;
  border-radius: var(--radius-full);
  background: rgba(14, 23, 21, 0.8);
  color: #ffffff;
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 600;
  opacity: 0;
  transform: translateY(4px);
  transition: opacity var(--transition-fast), transform var(--transition-fast);
}

.promo-card:hover .promo-zoom-pill,
.promo-card:focus-visible .promo-zoom-pill {
  opacity: 1;
  transform: translateY(0);
}

.promo-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  margin-top: 0.5rem;
  flex-wrap: wrap;
}

.promo-hint {
  text-align: center;
  font-size: 0.82rem;
  color: var(--color-text-muted);
  margin: 0;
}

.marquee-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.85rem;
  min-height: 36px;
  border-radius: var(--radius-full);
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-family: var(--font-display);
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: border-color var(--transition-fast), color var(--transition-fast);
}

.marquee-toggle:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

@keyframes promo-marquee {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

/* Lightbox Modal */
.lightbox-overlay {
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(10, 18, 16, 0.86);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(1.25rem + env(safe-area-inset-top)) 1.25rem calc(1.25rem + env(safe-area-inset-bottom));
  overscroll-behavior: contain;
  animation: fadeIn 0.2s ease;
}

.lightbox-dialog {
  position: relative;
  max-width: min(520px, 100%);
  max-height: 90vh;
  max-height: 90dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
}

.lightbox-close {
  position: absolute;
  top: 0.65rem;
  right: 0.65rem;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(14, 23, 21, 0.88);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: var(--shadow-md);
  z-index: 2;
  transition: background-color var(--transition-fast), transform var(--transition-fast);
}

.lightbox-close:hover {
  background: var(--color-primary);
  transform: scale(1.05);
}

.lightbox-image {
  max-height: 78vh;
  max-height: 78dvh;
  max-width: 100%;
  width: auto;
  border-radius: var(--radius-lg);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
}

.lightbox-caption {
  color: rgba(255, 255, 255, 0.92);
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 600;
  text-align: center;
  margin: 0;
}

/* Mobile continuous smooth auto-scroll */
@media (max-width: 768px) {
  .marquee-viewport {
    min-height: 324px;
    padding: 0.75rem 0 1.25rem;
    mask-image: none;
    -webkit-mask-image: none;
  }

  .lightbox-overlay {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: rgba(10, 18, 16, 0.9);
  }

  .marquee-track {
    animation-duration: 18s;
  }

  .marquee-group {
    gap: 1rem;
    padding-right: 1rem;
  }

  .promo-card {
    border-radius: var(--radius-md);
  }

  .promo-image {
    height: 290px;
    min-width: 150px;
    max-width: 280px;
  }
}

@media (max-width: 480px) {
  .marquee-viewport {
    min-height: 294px;
  }

  .promo-image {
    height: 260px;
    min-width: 138px;
    max-width: 250px;
  }
}
</style>
