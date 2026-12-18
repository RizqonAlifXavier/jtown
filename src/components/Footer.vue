<script setup>
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="footer">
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

      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} JTown Food &amp; Entertainment Center. All rights reserved.</p>
        <p class="footer-bottom-sub">Jatinegara, Jakarta Timur</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--color-dark);
  color: rgba(255, 255, 255, 0.78);
  padding: 64px 0 calc(28px + env(safe-area-inset-bottom));
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;
  overflow-x: clip;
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
