<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import ChristmasDecor from './ChristmasDecor.vue';
import { useChristmasSeason } from '../utils/season';

const { isChristmas } = useChristmasSeason();

const router = useRouter();
const route = useRoute();
const isMenuOpen = ref(false);
const isScrolled = ref(false);
const activeSection = ref('home');

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'promotions', label: 'Promotions' },
  { id: 'events', label: 'Events' },
  { id: 'features', label: 'Facilities' },
  { id: 'stores', label: 'Tenants' },
  { id: 'contact', label: 'Visit Us' },
];

const isHomeRoute = computed(() => route.path === '/');
const useLightSurface = computed(() => isScrolled.value || !isHomeRoute.value || isMenuOpen.value);

let scrollRafId = 0;

const updateScrollState = () => {
  scrollRafId = 0;
  isScrolled.value = window.scrollY > 40;

  if (!isHomeRoute.value) {
    activeSection.value = '';
    return;
  }

  let current = 'home';
  for (const item of navItems) {
    const element = document.getElementById(item.id);
    if (element) {
      const rect = element.getBoundingClientRect();
      if (rect.top <= 180 && rect.bottom >= 180) {
        current = item.id;
        break;
      }
    }
  }
  activeSection.value = current;
};

const handleScroll = () => {
  if (scrollRafId) return;
  scrollRafId = requestAnimationFrame(updateScrollState);
};

const handleKeydown = (e) => {
  if (e.key === 'Escape' && isMenuOpen.value) {
    isMenuOpen.value = false;
  }
};

watch(isMenuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : '';
});

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('keydown', handleKeydown);
  handleScroll();
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('keydown', handleKeydown);
  if (scrollRafId) cancelAnimationFrame(scrollRafId);
  document.body.style.overflow = '';
});

const scrollToSection = (sectionId) => {
  isMenuOpen.value = false;
  if (!isHomeRoute.value) {
    router.push('/').then(() => {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
    });
  } else {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
};

const goHome = () => {
  isMenuOpen.value = false;
  if (isHomeRoute.value) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    router.push('/');
  }
};
</script>

<template>
  <div class="navbar-root">
    <header class="navbar" :class="{ 'navbar--solid': useLightSurface, 'navbar--christmas': isChristmas }">
      <div class="container">
        <div class="nav-content">
          <button type="button" class="logo-btn" @click="goHome" aria-label="JTown Food & Entertainment Center Home">
            <img
              :src="useLightSurface ? '/logo/JTOWN Black no Background.webp' : '/logo/JTOWN White no Background.webp'"
              alt="JTown Food & Entertainment Center Logo"
              class="logo-image"
              fetchpriority="high"
              decoding="async"
              width="98"
              height="44"
            />
          </button>

          <nav class="nav-desktop" aria-label="Primary navigation">
            <a
              v-for="item in navItems"
              :key="item.id"
              :href="`#${item.id}`"
              class="nav-link"
              :class="{ active: activeSection === item.id }"
              @click.prevent="scrollToSection(item.id)"
            >
              {{ item.label }}
            </a>
          </nav>

          <div class="nav-actions">
            <div class="nav-cta-wrap">
              <div v-if="isChristmas" class="nav-cta-santa" aria-hidden="true">
                <ChristmasDecor variant="peeking-santa" />
              </div>
              <a
                href="https://maps.app.goo.gl/PyCVesoXC7FBJF5N8"
                target="_blank"
                rel="noopener noreferrer"
                class="nav-cta"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Directions</span>
              </a>
            </div>

            <button
              type="button"
              class="menu-toggle"
              :class="{ 'is-open': isMenuOpen }"
              :aria-expanded="isMenuOpen"
              aria-label="Toggle navigation menu"
              @click="isMenuOpen = !isMenuOpen"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Mobile Backdrop (sibling outside header so backdrop-filter never clips fixed height) -->
    <div
      class="mobile-backdrop"
      :class="{ active: isMenuOpen }"
      @click="isMenuOpen = false"
      aria-hidden="true"
    ></div>

    <!-- Mobile Drawer -->
    <nav class="mobile-drawer" :class="{ active: isMenuOpen }" aria-label="Mobile navigation">
      <div class="mobile-drawer-links">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          class="mobile-link"
          :class="{ active: activeSection === item.id }"
          @click.prevent="scrollToSection(item.id)"
        >
          <span>{{ item.label }}</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </a>
      </div>

      <div class="mobile-drawer-footer">
        <a
          href="https://maps.app.goo.gl/PyCVesoXC7FBJF5N8"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary mobile-cta"
          @click="isMenuOpen = false"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          <span>Get Directions</span>
        </a>
        <p class="mobile-hours">Buka setiap hari, 10:00–22:00 WIB</p>
      </div>
    </nav>
  </div>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: calc(16px + env(safe-area-inset-top)) 0 16px;
  background: rgba(17, 25, 23, 0.72);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  transition:
    background-color var(--transition-base),
    padding var(--transition-base),
    border-color var(--transition-base),
    box-shadow var(--transition-base);
}

.navbar--solid {
  padding: calc(12px + env(safe-area-inset-top)) 0 12px;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
  box-shadow: var(--shadow-xs);
}

.navbar.navbar--christmas .nav-link.active {
  background: rgba(231, 203, 143, 0.16);
  color: #f6e7c4;
}

.navbar.navbar--christmas.navbar--solid .nav-link.active {
  color: var(--season-crimson);
  background: var(--season-crimson-soft);
}

.nav-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}

.logo-btn {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: opacity var(--transition-fast);
  z-index: 1002;
}

.logo-btn:hover {
  opacity: 0.85;
}

.logo-image {
  height: 40px;
  width: auto;
  object-fit: contain;
}

.nav-desktop {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  font-family: var(--font-family);
  font-size: 0.875rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.82);
  text-decoration: none;
  height: 36px;
  padding: 0 12px;
  display: inline-flex;
  align-items: center;
  border-radius: var(--radius-sm);
  transition:
    color var(--transition-fast),
    background-color var(--transition-fast);
}

.nav-link:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
}

.nav-link.active {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.14);
}

.navbar--solid .nav-link {
  color: var(--color-text-secondary);
}

.navbar--solid .nav-link:hover {
  color: var(--color-text);
  background: var(--color-surface-muted);
}

.navbar--solid .nav-link.active {
  color: var(--color-primary);
  background: var(--color-primary-soft);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  z-index: 1002;
}

.nav-cta-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.nav-cta-santa {
  position: absolute;
  top: -17px;
  right: 12px;
  width: 36px;
  pointer-events: none;
  z-index: 2;
}

.nav-cta-santa :deep(svg) {
  width: 100%;
  height: auto;
}

.navbar--solid .nav-cta-santa {
  top: -13px;
  width: 30px;
}

.nav-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 16px;
  border-radius: var(--radius-sm);
  font-family: var(--font-family);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  color: #ffffff;
  background: var(--color-primary);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
  transition:
    background-color var(--transition-fast),
    transform var(--transition-fast);
}

.nav-cta:hover {
  background: var(--color-primary-hover);
}

.nav-cta:active {
  transform: scale(0.98);
}

.menu-toggle {
  display: none;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(255, 255, 255, 0.08);
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 5px;
  cursor: pointer;
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.navbar--solid .menu-toggle {
  border-color: var(--color-border-strong);
  background: var(--color-surface-muted);
}

.menu-toggle span {
  width: 18px;
  height: 1.5px;
  background: #ffffff;
  border-radius: 2px;
  transition: transform 220ms var(--ease-out), opacity 160ms var(--ease-out);
}

.navbar--solid .menu-toggle span {
  background: var(--color-text);
}

.menu-toggle.is-open span:nth-child(1) {
  transform: translateY(6.5px) rotate(45deg);
}

.menu-toggle.is-open span:nth-child(2) {
  opacity: 0;
}

.menu-toggle.is-open span:nth-child(3) {
  transform: translateY(-6.5px) rotate(-45deg);
}

/* Mobile Backdrop & Drawer */
.mobile-backdrop {
  display: none;
}

.mobile-drawer {
  display: none;
}

@media (max-width: 960px) {
  .nav-desktop {
    display: none;
  }

  .nav-cta-wrap,
  .nav-cta {
    display: none;
  }

  .menu-toggle {
    display: flex;
  }

  .navbar {
    padding: calc(12px + env(safe-area-inset-top)) 0 12px;
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: rgba(17, 25, 23, 0.92);
  }

  .navbar--solid {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: rgba(255, 255, 255, 0.98);
  }

  .mobile-backdrop {
    display: block;
    position: fixed;
    inset: 0;
    background: rgba(17, 25, 23, 0.56);
    opacity: 0;
    pointer-events: none;
    transition: opacity 200ms var(--ease-out);
    z-index: 998;
  }

  .mobile-backdrop.active {
    opacity: 1;
    pointer-events: auto;
  }

  .mobile-drawer {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: fixed;
    top: 0;
    right: 0;
    width: min(304px, 84vw);
    height: 100vh;
    height: 100dvh;
    background: #ffffff;
    padding: calc(80px + env(safe-area-inset-top)) 16px calc(24px + env(safe-area-inset-bottom));
    overflow-y: auto;
    overscroll-behavior: contain;
    border-left: 1px solid var(--color-border);
    box-shadow: -8px 0 32px rgba(17, 25, 23, 0.12);
    transform: translateX(100%);
    visibility: hidden;
    pointer-events: none;
    transition: transform 260ms var(--ease-out), visibility 260ms;
    z-index: 999;
  }

  .mobile-drawer.active {
    transform: translateX(0);
    visibility: visible;
    pointer-events: auto;
  }

  .mobile-drawer-links {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .mobile-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 44px;
    padding: 0 12px;
    border-radius: var(--radius-sm);
    font-family: var(--font-family);
    font-size: 0.9375rem;
    font-weight: 500;
    color: var(--color-text);
    text-decoration: none;
    transition: background-color var(--transition-fast), color var(--transition-fast);
  }

  .mobile-link:active {
    background: var(--color-surface-muted);
  }

  .mobile-link:hover,
  .mobile-link.active {
    background: var(--color-primary-soft);
    color: var(--color-primary);
  }

  .mobile-drawer-footer {
    border-top: 1px solid var(--color-border);
    padding-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .mobile-cta {
    width: 100%;
  }

  .mobile-hours {
    text-align: center;
    font-size: 0.8125rem;
    font-variant-numeric: tabular-nums;
    color: var(--color-text-muted);
    margin: 0;
  }
}

@media (max-width: 480px) {
  .logo-image {
    height: 36px;
  }
}
</style>
