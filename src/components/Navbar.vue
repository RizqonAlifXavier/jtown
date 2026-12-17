<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';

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
    <header class="navbar" :class="{ 'navbar--solid': useLightSurface }">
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
            <a
              href="https://maps.app.goo.gl/PyCVesoXC7FBJF5N8"
              target="_blank"
              rel="noopener noreferrer"
              class="nav-cta"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
              <span>Directions</span>
            </a>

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
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
          <span>Get Directions</span>
        </a>
        <p class="mobile-hours">Open Daily &middot; 10:00 &ndash; 22:00 WIB</p>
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
  padding: calc(1.05rem + env(safe-area-inset-top)) 0 1.05rem;
  background: linear-gradient(180deg, rgba(10, 18, 16, 0.72) 0%, rgba(10, 18, 16, 0.15) 100%);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition:
    background-color var(--transition-base),
    padding var(--transition-base),
    border-color var(--transition-base),
    box-shadow var(--transition-base);
}

.navbar--solid {
  padding: calc(0.75rem + env(safe-area-inset-top)) 0 0.75rem;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--color-border);
  box-shadow: 0 4px 24px rgba(14, 23, 21, 0.06);
}

.nav-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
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
  height: 44px;
  width: auto;
  object-fit: contain;
}

.nav-desktop {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.nav-link {
  font-family: var(--font-display);
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.86);
  text-decoration: none;
  padding: 0.5rem 0.9rem;
  border-radius: var(--radius-full);
  transition:
    color var(--transition-fast),
    background-color var(--transition-fast);
}

.nav-link:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.12);
}

.nav-link.active {
  color: #ffffff;
  background: rgba(16, 185, 129, 0.28);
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
  gap: 0.75rem;
  z-index: 1002;
}

.nav-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.6rem 1.15rem;
  border-radius: var(--radius-full);
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  color: #ffffff;
  background: var(--color-primary);
  border: 1px solid rgba(255, 255, 255, 0.14);
  transition:
    background-color var(--transition-fast),
    transform var(--transition-fast),
    box-shadow var(--transition-fast);
}

.nav-cta:hover {
  background: var(--color-primary-hover);
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(5, 150, 105, 0.35);
}

.menu-toggle {
  display: none;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.22);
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
  width: 20px;
  height: 2px;
  background: #ffffff;
  border-radius: 2px;
  transition: transform 0.25s var(--ease-out), opacity 0.2s ease;
}

.navbar--solid .menu-toggle span {
  background: var(--color-text);
}

.menu-toggle.is-open span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.menu-toggle.is-open span:nth-child(2) {
  opacity: 0;
}

.menu-toggle.is-open span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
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

  .nav-cta {
    display: none;
  }

  .menu-toggle {
    display: flex;
  }

  .navbar {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: rgba(10, 18, 16, 0.84);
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
    background: rgba(14, 23, 21, 0.62);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.24s ease;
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
    width: min(320px, 86vw);
    height: 100vh;
    height: 100dvh;
    background: #ffffff;
    padding: calc(5.5rem + env(safe-area-inset-top)) 1.25rem calc(1.75rem + env(safe-area-inset-bottom));
    overflow-y: auto;
    overscroll-behavior: contain;
    box-shadow: -12px 0 40px rgba(14, 23, 21, 0.16);
    transform: translateX(100%);
    visibility: hidden;
    pointer-events: none;
    transition: transform 0.32s var(--ease-out), visibility 0.32s;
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
    gap: 0.35rem;
  }

  .mobile-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 48px;
    padding: 0.85rem 1rem;
    border-radius: var(--radius-md);
    font-family: var(--font-display);
    font-size: 1rem;
    font-weight: 600;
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
    padding-top: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  .mobile-cta {
    width: 100%;
  }

  .mobile-hours {
    text-align: center;
    font-size: 0.8rem;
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
