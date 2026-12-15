<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { eventService } from '../services/eventService';

const router = useRouter();
const events = ref([]);
const isLoading = ref(true);
const activeTab = ref('upcoming');

onMounted(async () => {
  try {
    events.value = await eventService.getAll();
    // If there are no upcoming events, gracefully default to recent/past highlights
    const hasUpcoming = events.value.some(
      (event) => !eventService.isEventEnded(event.endDate)
    );
    if (!hasUpcoming && events.value.length > 0) {
      activeTab.value = 'past';
    }
  } finally {
    isLoading.value = false;
  }
});

const upcomingEvents = computed(() =>
  events.value.filter((event) => !eventService.isEventEnded(event.endDate))
);

const pastEvents = computed(() =>
  events.value.filter((event) => eventService.isEventEnded(event.endDate))
);

const displayedEvents = computed(() =>
  activeTab.value === 'upcoming' ? upcomingEvents.value : pastEvents.value
);

const viewEventDetail = (eventId) => {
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
          <p>Rangkaian acara komunitas, pertunjukan hiburan, dan kompetisi seru di JTown Mall</p>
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
      <div v-if="isLoading" class="events-grid">
        <div v-for="n in 3" :key="n" class="event-skeleton">
          <div class="skeleton-media"></div>
          <div class="skeleton-body">
            <div class="skeleton-line short"></div>
            <div class="skeleton-line"></div>
            <div class="skeleton-line medium"></div>
          </div>
        </div>
      </div>

      <!-- Events Grid -->
      <div v-else-if="displayedEvents.length > 0" class="events-grid">
        <article
          v-for="event in displayedEvents"
          :key="event.id"
          class="event-card"
          @click="viewEventDetail(event.id)"
        >
          <div class="event-media">
            <img
              v-if="event.image"
              :src="event.image"
              :alt="event.title"
              class="event-cover"
              loading="lazy"
              decoding="async"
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
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                <span>{{ event.date }}</span>
              </span>
              <span v-if="event.location" class="meta-chip">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
            </div>
          </div>
        </article>
      </div>

      <!-- Empty State -->
      <div v-else class="empty-state">
        <div class="empty-icon" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
        </div>
        <h3>Belum ada event mendatang saat ini</h3>
        <p>Ikuti Instagram @jtown.mall atau lihat kembali highlight acara sebelumnya.</p>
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

.events-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.event-card {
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

.event-card:active {
  transform: scale(0.99);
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
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(8px);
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
}

.event-meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
  margin-bottom: 0.85rem;
}

.meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--color-text-muted);
}

.meta-chip svg {
  color: var(--color-primary);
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

/* Loading Skeletons */
.event-skeleton {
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
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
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
    margin-bottom: 2rem;
    gap: 1.25rem;
  }

  .events-tabs {
    width: 100%;
  }

  .tab-btn {
    flex: 1;
    justify-content: center;
    min-height: 44px;
  }

  .events-grid {
    grid-template-columns: 1fr;
    gap: 1.15rem;
  }
}
</style>
