<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  posterSrc: {
    type: String,
    default: '/events/jtown-funrun-presale-2026.webp',
  },
  posterSrcset: {
    type: String,
    default:
      '/events/jtown-funrun-presale-2026-sm.webp 600w, /events/jtown-funrun-presale-2026.webp 1024w',
  },
  registerUrl: {
    type: String,
    default: 'https://fun-run-azure.vercel.app/',
  },
});

const emit = defineEmits(['close']);
const closeBtnRef = ref(null);

const handleClose = () => {
  emit('close');
};

const handleKeydown = (e) => {
  if (e.key === 'Escape' && props.open) {
    handleClose();
  }
};

const lockBodyScroll = (lock) => {
  if (typeof window === 'undefined') return;
  if (lock) {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
  } else {
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  }
};

watch(
  () => props.open,
  async (isOpen) => {
    lockBodyScroll(isOpen);
    if (isOpen) {
      await nextTick();
      closeBtnRef.value?.focus();
    }
  },
  { immediate: true }
);

onMounted(() => {
  window.addEventListener('keydown', handleKeydown);
});

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown);
  lockBodyScroll(false);
});
</script>

<template>
  <Teleport to="body">
    <Transition name="funrun-modal">
      <div
        v-if="open"
        class="funrun-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="JTown Fun Run Presale Ticket"
        @click.self="handleClose"
      >
        <div class="funrun-dialog">
          <button
            ref="closeBtnRef"
            type="button"
            class="funrun-close"
            aria-label="Tutup pop-up Fun Run"
            @click="handleClose"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>

          <div class="funrun-poster-wrap">
            <img
              :src="posterSrc"
              :srcset="posterSrcset"
              sizes="(max-width: 768px) 94vw, 740px"
              width="1024"
              height="576"
              alt="JTown Fun Run Presale Ticket 5K & 1K Kids Run — 14-26 Desember 2026"
              class="funrun-poster"
              decoding="async"
            />
          </div>

          <div class="funrun-footer">
            <div class="funrun-info">
              <span class="funrun-kicker">Presale 14–26 Desember 2026</span>
              <strong class="funrun-heading">JTown Fun Run &middot; 5K &amp; 1K Kids Run</strong>
            </div>

            <div class="funrun-actions">
              <a
                :href="registerUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary funrun-register-btn"
              >
                <span>Daftar Sekarang</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
              <button type="button" class="funrun-dismiss-btn" @click="handleClose">
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.funrun-overlay {
  position: fixed;
  inset: 0;
  z-index: 2200;
  background: rgba(10, 18, 16, 0.82);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(1rem + env(safe-area-inset-top)) 1rem calc(1rem + env(safe-area-inset-bottom));
  overscroll-behavior: contain;
}

.funrun-dialog {
  position: relative;
  width: min(740px, 100%);
  max-height: 92vh;
  max-height: 92dvh;
  background: #111b18;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: var(--radius-xl);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.55);
}

.funrun-close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 3;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.24);
  background: rgba(10, 18, 16, 0.78);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.funrun-close:hover {
  background: rgba(10, 18, 16, 0.96);
  border-color: rgba(255, 255, 255, 0.48);
}

.funrun-poster-wrap {
  width: 100%;
  background: #0a110f;
  overflow: hidden;
  line-height: 0;
}

.funrun-poster {
  width: 100%;
  height: auto;
  max-height: 66vh;
  max-height: 66dvh;
  object-fit: contain;
  display: block;
}

.funrun-footer {
  padding: 1.1rem 1.35rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  background: #111b18;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.funrun-info {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}

.funrun-kicker {
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #34d399;
}

.funrun-heading {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.3;
}

.funrun-actions {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-shrink: 0;
}

.funrun-register-btn {
  min-height: 44px;
  padding: 0.72rem 1.35rem;
  font-size: 0.9rem;
}

.funrun-dismiss-btn {
  min-height: 44px;
  padding: 0.72rem 1.05rem;
  border-radius: var(--radius-full);
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.86);
  font-family: var(--font-display);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color var(--transition-fast), color var(--transition-fast);
}

.funrun-dismiss-btn:hover {
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
}

/* Modal transitions */
.funrun-modal-enter-active,
.funrun-modal-leave-active {
  transition: opacity 0.24s ease;
}

.funrun-modal-enter-active .funrun-dialog,
.funrun-modal-leave-active .funrun-dialog {
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.24s ease;
}

.funrun-modal-enter-from,
.funrun-modal-leave-to {
  opacity: 0;
}

.funrun-modal-enter-from .funrun-dialog,
.funrun-modal-leave-to .funrun-dialog {
  transform: scale(0.96) translateY(10px);
  opacity: 0;
}

@media (max-width: 640px) {
  .funrun-overlay {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: rgba(10, 18, 16, 0.88);
  }

  .funrun-dialog {
    border-radius: var(--radius-lg);
    box-shadow: 0 18px 40px rgba(0, 0, 0, 0.48);
  }

  .funrun-footer {
    flex-direction: column;
    align-items: stretch;
    padding: 1rem;
    gap: 0.85rem;
  }

  .funrun-heading {
    font-size: 0.94rem;
  }

  .funrun-actions {
    display: grid;
    grid-template-columns: 1fr auto;
    width: 100%;
  }

  .funrun-register-btn {
    width: 100%;
    padding: 0.72rem 1rem;
    font-size: 0.86rem;
  }
}
</style>
