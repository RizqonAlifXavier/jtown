<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue';
import { promoService } from '../services/promoService';
import ChristmasDecor from './ChristmasDecor.vue';
import { useChristmasSeason } from '../utils/season';

const { isChristmas } = useChristmasSeason();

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
  <section id="promotions" ref="sectionRef" class="promotions section" :class="{ 'is-christmas': isChristmas }">
    <ChristmasDecor variant="string-lights" class="promo-string-lights" />
    <div v-if="isChristmas" class="promo-corner-baubles promo-corner-baubles--left" aria-hidden="true">
      <ChristmasDecor variant="bauble-cluster-left" />
    </div>
    <div v-if="isChristmas" class="promo-corner-baubles promo-corner-baubles--right" aria-hidden="true">
      <ChristmasDecor variant="bauble-cluster-right" />
    </div>
    <div class="container">
      <ChristmasDecor variant="section-divider" />
      <div class="promo-header-stage">
        <ChristmasDecor variant="gift-left" class="promo-side-prop promo-side-prop--left" />
        <div class="section-header text-center">
          <span class="section-eyebrow">Penawaran tenant</span>
          <h2>Promotions</h2>
          <p>Penawaran spesial dan promo pilihan dari tenant di JTown Food &amp; Entertainment Center</p>
        </div>
        <ChristmasDecor variant="candy-cane-3d" class="promo-side-prop promo-side-prop--right" />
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
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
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
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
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
        <div v-if="isChristmas" class="promo-footer-ornament" aria-hidden="true">
          <ChristmasDecor variant="stocking-3d" />
        </div>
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
        <div v-if="isChristmas" class="promo-footer-ornament" aria-hidden="true">
          <ChristmasDecor variant="gingerbread-3d" />
        </div>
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
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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

.promo-string-lights {
  opacity: 0.72;
}

.promo-corner-baubles {
  position: absolute;
  top: 2px;
  width: clamp(64px, 5.8vw, 90px);
  z-index: 2;
  pointer-events: none;
}

.promo-corner-baubles--left {
  left: max(8px, calc(50% - 704px));
}

.promo-corner-baubles--right {
  right: max(8px, calc(50% - 704px));
}

.promo-corner-baubles :deep(svg) {
  width: 100%;
  height: auto;
}

.promo-footer-ornament {
  width: 34px;
  flex-shrink: 0;
  line-height: 0;
}

.promo-footer-ornament :deep(svg) {
  width: 100%;
  height: auto;
}

@media (max-width: 960px) {
  .promo-corner-baubles {
    width: 60px;
  }
}

@media (max-width: 640px) {
  .promo-corner-baubles {
    display: none;
  }

  .promo-footer-ornament {
    width: 28px;
  }
}

.promo-header-stage {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
}

.promo-side-prop {
  width: 58px;
  height: auto;
  flex-shrink: 0;
}

.promo-side-prop--right {
  width: 48px;
}

@media (max-width: 768px) {
  .promo-side-prop {
    width: 40px;
  }

  .promo-side-prop--right {
    width: 34px;
  }

  .promo-header-stage {
    gap: 8px;
  }
}

@media (max-width: 480px) {
  .promo-side-prop {
    display: none;
  }
}

.marquee-viewport {
  width: 100%;
  max-width: 1360px;
  min-height: 400px;
  margin: 0 auto;
  overflow: hidden;
  padding: 16px 0 24px;
  mask-image: linear-gradient(to right, transparent, black 6%, black 94%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 6%, black 94%, transparent);
}

.marquee-track {
  display: flex;
  width: max-content;
  will-change: transform;
  animation: promo-marquee 24s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track {
    animation: none;
  }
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
  gap: 20px;
  padding-right: 20px;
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
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-surface);
  box-shadow: var(--shadow-xs);
  cursor: pointer;
  flex: 0 0 auto;
  transition:
    box-shadow var(--transition-fast),
    border-color var(--transition-fast),
    transform var(--transition-fast);
}

.promo-card:hover {
  box-shadow: var(--shadow-md);
  border-color: var(--color-border-strong);
}

.promotions.is-christmas .promo-card {
  border-color: rgba(184, 141, 62, 0.24);
}

.promotions.is-christmas .promo-card:hover {
  border-color: rgba(155, 34, 38, 0.36);
}

.promo-card:active {
  transform: scale(0.985);
}

.promo-image {
  height: 360px;
  width: auto;
  min-width: 192px;
  max-width: 360px;
  object-fit: cover;
  display: block;
}

.promo-zoom-pill {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: var(--radius-xs);
  background: rgba(17, 25, 23, 0.86);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #ffffff;
  font-family: var(--font-family);
  font-size: 0.75rem;
  font-weight: 500;
  opacity: 0;
  transition: opacity var(--transition-fast);
}

.promo-card:hover .promo-zoom-pill,
.promo-card:focus-visible .promo-zoom-pill {
  opacity: 1;
}

.promo-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 8px;
  flex-wrap: wrap;
}

.promo-hint {
  text-align: center;
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin: 0;
}

.marquee-toggle {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 12px;
  min-height: 32px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-family: var(--font-family);
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: border-color var(--transition-fast), color var(--transition-fast), background-color var(--transition-fast);
}

.marquee-toggle:hover {
  border-color: rgba(20, 28, 25, 0.28);
  background: var(--color-surface-muted);
  color: var(--color-text);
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
  background: rgba(12, 19, 17, 0.84);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(20px + env(safe-area-inset-top)) 20px calc(20px + env(safe-area-inset-bottom));
  overscroll-behavior: contain;
  animation: fadeIn 180ms var(--ease-out);
}

.lightbox-dialog {
  position: relative;
  max-width: min(520px, 100%);
  max-height: 90vh;
  max-height: 90dvh;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.lightbox-close {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(17, 25, 23, 0.88);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 2;
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.lightbox-close:hover {
  background: rgba(17, 25, 23, 0.98);
  border-color: rgba(255, 255, 255, 0.4);
}

.lightbox-image {
  max-height: 78vh;
  max-height: 78dvh;
  max-width: 100%;
  width: auto;
  border-radius: var(--radius-md);
  box-shadow: 0 20px 56px rgba(0, 0, 0, 0.45);
}

.lightbox-caption {
  color: rgba(255, 255, 255, 0.9);
  font-family: var(--font-family);
  font-size: 0.875rem;
  font-weight: 500;
  text-align: center;
  margin: 0;
}

/* Mobile continuous smooth auto-scroll */
@media (max-width: 768px) {
  .marquee-viewport {
    min-height: 320px;
    padding: 12px 0 20px;
    mask-image: none;
    -webkit-mask-image: none;
  }

  .lightbox-overlay {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: rgba(12, 19, 17, 0.9);
  }

  .marquee-track {
    animation-duration: 18s;
  }

  .marquee-group {
    gap: 16px;
    padding-right: 16px;
  }

  .promo-card {
    border-radius: var(--radius-md);
  }

  .promo-image {
    height: 288px;
    min-width: 152px;
    max-width: 280px;
  }
}

@media (max-width: 480px) {
  .marquee-viewport {
    min-height: 292px;
  }

  .promo-image {
    height: 260px;
    min-width: 140px;
    max-width: 252px;
  }
}
</style>
