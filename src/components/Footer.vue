<script setup>
import ChristmasDecor from './ChristmasDecor.vue';
import { useChristmasSeason } from '../utils/season';

const { isChristmas } = useChristmasSeason();
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="footer" :class="{ 'is-christmas': isChristmas }">
    <ChristmasDecor variant="footer-snow" />
    <div v-if="isChristmas" class="footer-string-lights" aria-hidden="true">
      <ChristmasDecor variant="string-lights" />
    </div>
    <div v-if="isChristmas" class="footer-baubles footer-baubles--left" aria-hidden="true">
      <ChristmasDecor variant="bauble-cluster-left" />
    </div>
    <div v-if="isChristmas" class="footer-baubles footer-baubles--right" aria-hidden="true">
      <ChristmasDecor variant="bauble-cluster-right" />
    </div>
    <div v-if="isChristmas" class="footer-snow-field" aria-hidden="true"></div>
    <div class="container">
      <div class="footer-grid">
        <!-- Brand Column -->
        <div class="footer-brand">
          <img
            src="/logo/JTOWN White no Background.webp"
            alt="JTown Food & Entertainment Center Logo"
            class="footer-logo"
            width="98"
            height="44"
            loading="lazy"
            decoding="async"
          />
          <p class="footer-tagline">
            JTown Food &amp; Entertainment Center — Pusat kuliner, gaya hidup, olahraga rooftop,
            dan hiburan modern di Jakarta Timur.
          </p>
        </div>

        <!-- Navigation Column -->
        <div class="footer-col">
          <h4 class="footer-heading">Explore</h4>
          <ul class="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#promotions">Promotions</a></li>
            <li><a href="#events">Events</a></li>
            <li><a href="#features">Facilities</a></li>
            <li><a href="#stores">Tenants</a></li>
            <li><a href="#contact">Visit Us</a></li>
          </ul>
        </div>

        <!-- Visit Info Column -->
        <div class="footer-col">
          <h4 class="footer-heading">Location &amp; hours</h4>
          <p class="footer-info">
            Jl. Raya Jatinegara Timur No. 60, RT.11/RW.3,<br />
            Bali Mester, Kec. Jatinegara,<br />
            Kota Jakarta Timur, DKI Jakarta 13310
          </p>
          <p class="footer-hours">Setiap Hari, 10:00–22:00 WIB</p>
          <p class="footer-contact">0851-8327-9695 / info@jtown.id</p>
        </div>

        <!-- Social Column -->
        <div class="footer-col">
          <h4 class="footer-heading">Follow us</h4>
          <p class="footer-info">Dapatkan info promo dan event terbaru kami.</p>
          <div class="social-links">
            <a
              href="https://www.instagram.com/jtown.mall/"
              target="_blank"
              rel="noopener noreferrer"
              class="social-btn"
              aria-label="Instagram JTown Food & Entertainment Center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
              <span>Instagram</span>
            </a>

            <a
              href="https://www.facebook.com/jtownmall/"
              target="_blank"
              rel="noopener noreferrer"
              class="social-btn"
              aria-label="Facebook JTown Food & Entertainment Center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
              <span>Facebook</span>
            </a>
          </div>
        </div>
      </div>

      <div v-if="isChristmas" class="footer-ornament-shelf" aria-hidden="true">
        <div class="footer-shelf-group">
          <div class="footer-tree">
            <ChristmasDecor variant="tree-3d" />
          </div>
          <div class="footer-stocking">
            <ChristmasDecor variant="stocking-3d" />
          </div>
          <div class="footer-gift">
            <ChristmasDecor variant="gift-left" />
          </div>
        </div>
        <div class="footer-shelf-group">
          <div class="footer-gingerbread">
            <ChristmasDecor variant="gingerbread-3d" />
          </div>
          <div class="footer-snowman">
            <ChristmasDecor variant="snowman-3d" />
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} JTown Food &amp; Entertainment Center. All rights reserved.</p>
        <p v-if="isChristmas" class="footer-christmas-note">
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 1.5L14.1 9.2L22 12L14.1 14.8L12 22.5L9.9 14.8L2 12L9.9 9.2Z"/>
          </svg>
          <span>Selamat Hari Natal &amp; Menyambut Tahun Baru</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 1.5L14.1 9.2L22 12L14.1 14.8L12 22.5L9.9 14.8L2 12L9.9 9.2Z"/>
          </svg>
        </p>
        <p class="footer-bottom-sub">Jatinegara, Jakarta Timur</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  background: var(--color-dark);
  color: rgba(255, 255, 255, 0.78);
  padding: 64px 0 calc(28px + env(safe-area-inset-bottom));
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;
  overflow-x: clip;
}

.footer .container {
  position: relative;
  z-index: 1;
}

.footer.is-christmas {
  border-top: none;
  padding-top: 88px;
}

.footer.is-christmas .footer-grid {
  padding-bottom: 16px;
}

.footer-string-lights {
  position: absolute;
  top: 16px;
  left: 0;
  right: 0;
  opacity: 0.92;
  pointer-events: none;
  z-index: 2;
}

.footer-snow-field {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    radial-gradient(2px 2px at 10% 22%, rgba(255, 255, 255, 0.36) 50%, transparent 100%),
    radial-gradient(2.5px 2.5px at 26% 68%, rgba(255, 255, 255, 0.28) 50%, transparent 100%),
    radial-gradient(2px 2px at 48% 30%, rgba(231, 203, 143, 0.35) 50%, transparent 100%),
    radial-gradient(2px 2px at 66% 74%, rgba(255, 255, 255, 0.32) 50%, transparent 100%),
    radial-gradient(2.5px 2.5px at 84% 26%, rgba(255, 255, 255, 0.34) 50%, transparent 100%),
    radial-gradient(2px 2px at 94% 62%, rgba(231, 203, 143, 0.36) 50%, transparent 100%);
}

.footer-baubles {
  position: absolute;
  top: 20px;
  width: 68px;
  opacity: 0.94;
  pointer-events: none;
  z-index: 2;
}

.footer-baubles--left {
  left: max(6px, calc(50% - 710px));
}

.footer-baubles--right {
  right: max(6px, calc(50% - 710px));
}

.footer-baubles :deep(svg) {
  width: 100%;
  height: auto;
}

.footer-ornament-shelf {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  padding-top: 4px;
  pointer-events: none;
}

.footer-shelf-group {
  display: flex;
  align-items: flex-end;
  gap: 6px;
}

.footer-tree {
  width: 78px;
  height: 78px;
  line-height: 0;
}

.footer-tree :deep(svg) {
  width: 100%;
  height: 100%;
}

.footer-stocking {
  width: 34px;
  margin-bottom: 4px;
  line-height: 0;
}

.footer-gift {
  width: 32px;
  margin-bottom: 3px;
  line-height: 0;
}

.footer-gingerbread {
  width: 36px;
  margin-bottom: 4px;
  line-height: 0;
}

.footer-snowman {
  width: 56px;
  line-height: 0;
}

.footer-stocking :deep(svg),
.footer-gift :deep(svg),
.footer-gingerbread :deep(svg),
.footer-snowman :deep(svg) {
  width: 100%;
  height: auto;
}

@media (max-width: 1320px) {
  .footer-baubles {
    display: none;
  }
}

@media (max-width: 640px) {
  .footer-tree {
    width: 60px;
    height: 60px;
  }

  .footer-stocking,
  .footer-gingerbread {
    width: 28px;
  }

  .footer-gift {
    width: 26px;
  }

  .footer-snowman {
    width: 44px;
  }
}

.footer.is-christmas .social-btn:hover {
  background: var(--season-crimson);
  border-color: var(--season-crimson);
}

.footer-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.85fr) minmax(0, 1.2fr) minmax(0, 1.1fr);
  gap: 32px;
  padding-bottom: 40px;
}

.footer-brand,
.footer-col {
  min-width: 0;
}

.footer-logo {
  height: 40px;
  width: auto;
  object-fit: contain;
  margin-bottom: 16px;
}

.footer-tagline {
  color: rgba(255, 255, 255, 0.64);
  font-size: 0.875rem;
  line-height: 1.65;
  max-width: 300px;
  margin: 0;
}

.footer-heading {
  font-family: var(--font-family);
  font-size: 0.875rem;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 16px;
}

.footer-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.footer-links a {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  color: rgba(255, 255, 255, 0.68);
  text-decoration: none;
  font-size: 0.875rem;
  transition: color var(--transition-fast);
}

.footer-links a:hover {
  color: #ffffff;
}

.footer-info {
  color: rgba(255, 255, 255, 0.68);
  font-size: 0.875rem;
  line-height: 1.65;
  margin-bottom: 12px;
}

.footer-hours {
  font-family: var(--font-family);
  font-size: 0.875rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
}

.footer-contact {
  font-size: 0.8125rem;
  font-variant-numeric: tabular-nums;
  color: rgba(255, 255, 255, 0.62);
  margin: 6px 0 0;
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}

.social-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 14px;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  font-family: var(--font-family);
  font-size: 0.8125rem;
  font-weight: 500;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast);
}

.social-btn:hover {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: #ffffff;
}

.footer-bottom {
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.footer-bottom p {
  color: rgba(255, 255, 255, 0.54);
  font-size: 0.8125rem;
  margin: 0;
}

.footer-bottom-sub {
  font-family: var(--font-family);
}

.footer-bottom .footer-christmas-note {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--season-gold-light, #e2c78b);
  font-family: var(--font-family);
  font-weight: 500;
}

@media (max-width: 960px) {
  .footer-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px;
  }
}

@media (max-width: 560px) {
  .footer {
    padding: 48px 0 calc(24px + env(safe-area-inset-bottom));
  }

  .footer-links a {
    min-height: 40px;
  }

  .footer-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 28px;
    padding-bottom: 32px;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
}
</style>
