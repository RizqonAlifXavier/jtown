<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import ChristmasDecor from './ChristmasDecor.vue';
import { useChristmasSeason } from '../utils/season';

const { isChristmas } = useChristmasSeason();

const whatsappNumber = '6285183279695';
const displayNumber = '0851-8327-9695';
const contactEmail = 'info@jtown.id';
const mapsUrl = 'https://maps.app.goo.gl/PyCVesoXC7FBJF5N8';
const mapsEmbedUrl =
  'https://maps.google.com/maps?q=JTown+Food+%26+Entertainment+Center+Jl.+Raya+Jatinegara+Timur+No.+60+Jakarta+Timur+13310&t=&z=16&ie=UTF8&iwloc=&output=embed';

const mapPanelRef = ref(null);
const shouldLoadMap = ref(false);
let mapObserver = null;

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined' || !mapPanelRef.value) {
    shouldLoadMap.value = true;
    return;
  }
  mapObserver = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        shouldLoadMap.value = true;
        mapObserver?.disconnect();
        mapObserver = null;
      }
    },
    { rootMargin: '350px 0px' }
  );
  mapObserver.observe(mapPanelRef.value);
});

onUnmounted(() => {
  mapObserver?.disconnect();
});

const faqs = [
  {
    q: 'Di mana lokasi dan akses menuju JTown Food & Entertainment Center Jatinegara?',
    a: "JTown Food & Entertainment Center berlokasi di Jl. Raya Jatinegara Timur No. 60, RT.11/RW.3, Bali Mester, Kec. Jatinegara, Kota Jakarta Timur, DKI Jakarta 13310 (bekas area Jatinegara X'tainment, dekat RS Premier Jatinegara, Stasiun Jatinegara, dan Kampung Melayu).",
  },
  {
    q: 'Jam berapa JTown Food & Entertainment Center Jatinegara buka?',
    a: 'Jam operasional utama JTown Food & Entertainment Center adalah setiap hari pukul 10.00 - 22.00 WIB. Beberapa tenant memiliki jam khusus, seperti Anytime Fitness yang buka 24 jam, Padeleon Rooftop pukul 06.00 - 23.00 WIB, serta Fore Coffee dan Outbreak hingga malam hari.',
  },
  {
    q: 'Apa saja fasilitas unggulan dan tenant di JTown Jakarta Timur?',
    a: 'Tersedia Padeleon Rooftop Padel pertama di Jakarta Timur, Ultra Fast EV Charging Station 240kW untuk mobil listrik, Anytime Fitness 24 jam, playground Kiddie Crabs, serta 20+ tenant kuliner dan gaya hidup seperti Yoshinoya, Solaria, Fore Coffee, Coffee Agam, Pisang Goreng Madu Bu Nanik, Paparonz Pizza, Street Sushi, Sate Malibu, Bakmie Now, Outbreak, dan Tomlex.',
  },
];
</script>

<template>
  <section id="contact" class="contact-section section" :class="{ 'is-christmas': isChristmas }">
    <div v-if="isChristmas" class="contact-corner-baubles contact-corner-baubles--left" aria-hidden="true">
      <ChristmasDecor variant="bauble-cluster-left" />
    </div>
    <div v-if="isChristmas" class="contact-corner-baubles contact-corner-baubles--right" aria-hidden="true">
      <ChristmasDecor variant="bauble-cluster-right" />
    </div>
    <div class="container">
      <ChristmasDecor variant="section-divider" />
      <div class="contact-header-stage">
        <ChristmasDecor variant="tree-3d" class="contact-side-prop contact-side-prop--tree" />
        <div class="section-header text-center">
          <span class="section-eyebrow">Lokasi &amp; jam buka</span>
          <h2>Visit Us</h2>
          <p>Berlokasi strategis di koridor utama Jatinegara, Jakarta Timur dan mudah diakses setiap hari</p>
        </div>
        <ChristmasDecor variant="snowman-3d" class="contact-side-prop" />
      </div>

      <div class="contact-layout">
        <!-- Left: Info Cards Stack -->
        <div class="contact-info-panel">
          <div v-if="isChristmas" class="contact-panel-pine" aria-hidden="true">
            <ChristmasDecor variant="pine-corner-right" />
          </div>
          <div class="info-row">
            <div class="info-icon-wrap" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div class="info-text">
              <span class="info-label">Location</span>
              <h3 class="info-heading">JTown Food &amp; Entertainment Center</h3>
              <p class="info-desc">
                Jl. Raya Jatinegara Timur No. 60, RT.11/RW.3,<br />
                Bali Mester, Kec. Jatinegara, Kota Jakarta Timur,<br />
                DKI Jakarta 13310
              </p>
            </div>
          </div>

          <div class="info-divider"></div>

          <div class="info-row">
            <div class="info-icon-wrap" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="9"/>
                <path d="M12 7v5l3.2 2"/>
              </svg>
            </div>
            <div class="info-text">
              <span class="info-label">Opening hours</span>
              <h3 class="info-heading info-tabular">Setiap Hari, 10:00–22:00 WIB</h3>
              <p class="info-desc">
                Jam operasional tenant tertentu bervariasi (Anytime Fitness buka 24 jam, Padeleon mulai 06:00 WIB).
              </p>
            </div>
          </div>

          <div class="info-divider"></div>

          <div class="info-row">
            <div class="info-icon-wrap" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div class="info-text">
              <span class="info-label">Information &amp; leasing</span>
              <h3 class="info-heading info-tabular">{{ displayNumber }} / {{ contactEmail }}</h3>
              <p class="info-desc">Hubungi tim kami untuk informasi event, fasilitas, atau penyewaan tenant.</p>
            </div>
          </div>

          <div class="contact-actions">
            <a
              :href="`https://wa.me/${whatsappNumber}`"
              target="_blank"
              rel="noopener noreferrer"
              class="btn whatsapp-btn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              <span>Chat via WhatsApp</span>
            </a>

            <a
              :href="mapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="3 11 22 2 13 21 11 13 3 11"/>
              </svg>
              <span>Buka Google Maps</span>
            </a>
          </div>
        </div>

        <!-- Right: Interactive Map Card (mounted lazily when scrolled near #contact) -->
        <div ref="mapPanelRef" class="map-panel">
          <iframe
            v-if="shouldLoadMap"
            :src="mapsEmbedUrl"
            title="Lokasi JTown Food & Entertainment Center di Google Maps"
            class="map-iframe"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
          <div v-else class="map-placeholder">
            <div class="map-placeholder-pin" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <strong class="map-placeholder-title">JTown Food &amp; Entertainment Center</strong>
            <span class="map-placeholder-sub">Jl. Raya Jatinegara Timur No. 60, Jakarta Timur</span>
            <button type="button" class="btn btn-secondary map-load-btn" @click="shouldLoadMap = true">
              Muat Peta Interaktif
            </button>
          </div>
          <a
            :href="mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="map-floating-link"
          >
            <span>Lihat Rute di Google Maps</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        </div>
      </div>

      <!-- Compact Local Visitor FAQ (matches FAQPage JSON-LD for Google Rich Results) -->
      <div class="faq-block">
        <div class="faq-header-row">
          <div class="faq-header">
            <div class="faq-label-row">
              <span class="info-label">Visitor guide</span>
              <ChristmasDecor variant="santa-hat" class="faq-santa-hat" />
            </div>
            <h3 class="faq-heading">Informasi Lokasi &amp; Pertanyaan Umum</h3>
          </div>
          <div v-if="isChristmas" class="faq-ornament-pair" aria-hidden="true">
            <div class="faq-ornament">
              <ChristmasDecor variant="stocking-3d" />
            </div>
            <div class="faq-ornament">
              <ChristmasDecor variant="gingerbread-3d" />
            </div>
          </div>
        </div>
        <div class="faq-list">
          <details v-for="(item, idx) in faqs" :key="idx" class="faq-item">
            <summary class="faq-question">
              <span>{{ item.q }}</span>
              <svg class="faq-chevron" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </summary>
            <p class="faq-answer">{{ item.a }}</p>
          </details>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  background: var(--color-background);
}

.contact-corner-baubles {
  position: absolute;
  top: 0;
  width: clamp(72px, 7.2vw, 102px);
  z-index: 1;
  pointer-events: none;
}

.contact-corner-baubles--left {
  left: max(12px, calc(50% - 690px));
}

.contact-corner-baubles--right {
  right: max(12px, calc(50% - 690px));
}

.contact-corner-baubles :deep(svg) {
  width: 100%;
  height: auto;
}

.contact-panel-pine {
  position: absolute;
  top: 0;
  right: 0;
  width: 96px;
  opacity: 0.9;
  pointer-events: none;
  z-index: 1;
}

.contact-panel-pine :deep(svg) {
  width: 100%;
  height: auto;
}

.faq-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
}

.faq-header-row .faq-header {
  margin-bottom: 0;
}

.faq-ornament-pair {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.faq-ornament {
  width: 34px;
  line-height: 0;
}

.faq-ornament :deep(svg) {
  width: 100%;
  height: auto;
}

@media (max-width: 960px) {
  .contact-corner-baubles {
    width: 60px;
  }
}

@media (max-width: 640px) {
  .contact-corner-baubles,
  .contact-panel-pine {
    display: none;
  }

  .faq-ornament {
    width: 28px;
  }
}

.contact-header-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
}

.contact-side-prop {
  width: 58px;
  height: auto;
  flex-shrink: 0;
}

.contact-side-prop--tree {
  width: 78px;
  height: 78px;
}

.faq-label-row {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.faq-santa-hat {
  width: 22px;
  margin-top: -4px;
}

@media (max-width: 768px) {
  .contact-header-stage {
    gap: 8px;
  }

  .contact-side-prop {
    width: 40px;
  }

  .contact-side-prop--tree {
    width: 54px;
    height: 54px;
  }
}

@media (max-width: 480px) {
  .contact-side-prop {
    display: none;
  }
}

.contact-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 24px;
  align-items: stretch;
}

.contact-info-panel {
  position: relative;
  overflow: hidden;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 28px;
  box-shadow: var(--shadow-xs);
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
  max-width: 100%;
}

.info-row {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.info-icon-wrap {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.info-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.info-label {
  font-family: var(--font-family);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--color-primary);
}

.contact-section.is-christmas .info-label {
  color: var(--season-crimson);
}

.contact-section.is-christmas .contact-info-panel,
.contact-section.is-christmas .map-panel,
.contact-section.is-christmas .faq-block {
  border-color: rgba(184, 141, 62, 0.22);
  border-top: 2px solid var(--season-gold-border);
}

.contact-section.is-christmas .info-icon-wrap {
  border-color: rgba(184, 141, 62, 0.28);
}

.info-heading {
  font-size: 1.0625rem;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
  overflow-wrap: break-word;
}

.info-tabular {
  font-variant-numeric: tabular-nums;
}

.info-desc {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin: 2px 0 0;
}

.info-divider {
  height: 1px;
  background: var(--color-border);
}

.contact-actions {
  margin-top: auto;
  padding-top: 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.whatsapp-btn {
  background: var(--color-primary);
  color: #ffffff;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
}

.whatsapp-btn:hover {
  background: var(--color-primary-hover);
}

/* Map Panel */
.map-panel {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-xs);
  min-height: 400px;
  min-width: 0;
  max-width: 100%;
  background: var(--color-surface-muted);
}

.map-iframe {
  width: 100%;
  height: 100%;
  min-height: 400px;
  border: 0;
  display: block;
}

.map-placeholder {
  width: 100%;
  height: 100%;
  min-height: 400px;
  padding: 24px 24px 68px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 8px;
  background: var(--color-surface-muted);
}

.map-placeholder-pin {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.map-placeholder-title {
  font-family: var(--font-display);
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-text);
}

.map-placeholder-sub {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  margin-bottom: 8px;
}

.map-load-btn {
  min-height: 40px;
  padding: 0 16px;
  font-size: 0.875rem;
}

.map-floating-link {
  position: absolute;
  bottom: 16px;
  left: 16px;
  max-width: calc(100% - 32px);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 16px;
  border-radius: var(--radius-sm);
  background: rgba(17, 25, 23, 0.92);
  color: #ffffff;
  text-decoration: none;
  font-family: var(--font-family);
  font-size: 0.8125rem;
  font-weight: 500;
  box-shadow: var(--shadow-sm);
  transition: background-color var(--transition-fast);
}

.map-floating-link:hover {
  background: var(--color-primary);
}

/* Visitor FAQ Block */
.faq-block {
  margin-top: 24px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 24px 28px;
  box-shadow: var(--shadow-xs);
}

.faq-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 16px;
}

.faq-heading {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-text);
  margin: 0;
}

.faq-list {
  display: flex;
  flex-direction: column;
}

.faq-item {
  border-top: 1px solid var(--color-border);
}

.faq-question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 48px;
  padding: 12px 0;
  font-family: var(--font-family);
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--color-text);
  cursor: pointer;
  list-style: none;
}

.faq-question::-webkit-details-marker {
  display: none;
}

.faq-chevron {
  flex-shrink: 0;
  color: var(--color-text-muted);
  transition: transform var(--transition-fast), color var(--transition-fast);
}

.faq-item[open] .faq-chevron {
  transform: rotate(180deg);
  color: var(--color-primary);
}

.faq-answer {
  font-size: 0.875rem;
  color: var(--color-text-secondary);
  line-height: 1.65;
  padding-bottom: 16px;
  margin: 0;
}

@media (max-width: 920px) {
  .contact-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .map-panel,
  .map-iframe,
  .map-placeholder {
    min-height: 300px;
  }
}

@media (max-width: 560px) {
  .contact-info-panel,
  .faq-block {
    padding: 20px;
    border-radius: var(--radius-md);
  }

  .contact-actions {
    flex-direction: column;
    gap: 8px;
  }

  .contact-actions .btn {
    width: 100%;
  }

  .map-panel {
    border-radius: var(--radius-md);
  }

  .faq-block {
    margin-top: 16px;
  }
}
</style>
