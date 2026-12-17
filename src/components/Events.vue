<script setup>
import { ref, onMounted, onUnmounted, computed, watch } from 'vue';
import { useRouter } from 'vue-router';
import { eventService } from '../services/eventService';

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
  <section id="events" class="events-section section">
    <div class="container">
      <div class="events-header">
        <div class="section-header">
          <span class="section-eyebrow">What's Happening</span>
          <h2>Events &amp; Community</h2>
          <p>Rangkaian acara komunitas, pertunjukan hiburan, dan kompetisi seru di JTown Food &amp; Entertainment Center</p>
        </div>

        <div v-if="events.length > 0" class="events-tabs" role="tablist" aria-label="Filter event">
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
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                        <line x1="16" y1="2" x2="16" y2="6"/>
                        <line x1="8" y1="2" x2="8" y2="6"/>
                        <line x1="3" y1="10" x2="21" y2="10"/>
                      </svg>
                      <span>{{ event.date }}</span>
                    </span>
                    <span v-if="event.location" class="meta-chip">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
                      <span>Lihat Detail</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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

        <!-- Mobile Left/Right Navigation Controls -->
        <div v-if="displayedEvents.length > 1" class="mobile-slider-controls">
          <div class="slider-progress" aria-live="polite">
            <span class="slider-counter">
              {{ activeSlide + 1 }} <span class="slider-counter-sep">/</span> {{ displayedEvents.length }}
            </span>
            <div class="slider-dots" role="tablist" aria-label="Pilih slide event">
              <button
                v-for="(item, idx) in displayedEvents"
                :key="item.id"
                type="button"
                class="slider-dot"
                :class="{ active: activeSlide === idx }"
                :aria-label="`Ke event ${idx + 1}: ${item.title}`"
                :aria-current="activeSlide === idx ? 'true' : undefined"
                @click="goToSlide(idx)"
              ></button>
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
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
}

.events-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2.75rem;
  flex-wrap: wrap;
}

.events-header .section-header {
  margin-bottom: 0;
  max-width: 580px;
}

.events-tabs {
  display: inline-flex;
  padding: 0.3rem;
  background: var(--color-surface-muted);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  gap: 0.25rem;
}

.tab-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 40px;
  padding: 0.55rem 1.15rem;
  border: none;
  border-radius: var(--radius-full);
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-display);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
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
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: var(--radius-full);
  background: rgba(15, 23, 21, 0.07);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--color-text-secondary);
}

.tab-btn.active .tab-count {
  background: var(--color-primary-soft);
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
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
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
    transform var(--transition-base),
    box-shadow var(--transition-base),
    border-color var(--transition-base);
}

.event-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
  border-color: var(--color-primary-border);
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
  transition: transform 0.6s var(--ease-out);
}

.event-card:hover .event-cover {
  transform: scale(1.06);
}

.event-media-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(14, 23, 21, 0.12) 0%, rgba(14, 23, 21, 0.42) 100%);
  pointer-events: none;
}

.event-badge {
  position: absolute;
  top: 0.9rem;
  left: 0.9rem;
  padding: 0.32rem 0.75rem;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.96);
  border: 1px solid rgba(14, 23, 21, 0.08);
  color: var(--color-text);
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  box-shadow: var(--shadow-xs);
}

.event-body {
  padding: 1.4rem 1.45rem 1.5rem;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  max-width: 100%;
}

.event-meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin-bottom: 0.85rem;
  min-width: 0;
  max-width: 100%;
}

.meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--color-text-muted);
  min-width: 0;
  max-width: 100%;
}

.meta-chip svg {
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.event-title {
  font-size: 1.18rem;
  font-weight: 700;
  color: var(--color-text);
  line-height: 1.32;
  margin-bottom: 0.55rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.event-subtitle {
  font-size: 0.9rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: 1.25rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.event-footer {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
}

.event-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  background: none;
  border: none;
  min-height: 40px;
  padding: 0.25rem 0;
  font-family: var(--font-display);
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--color-primary);
  cursor: pointer;
  transition: gap var(--transition-fast), color var(--transition-fast);
}

.event-card:hover .event-link {
  gap: 0.7rem;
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
  padding: 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.skeleton-line {
  height: 14px;
  border-radius: 6px;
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
  padding: 3.5rem 1.5rem;
  border-radius: var(--radius-lg);
  background: var(--color-background);
  border: 1px dashed var(--color-border-strong);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.empty-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.25rem;
}

.empty-state h3 {
  font-size: 1.2rem;
  margin: 0;
}

.empty-state p {
  font-size: 0.92rem;
  max-width: 420px;
  margin-bottom: 0.5rem;
}

@media (max-width: 1024px) {
  .events-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .events-header {
    align-items: flex-start;
    margin-bottom: 1.5rem;
    gap: 1.15rem;
  }

  .events-tabs {
    width: 100%;
    max-width: 100%;
  }

  .tab-btn {
    flex: 1;
    min-width: 0;
    justify-content: center;
    min-height: 44px;
    padding: 0.55rem 0.75rem;
  }

  /* Butter-smooth GPU translate3d 1-Card Slider on Mobile */
  .events-viewport {
    overflow: hidden;
    touch-action: pan-y;
    padding: 2px 0 6px;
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
    transition: transform 0.34s cubic-bezier(0.25, 0.46, 0.45, 0.94);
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

  .event-card:hover .event-cover {
    transform: none;
  }

  .event-card:hover .event-link {
    gap: 0.45rem;
    color: var(--color-primary);
  }

  .event-media,
  .skeleton-media {
    aspect-ratio: 16 / 9;
  }

  .event-body {
    padding: 1.1rem 1.15rem 1.15rem;
  }

  .event-meta-row {
    gap: 0.35rem 0.75rem;
    margin-bottom: 0.65rem;
  }

  .meta-chip {
    font-size: 0.74rem;
    max-width: 100%;
  }

  .meta-chip span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .event-title {
    font-size: 1.06rem;
    margin-bottom: 0.4rem;
  }

  .event-subtitle {
    font-size: 0.85rem;
    line-height: 1.5;
    margin-bottom: 0.9rem;
  }

  .event-footer {
    padding-top: 0.75rem;
  }

  .event-link {
    min-height: 36px;
    font-size: 0.84rem;
  }

  /* Mobile Slider Controls */
  .mobile-slider-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-top: 0.85rem;
  }

  .slider-progress {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-width: 0;
  }

  .slider-counter {
    font-family: var(--font-display);
    font-size: 0.84rem;
    font-weight: 700;
    color: var(--color-text);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .slider-counter-sep {
    color: var(--color-text-muted);
    font-weight: 500;
  }

  .slider-dots {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    flex-wrap: wrap;
  }

  .slider-dot {
    width: 7px;
    height: 7px;
    padding: 0;
    border: none;
    border-radius: var(--radius-full);
    background: var(--color-border-strong);
    cursor: pointer;
    transition: width 0.25s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.25s ease;
  }

  .slider-dot.active {
    width: 20px;
    background: var(--color-primary);
  }

  .slider-nav-group {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    flex-shrink: 0;
  }

  .slider-nav-btn {
    width: 44px;
    height: 44px;
    border-radius: 50%;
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
    border-color: var(--color-primary);
    color: var(--color-primary);
  }

  .slider-nav-btn:active:not(:disabled) {
    transform: scale(0.95);
    background: var(--color-surface-muted);
  }

  .slider-nav-btn:disabled {
    opacity: 0.36;
    cursor: not-allowed;
    box-shadow: none;
  }
}
</style>
