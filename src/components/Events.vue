<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue';
import { useRouter } from 'vue-router';
import { eventService } from '../services/eventService';
import ChristmasDecor from './ChristmasDecor.vue';
import ChristmasCountdown from './ChristmasCountdown.vue';
import { useChristmasSeason } from '../utils/season';

const { isChristmas } = useChristmasSeason();

const router = useRouter();
const initialEventList = eventService.getInitialEvents();
const events = ref(initialEventList);
const isLoading = ref(false);
const hasInitialUpcoming = initialEventList.some(
  (event) => !eventService.isEventEnded(event.endDate)
);
const hasInitialRecentPast = initialEventList.some((event) =>
  eventService.isRecentPastEvent(event.endDate, 3)
);
const activeTab = ref(!hasInitialUpcoming && hasInitialRecentPast ? 'past' : 'upcoming');

// Mobile GPU slider state
const viewportRef = ref(null);
const viewportWidth = ref(0);
const isMobile = ref(false);
const activeSlide = ref(0);
const dragOffset = ref(0);
const isDragging = ref(false);

let mediaQuery = null;
let resizeObserver = null;
let startX = 0;
let startY = 0;
let startTime = 0;
let gestureAxis = null; // 'x' | 'y' | null
let suppressNextClick = false;

const syncViewportWidth = () => {
  if (viewportRef.value) {
    viewportWidth.value = Math.round(viewportRef.value.getBoundingClientRect().width);
  }
};

const updateMediaMatch = (e) => {
  isMobile.value = e.matches;
  if (!e.matches) {
    dragOffset.value = 0;
    isDragging.value = false;
  } else {
    syncViewportWidth();
  }
};

onMounted(async () => {
  mediaQuery = window.matchMedia('(max-width: 768px)');
  isMobile.value = mediaQuery.matches;
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', updateMediaMatch);
  } else if (mediaQuery.addListener) {
    mediaQuery.addListener(updateMediaMatch);
  }

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(syncViewportWidth);
  }

  try {
    const remoteEvents = await eventService.getAll();
    if (Array.isArray(remoteEvents) && remoteEvents.length > 0) {
      events.value = remoteEvents;
      const hasUpcoming = events.value.some(
        (event) => !eventService.isEventEnded(event.endDate)
      );
      const hasRecentPast = events.value.some((event) =>
        eventService.isRecentPastEvent(event.endDate, 3)
      );
      if (!hasUpcoming && hasRecentPast) {
        activeTab.value = 'past';
      }
    }
  } finally {
    isLoading.value = false;
  }
});

watch(viewportRef, (el, prevEl) => {
  if (prevEl && resizeObserver) resizeObserver.unobserve(prevEl);
  if (el) {
    syncViewportWidth();
    if (resizeObserver) resizeObserver.observe(el);
  }
});

onUnmounted(() => {
  if (mediaQuery?.removeEventListener) {
    mediaQuery.removeEventListener('change', updateMediaMatch);
  } else if (mediaQuery?.removeListener) {
    mediaQuery.removeListener(updateMediaMatch);
  }
  resizeObserver?.disconnect();
});

const upcomingEvents = computed(() =>
  events.value
    .filter((event) => !eventService.isEventEnded(event.endDate))
    .sort((a, b) => {
      const dateA = eventService.parseEndDate(a.endDate)?.getTime() || 0;
      const dateB = eventService.parseEndDate(b.endDate)?.getTime() || 0;
      return dateA - dateB;
    })
);

const pastEvents = computed(() =>
  events.value
    .filter((event) => eventService.isRecentPastEvent(event.endDate, 3))
    .sort((a, b) => {
      const dateA = eventService.parseEndDate(a.endDate)?.getTime() || 0;
      const dateB = eventService.parseEndDate(b.endDate)?.getTime() || 0;
      return dateB - dateA;
    })
);

const displayedEvents = computed(() =>
  activeTab.value === 'upcoming' ? upcomingEvents.value : pastEvents.value
);

const canScrollPrev = computed(() => activeSlide.value > 0);
const canScrollNext = computed(
  () => activeSlide.value < displayedEvents.value.length - 1
);
const slideProgress = computed(() => {
  const total = displayedEvents.value.length;
  if (total <= 1) return 1;
  return (activeSlide.value + 1) / total;
});

const trackStyle = computed(() => {
  if (!isMobile.value) return {};
  if (viewportWidth.value > 0) {
    const px = Math.round(-activeSlide.value * viewportWidth.value + dragOffset.value);
    return {
      transform: `translate3d(${px}px, 0, 0)`,
    };
  }
  return {
    transform: `translate3d(calc(${-activeSlide.value * 100}% + ${Math.round(dragOffset.value)}px), 0, 0)`,
  };
});

const goToSlide = (targetIndex) => {
  const maxIndex = Math.max(0, displayedEvents.value.length - 1);
  activeSlide.value = Math.max(0, Math.min(maxIndex, targetIndex));
  dragOffset.value = 0;
  isDragging.value = false;
};

const slideBy = (delta) => {
  goToSlide(activeSlide.value + delta);
};

// Smooth 1:1 touch drag with vertical-scroll protection
const onTouchStart = (e) => {
  if (!isMobile.value || displayedEvents.value.length <= 1) return;
  const touch = e.touches[0];
  startX = touch.clientX;
  startY = touch.clientY;
  startTime = performance.now();
  gestureAxis = null;
  suppressNextClick = false;
};

const onTouchMove = (e) => {
  if (!isMobile.value || displayedEvents.value.length <= 1) return;
  const touch = e.touches[0];
  const dx = touch.clientX - startX;
  const dy = touch.clientY - startY;

  if (!gestureAxis) {
    if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
    gestureAxis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
  }

  if (gestureAxis !== 'x') return;

  isDragging.value = true;
  suppressNextClick = true;

  // Soft rubber-band damping at first/last slide edges
  const atStartEdge = activeSlide.value === 0 && dx > 0;
  const atEndEdge =
    activeSlide.value === displayedEvents.value.length - 1 && dx < 0;
  dragOffset.value = atStartEdge || atEndEdge ? dx * 0.28 : dx;
};

const onTouchEnd = () => {
  if (!isDragging.value) {
    gestureAxis = null;
    return;
  }

  const elapsed = Math.max(1, performance.now() - startTime);
  const velocity = Math.abs(dragOffset.value) / elapsed;
  const shouldAdvance =
    Math.abs(dragOffset.value) > 48 ||
    (velocity > 0.35 && Math.abs(dragOffset.value) > 18);

  if (shouldAdvance) {
    if (dragOffset.value < 0 && canScrollNext.value) {
      activeSlide.value += 1;
    } else if (dragOffset.value > 0 && canScrollPrev.value) {
      activeSlide.value -= 1;
    }
  }

  dragOffset.value = 0;
  isDragging.value = false;
  gestureAxis = null;

  setTimeout(() => {
    suppressNextClick = false;
  }, 50);
};

watch(activeTab, () => {
  activeSlide.value = 0;
  dragOffset.value = 0;
  isDragging.value = false;
});

const viewEventDetail = (eventId) => {
  if (suppressNextClick) return;
  router.push(`/event/${eventId}`);
};
</script>

<template>
  <section id="events" class="events-section section" :class="{ 'is-christmas': isChristmas }">
    <div v-if="isChristmas" class="events-corner-baubles events-corner-baubles--left" aria-hidden="true">
      <ChristmasDecor variant="bauble-cluster-left" />
    </div>
    <div v-if="isChristmas" class="events-corner-baubles events-corner-baubles--right" aria-hidden="true">
      <ChristmasDecor variant="bauble-cluster-right" />
    </div>
    <svg
      v-if="isChristmas"
      class="christmas-corner-motif"
      xmlns="http://www.w3.org/2000/svg"
      width="180"
      height="180"
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M180 12 C142 22, 114 48, 92 86" />
        <path d="M156 22 L144 42 M156 22 L170 34" />
        <path d="M132 38 L120 60 M132 38 L148 52" />
        <path d="M110 60 L102 78 M110 60 L126 70" />
        <line x1="142" y1="88" x2="142" y2="112" />
        <line x1="131.6" y1="94" x2="152.4" y2="106" />
        <line x1="152.4" y1="94" x2="131.6" y2="106" />
        <line x1="74" y1="40" x2="74" y2="54" />
        <line x1="67.9" y1="43.5" x2="80.1" y2="50.5" />
        <line x1="80.1" y1="43.5" x2="67.9" y2="50.5" />
      </g>
    </svg>
    <div class="container">
      <div class="events-header">
        <div class="section-header">
          <span class="section-eyebrow">Agenda &amp; komunitas</span>
          <h2>Events &amp; Community</h2>
          <p>Rangkaian acara komunitas, pertunjukan hiburan, dan kompetisi di JTown Food &amp; Entertainment Center</p>
        </div>

        <div v-if="events.length > 0" class="events-tabs-wrap">
          <div v-if="isChristmas" class="events-tab-ornament" aria-hidden="true">
            <ChristmasDecor variant="gingerbread-3d" />
          </div>
          <div class="events-tabs" role="tablist" aria-label="Filter event">
            <button
              type="button"
              role="tab"
              class="tab-btn"
              :class="{ active: activeTab === 'upcoming' }"
              :aria-selected="activeTab === 'upcoming'"
              @click="activeTab = 'upcoming'"
            >
              Upcoming
              <span class="tab-count">{{ upcomingEvents.length }}</span>
            </button>
            <button
              type="button"
              role="tab"
              class="tab-btn"
              :class="{ active: activeTab === 'past' }"
              :aria-selected="activeTab === 'past'"
              @click="activeTab = 'past'"
            >
              Highlights
              <span class="tab-count">{{ pastEvents.length }}</span>
            </button>
          </div>
          <div v-if="isChristmas" class="events-tab-ornament" aria-hidden="true">
            <ChristmasDecor variant="stocking-3d" />
          </div>
        </div>
      </div>

      <!-- Holiday Program Spotlight Card with Dangling Fairy Lights + Pine Corners + 3D Tree + Waving Santa + Live Countdown (only 1–31 Des WIB) -->
      <div v-if="isChristmas" class="xmas-program-banner">
        <ChristmasDecor variant="string-lights" class="xmas-banner-lights" />
        <div class="xmas-banner-pine xmas-banner-pine--left" aria-hidden="true">
          <ChristmasDecor variant="pine-corner-left" />
        </div>
        <div class="xmas-banner-pine xmas-banner-pine--right" aria-hidden="true">
          <ChristmasDecor variant="pine-corner-right" />
        </div>
        <div class="xmas-banner-snow-dots" aria-hidden="true"></div>
        <div class="xmas-banner-visual">
          <ChristmasDecor variant="tree-3d" class="xmas-banner-tree" />
          <ChristmasDecor variant="santa-wave-3d" class="xmas-banner-santa" />
        </div>
        <div class="xmas-banner-copy">
          <span class="xmas-banner-eyebrow">Desember 2026</span>
          <strong class="xmas-banner-title">Christmas Cheers — Celebrate the Joy, Feel the Festive</strong>
          <span class="xmas-banner-sub">Rangkaian acara Natal &amp; liburan akhir tahun, 1–25 Desember 2026 di Main Venue Lt. 1 &amp; Main Lobby GF</span>
        </div>
        <div class="xmas-banner-countdown">
          <ChristmasCountdown />
        </div>
        <!-- Soft white snow strip along bottom edge of card -->
        <svg
          class="xmas-banner-snow-edge"
          viewBox="0 0 1200 22"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M0 14 C120 4 240 18 380 10 C520 2 660 18 820 10 C960 3 1080 16 1200 9 V22 H0 Z"
            fill="#ffffff"
            fill-opacity="0.92"
          />
        </svg>
      </div>

      <!-- Loading Skeleton -->
      <div v-if="isLoading" class="events-viewport">
        <div class="events-grid">
          <div v-for="n in 3" :key="n" class="event-slide">
            <div class="event-skeleton">
              <div class="skeleton-media"></div>
              <div class="skeleton-body">
                <div class="skeleton-line short"></div>
                <div class="skeleton-line"></div>
                <div class="skeleton-line medium"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Events Grid (Desktop) / Smooth GPU Slider (Mobile) -->
      <div v-else-if="displayedEvents.length > 0" class="events-showcase">
        <div
          ref="viewportRef"
          class="events-viewport"
          @touchstart.passive="onTouchStart"
          @touchmove.passive="onTouchMove"
          @touchend="onTouchEnd"
          @touchcancel="onTouchEnd"
        >
          <div
            class="events-grid"
            :class="{ 'is-dragging': isDragging }"
            :style="trackStyle"
          >
            <div
              v-for="event in displayedEvents"
              :key="event.id"
              class="event-slide"
            >
              <article
                class="event-card"
                @click="viewEventDetail(event.id)"
              >
                <div class="event-media">
                  <img
                    v-if="event.image"
                    :src="event.image"
                    :alt="event.title"
                    width="720"
                    height="450"
                    class="event-cover"
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                    referrerpolicy="no-referrer"
                  />
                  <div
                    v-else
                    class="event-cover-fallback"
                    :style="{ background: event.gradient || 'linear-gradient(135deg, #0e1715, #059669)' }"
                  ></div>
                  <div class="event-media-scrim"></div>
                  <span v-if="event.badge" class="event-badge">
                    {{ event.badge }}
                  </span>
                </div>

                <div class="event-body">
                  <div class="event-meta-row">
                    <span class="meta-chip">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                        <line x1="16" y1="2" x2="16" y2="6"/>
                        <line x1="8" y1="2" x2="8" y2="6"/>
                        <line x1="3" y1="10" x2="21" y2="10"/>
                      </svg>
                      <span>{{ event.date }}</span>
                    </span>
                    <span v-if="event.location" class="meta-chip">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                      <span>{{ event.location }}</span>
                    </span>
                  </div>

                  <h3 class="event-title">{{ event.title }}</h3>
                  <p class="event-subtitle">{{ event.subtitle }}</p>

                  <div class="event-footer">
                    <button
                      type="button"
                      class="event-link"
                      @click.stop="viewEventDetail(event.id)"
                    >
                      <span>Lihat detail</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <line x1="5" y1="12" x2="19" y2="12"/>
                        <polyline points="12 5 19 12 12 19"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>

        <!-- Mobile Left/Right Navigation Controls (clean counter + progress rail, zero dots) -->
        <div v-if="displayedEvents.length > 1" class="mobile-slider-controls">
          <div class="slider-progress" aria-live="polite">
            <span class="slider-counter">
              {{ activeSlide + 1 }} <span class="slider-counter-sep">/</span> {{ displayedEvents.length }}
            </span>
            <div class="slider-rail" aria-hidden="true">
              <div
                class="slider-rail-fill"
                :style="{ transform: `scaleX(${slideProgress})` }"
              ></div>
            </div>
          </div>

          <div class="slider-nav-group">
            <button
              type="button"
              class="slider-nav-btn"
              :disabled="!canScrollPrev"
              aria-label="Event sebelumnya"
              @click="slideBy(-1)"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </button>
            <button
              type="button"
              class="slider-nav-btn"
              :disabled="!canScrollNext"
              aria-label="Event berikutnya"
              @click="slideBy(1)"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="empty-state">
        <div class="empty-icon" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
        </div>
        <h3>
          {{
            activeTab === 'upcoming'
              ? 'Belum ada event mendatang saat ini'
              : 'Belum ada highlight event dalam 3 bulan terakhir'
          }}
        </h3>
        <p>
          {{
            activeTab === 'upcoming'
              ? 'Ikuti Instagram @jtown.mall untuk info acara terbaru di JTown Food & Entertainment Center.'
              : 'Highlight hanya menampilkan acara yang berlangsung dalam 3 bulan terakhir.'
          }}
        </p>
        <button
          v-if="activeTab === 'upcoming' && pastEvents.length > 0"
          type="button"
          class="btn btn-secondary"
          @click="activeTab = 'past'"
        >
          Lihat Event Highlights
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.events-section {
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;
}

.christmas-corner-motif {
  position: absolute;
  top: 0;
  right: 0;
  color: var(--season-gold, #c69f58);
  opacity: 0.24;
  pointer-events: none;
  z-index: 0;
}

.events-section .container {
  position: relative;
  z-index: 1;
}

.events-corner-baubles {
  position: absolute;
  top: 0;
  width: clamp(64px, 5.2vw, 88px);
  z-index: 1;
  pointer-events: none;
}

.events-corner-baubles--left {
  left: max(6px, calc(50% - 708px));
}

.events-corner-baubles--right {
  right: max(6px, calc(50% - 708px));
}

.events-corner-baubles :deep(svg) {
  width: 100%;
  height: auto;
}

.events-tabs-wrap {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.events-tab-ornament {
  width: 34px;
  flex-shrink: 0;
  line-height: 0;
}

.events-tab-ornament :deep(svg) {
  width: 100%;
  height: auto;
}

.xmas-banner-pine {
  position: absolute;
  top: 0;
  width: 84px;
  opacity: 0.85;
  pointer-events: none;
  z-index: 1;
}

.xmas-banner-pine--left {
  left: 0;
}

.xmas-banner-pine--right {
  right: 0;
}

.xmas-banner-pine :deep(svg) {
  width: 100%;
  height: auto;
}

@media (max-width: 1280px) {
  .events-corner-baubles {
    display: none;
  }
}

@media (max-width: 900px) {
  .xmas-banner-pine {
    width: 60px;
    opacity: 0.65;
  }
}

@media (max-width: 560px) {
  .events-tab-ornament {
    width: 26px;
  }
}

/* Holiday Program Spotlight Card inside Events (1–31 Des WIB) */
.xmas-program-banner {
  position: relative;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 24px;
  padding: 50px 28px 28px;
  margin-bottom: 28px;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, #111917 0%, #182320 52%, #111917 100%);
  border: 1px solid rgba(231, 203, 143, 0.34);
  box-shadow: 0 12px 28px rgba(17, 25, 23, 0.16);
  color: #ffffff;
  overflow: hidden;
}

.xmas-banner-lights {
  top: -2px;
}

.xmas-banner-snow-dots {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    radial-gradient(2px 2px at 14% 24%, rgba(255, 255, 255, 0.45) 50%, transparent 100%),
    radial-gradient(2px 2px at 36% 18%, rgba(231, 203, 143, 0.5) 50%, transparent 100%),
    radial-gradient(2.5px 2.5px at 58% 30%, rgba(255, 255, 255, 0.35) 50%, transparent 100%),
    radial-gradient(2px 2px at 78% 16%, rgba(255, 255, 255, 0.4) 50%, transparent 100%),
    radial-gradient(2px 2px at 90% 42%, rgba(231, 203, 143, 0.45) 50%, transparent 100%);
}

.xmas-banner-visual {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.xmas-banner-tree {
  width: 122px;
  height: 122px;
}

.xmas-banner-santa {
  width: 78px;
  margin-left: -18px;
  margin-bottom: 4px;
}

.xmas-banner-copy {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.xmas-banner-eyebrow {
  display: inline-flex;
  align-self: flex-start;
  padding: 4px 10px;
  border-radius: var(--radius-xs);
  background: rgba(155, 34, 38, 0.9);
  border: 1px solid rgba(231, 203, 143, 0.34);
  color: #fff8ea;
  font-family: var(--font-family);
  font-size: 0.75rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.xmas-banner-title {
  font-family: var(--font-display);
  font-size: 1.1875rem;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.3;
  letter-spacing: -0.015em;
}

.xmas-banner-sub {
  font-size: 0.875rem;
  font-variant-numeric: tabular-nums;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.5;
}

.xmas-banner-countdown {
  position: relative;
  z-index: 2;
  padding-top: 8px;
}

.xmas-banner-snow-edge {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 16px;
  pointer-events: none;
  z-index: 1;
}

.events-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 36px;
  flex-wrap: wrap;
}

.events-header .section-header {
  margin-bottom: 0;
  max-width: 560px;
}

.events-tabs {
  display: inline-flex;
  padding: 4px;
  background: var(--color-surface-muted);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  gap: 4px;
}

.tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 0 16px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-family);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    color var(--transition-fast),
    background-color var(--transition-fast),
    box-shadow var(--transition-fast);
}

.tab-btn:hover {
  color: var(--color-text);
}

.tab-btn.active {
  background: var(--color-surface);
  color: var(--color-text);
  box-shadow: var(--shadow-xs);
}

.tab-count {
  font-size: 0.75rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-muted);
}

.tab-btn.active .tab-count {
  color: var(--color-primary);
}

.events-showcase {
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

.events-viewport {
  width: 100%;
  max-width: 100%;
  min-width: 0;
}

.events-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.event-slide {
  display: flex;
  min-width: 0;
}

.event-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  cursor: pointer;
  transition:
    box-shadow var(--transition-fast),
    border-color var(--transition-fast);
}

.event-card:hover {
  box-shadow: var(--shadow-md);
  border-color: var(--color-border-strong);
}

.events-section.is-christmas .event-card {
  border-color: rgba(184, 141, 62, 0.2);
}

.events-section.is-christmas .event-card:hover {
  border-color: var(--season-gold-border);
}

.events-section.is-christmas .event-badge {
  background: rgba(255, 255, 255, 0.96);
  border-color: var(--season-gold-border);
  color: var(--season-crimson);
}

.events-section.is-christmas .tab-btn.active .tab-count {
  color: var(--season-crimson);
}

.events-section.is-christmas .slider-rail-fill {
  background: var(--season-crimson);
}

.event-media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: var(--color-dark);
}

.event-cover,
.event-cover-fallback {
  width: 100%;
  height: 100%;
  object-fit: cover;
  user-select: none;
}

.event-media-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(17, 25, 23, 0.08) 0%, rgba(17, 25, 23, 0.36) 100%);
  pointer-events: none;
}

.event-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 10px;
  border-radius: var(--radius-xs);
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  font-family: var(--font-family);
  font-size: 0.75rem;
  font-weight: 500;
}

.event-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  max-width: 100%;
}

.event-meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 12px;
  margin-bottom: 12px;
  min-width: 0;
  max-width: 100%;
}

.meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-muted);
  min-width: 0;
  max-width: 100%;
}

.meta-chip svg {
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.event-title {
  font-size: 1.0625rem;
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.35;
  margin-bottom: 8px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.event-subtitle {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  line-height: 1.55;
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.event-footer {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--color-border);
}

.event-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  min-height: 36px;
  padding: 0;
  font-family: var(--font-family);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-primary);
  cursor: pointer;
  transition: color var(--transition-fast);
}

.event-card:hover .event-link {
  color: var(--color-primary-hover);
}

/* Mobile Slider Controls (hidden on desktop) */
.mobile-slider-controls {
  display: none;
}

/* Loading Skeletons */
.event-skeleton {
  width: 100%;
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  overflow: hidden;
  background: var(--color-surface);
}

.skeleton-media {
  aspect-ratio: 16 / 10;
  background: var(--color-surface-muted);
}

.skeleton-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.skeleton-line {
  height: 12px;
  border-radius: 4px;
  background: var(--color-surface-muted);
}

.skeleton-line.short {
  width: 45%;
}

.skeleton-line.medium {
  width: 72%;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 48px 24px;
  border-radius: var(--radius-lg);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.empty-icon {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.empty-state h3 {
  font-size: 1.125rem;
  margin: 0;
}

.empty-state p {
  font-size: 0.875rem;
  max-width: 420px;
  margin-bottom: 8px;
}

@media (max-width: 1024px) {
  .events-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .christmas-corner-motif {
    width: 120px;
    height: 120px;
    opacity: 0.16;
  }

  .xmas-program-banner {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    text-align: center;
    padding: 36px 16px 28px;
    gap: 14px;
    margin-bottom: 20px;
  }

  .xmas-banner-tree {
    width: 96px;
    height: 96px;
  }

  .xmas-banner-santa {
    width: 64px;
    margin-left: -14px;
  }

  .xmas-banner-eyebrow {
    align-self: center;
  }

  .xmas-banner-title {
    font-size: 1rem;
  }

  .xmas-banner-sub {
    font-size: 0.8125rem;
  }

  .events-header {
    align-items: flex-start;
    margin-bottom: 20px;
    gap: 16px;
  }

  .events-tabs {
    width: 100%;
    max-width: 100%;
  }

  .tab-btn {
    flex: 1;
    min-width: 0;
    justify-content: center;
    min-height: 40px;
    padding: 0 12px;
  }

  /* Butter-smooth GPU translate3d 1-Card Slider on Mobile */
  .events-viewport {
    overflow: hidden;
    touch-action: pan-y;
    padding: 2px 0 4px;
  }

  .events-grid {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    align-items: stretch;
    gap: 0;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    will-change: transform;
    transition: transform 320ms var(--ease-out);
  }

  .events-grid.is-dragging {
    transition: none;
  }

  .event-slide {
    flex: 0 0 100%;
    width: 100%;
    min-width: 100%;
    max-width: 100%;
    padding: 0 1px;
  }

  .event-card {
    max-width: 100%;
    min-width: 0;
    border-radius: var(--radius-md);
    box-shadow: var(--shadow-xs);
    transform: translateZ(0);
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    transition: none;
  }

  .event-card:hover {
    transform: translateZ(0);
    box-shadow: var(--shadow-xs);
    border-color: var(--color-border);
  }

  .event-media,
  .skeleton-media {
    aspect-ratio: 16 / 9;
  }

  .event-body {
    padding: 16px;
  }

  .event-meta-row {
    gap: 4px 12px;
    margin-bottom: 8px;
  }

  .meta-chip {
    font-size: 0.75rem;
    max-width: 100%;
  }

  .meta-chip span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .event-title {
    font-size: 1rem;
    margin-bottom: 6px;
  }

  .event-subtitle {
    font-size: 0.875rem;
    line-height: 1.5;
    margin-bottom: 12px;
  }

  .event-footer {
    padding-top: 12px;
  }

  .event-link {
    min-height: 36px;
    font-size: 0.875rem;
  }

  /* Mobile Slider Controls */
  .mobile-slider-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-top: 12px;
  }

  .slider-progress {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
    min-width: 0;
  }

  .slider-counter {
    font-family: var(--font-family);
    font-size: 0.8125rem;
    font-weight: 500;
    color: var(--color-text);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .slider-counter-sep {
    color: var(--color-text-muted);
  }

  .slider-rail {
    flex: 1;
    max-width: 144px;
    height: 2px;
    border-radius: 2px;
    background: var(--color-border-strong);
    overflow: hidden;
  }

  .slider-rail-fill {
    width: 100%;
    height: 100%;
    background: var(--color-primary);
    transform-origin: left center;
    transition: transform 280ms var(--ease-out);
  }

  .slider-nav-group {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .slider-nav-btn {
    width: 40px;
    height: 40px;
    border-radius: var(--radius-sm);
    border: 1px solid var(--color-border-strong);
    background: var(--color-surface);
    color: var(--color-text);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: var(--shadow-xs);
    transition:
      background-color var(--transition-fast),
      border-color var(--transition-fast),
      color var(--transition-fast),
      opacity var(--transition-fast),
      transform var(--transition-fast);
  }

  .slider-nav-btn:hover:not(:disabled) {
    border-color: rgba(20, 28, 25, 0.28);
    background: var(--color-surface-muted);
  }

  .slider-nav-btn:active:not(:disabled) {
    transform: scale(0.96);
  }

  .slider-nav-btn:disabled {
    opacity: 0.36;
    cursor: not-allowed;
    box-shadow: none;
  }
}
</style>
