<script setup>
const whatsappNumber = '6285183279695';
const displayNumber = '0851-8327-9695';
const mapsUrl = 'https://maps.app.goo.gl/PyCVesoXC7FBJF5N8';
const mapsEmbedUrl =
  'https://maps.google.com/maps?q=JTown+Mall+Jl.+Raya+Jatinegara+Timur+No.+60+Jakarta+Timur&t=&z=16&ie=UTF8&iwloc=&output=embed';
</script>

<template>
  <section id="contact" class="contact-section section">
    <div class="container">
      <div class="section-header text-center">
        <span class="section-eyebrow">Plan Your Visit</span>
        <h2>Visit Us Today</h2>
        <p>Berlokasi strategis di jantung Jatinegara, Jakarta Timur — mudah diakses dan siap melayani Anda setiap hari</p>
      </div>

      <div class="contact-layout">
        <!-- Left: Info Cards Stack -->
        <div class="contact-info-panel">
          <div class="info-row">
            <div class="info-icon-wrap" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div class="info-text">
              <span class="info-label">Location</span>
              <h3 class="info-heading">JTown Mall Jakarta Timur</h3>
              <p class="info-desc">
                Jl. Raya Jatinegara Timur No. 60, Bali Mester,<br />
                Kec. Jatinegara, Kota Jakarta Timur
              </p>
            </div>
          </div>

          <div class="info-divider"></div>

          <div class="info-row">
            <div class="info-icon-wrap" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="9"/>
                <path d="M12 7v5l3.2 2"/>
              </svg>
            </div>
            <div class="info-text">
              <span class="info-label">Opening Hours</span>
              <h3 class="info-heading">Setiap Hari &middot; 10:00 &ndash; 22:00 WIB</h3>
              <p class="info-desc">
                Jam operasional tenant tertentu bervariasi (Anytime Fitness buka 24 jam, Padeleon mulai 06:00 WIB).
              </p>
            </div>
          </div>

          <div class="info-divider"></div>

          <div class="info-row">
            <div class="info-icon-wrap" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div class="info-text">
              <span class="info-label">Information &amp; Leasing</span>
              <h3 class="info-heading">{{ displayNumber }}</h3>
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
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="3 11 22 2 13 21 11 13 3 11"/>
              </svg>
              <span>Buka Google Maps</span>
            </a>
          </div>
        </div>

        <!-- Right: Interactive Map Card -->
        <div class="map-panel">
          <iframe
            :src="mapsEmbedUrl"
            title="Lokasi JTown Mall di Google Maps"
            class="map-iframe"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            allowfullscreen
          ></iframe>
          <a
            :href="mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="map-floating-link"
          >
            <span>Lihat Rute di Google Maps</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  background: var(--color-background);
}

.contact-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 1.75rem;
  align-items: stretch;
}

.contact-info-panel {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: 2.25rem;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  min-width: 0;
  max-width: 100%;
}

.info-row {
  display: flex;
  align-items: flex-start;
  gap: 1.1rem;
}

.info-icon-wrap {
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
}

.info-text {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.info-label {
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--color-primary);
}

.info-heading {
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
}

.info-desc {
  font-size: 0.9rem;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin: 0.15rem 0 0;
}

.info-divider {
  height: 1px;
  background: var(--color-border);
}

.contact-actions {
  margin-top: auto;
  padding-top: 0.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.whatsapp-btn {
  background: #15803d;
  color: #ffffff;
  box-shadow: 0 8px 20px -6px rgba(14, 23, 21, 0.25);
}

.whatsapp-btn:hover {
  background: #166534;
  transform: translateY(-2px);
  box-shadow: 0 12px 24px -6px rgba(14, 23, 21, 0.32);
}

/* Map Panel */
.map-panel {
  position: relative;
  border-radius: var(--radius-xl);
  overflow: hidden;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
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

.map-floating-link {
  position: absolute;
  bottom: 1rem;
  left: 1rem;
  max-width: calc(100% - 2rem);
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-height: 44px;
  padding: 0.65rem 1.1rem;
  border-radius: var(--radius-full);
  background: rgba(14, 23, 21, 0.9);
  backdrop-filter: blur(10px);
  color: #ffffff;
  text-decoration: none;
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 600;
  box-shadow: var(--shadow-md);
  transition: background-color var(--transition-fast), transform var(--transition-fast);
}

.map-floating-link:hover {
  background: var(--color-primary);
  transform: translateY(-2px);
}

@media (max-width: 920px) {
  .contact-layout {
    grid-template-columns: minmax(0, 1fr);
  }

  .map-panel,
  .map-iframe {
    min-height: 300px;
  }
}

@media (max-width: 560px) {
  .contact-info-panel {
    padding: 1.5rem;
    border-radius: var(--radius-lg);
  }

  .contact-actions {
    flex-direction: column;
  }

  .contact-actions .btn {
    width: 100%;
  }

  .map-panel {
    border-radius: var(--radius-lg);
  }
}
</style>
