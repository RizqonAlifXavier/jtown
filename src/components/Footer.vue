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
          <h4 class="footer-heading">Location &amp; Hours</h4>
          <p class="footer-info">
            Jl. Raya Jatinegara Timur No. 60, RT.11/RW.3,<br />
            Bali Mester, Kec. Jatinegara,<br />
            Kota Jakarta Timur, DKI Jakarta 13310
          </p>
          <p class="footer-hours">Setiap Hari &middot; 10:00 &ndash; 22:00 WIB</p>
          <p class="footer-contact">0851-8327-9695 &middot; info@jtown.id</p>
        </div>

        <!-- Social Column -->
        <div class="footer-col">
          <h4 class="footer-heading">Follow Us</h4>
          <p class="footer-info">Dapatkan info promo dan event terbaru kami.</p>
          <div class="social-links">
            <a
              href="https://www.instagram.com/jtown.mall/"
              target="_blank"
              rel="noopener noreferrer"
              class="social-btn"
              aria-label="Instagram JTown Food & Entertainment Center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
              <span>Facebook</span>
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; {{ currentYear }} JTown Food &amp; Entertainment Center. All rights reserved.</p>
        <p class="footer-bottom-sub">Jatinegara &middot; Jakarta Timur</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--color-dark);
  color: rgba(255, 255, 255, 0.8);
  padding: 4.5rem 0 calc(2rem + env(safe-area-inset-bottom));
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;
  overflow-x: clip;
}

.footer-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 0.85fr) minmax(0, 1.2fr) minmax(0, 1.1fr);
  gap: 2.5rem;
  padding-bottom: 3rem;
}

.footer-brand,
.footer-col {
  min-width: 0;
}

.footer-logo {
  height: 44px;
  width: auto;
  object-fit: contain;
  margin-bottom: 1.15rem;
}

.footer-tagline {
  color: rgba(255, 255, 255, 0.65);
  font-size: 0.9rem;
  line-height: 1.7;
  max-width: 300px;
  margin: 0;
}

.footer-heading {
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #ffffff;
  margin-bottom: 1.15rem;
}

.footer-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.footer-links a {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  color: rgba(255, 255, 255, 0.68);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color var(--transition-fast);
}

.footer-links a:hover {
  color: #34d399;
}

.footer-info {
  color: rgba(255, 255, 255, 0.68);
  font-size: 0.9rem;
  line-height: 1.68;
  margin-bottom: 0.75rem;
}

.footer-hours {
  font-family: var(--font-display);
  font-size: 0.86rem;
  font-weight: 600;
  color: #6ee7b7;
  margin: 0;
}

.footer-contact {
  font-size: 0.84rem;
  color: rgba(255, 255, 255, 0.62);
  margin: 0.45rem 0 0;
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 0.25rem;
}

.social-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.6rem 1.05rem;
  border-radius: var(--radius-full);
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #ffffff;
  text-decoration: none;
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 600;
  transition:
    background-color var(--transition-fast),
    border-color var(--transition-fast),
    transform var(--transition-fast);
}

.social-btn:hover {
  background: var(--color-primary);
  border-color: var(--color-primary);
  transform: translateY(-2px);
}

.footer-bottom {
  padding-top: 1.75rem;
  border-top: 1px solid rgba(255, 255, 255, 0.09);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
}

.footer-bottom p {
  color: rgba(255, 255, 255, 0.52);
  font-size: 0.84rem;
  margin: 0;
}

.footer-bottom-sub {
  font-family: var(--font-display);
  letter-spacing: 0.04em;
}

@media (max-width: 960px) {
  .footer-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2rem;
  }
}

@media (max-width: 560px) {
  .footer {
    padding: 3.25rem 0 calc(1.75rem + env(safe-area-inset-bottom));
  }

  .footer-links a {
    min-height: 44px;
  }

  .footer-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 2rem;
    padding-bottom: 2.25rem;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.4rem;
  }
}
</style>
