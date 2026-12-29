<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue';
import ChristmasDecor from './ChristmasDecor.vue';
import { useChristmasSeason } from '../utils/season';

const { isChristmas } = useChristmasSeason();

const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  posterSrc: {
    type: String,
    default: '/events/jtown-funrun-newyear-sale-2026.webp',
  },
  posterSrcset: {
    type: String,
    default:
      '/events/jtown-funrun-newyear-sale-2026-sm.webp 520w, /events/jtown-funrun-newyear-sale-2026.webp 642w',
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
        aria-label="JTown Fun Run New Year Sale"
        @click.self="handleClose"
      >
        <div class="funrun-dialog" :class="{ 'funrun-dialog--christmas': isChristmas }">
          <button
            ref="closeBtnRef"
            type="button"
            class="funrun-close"
            aria-label="Tutup pop-up Fun Run"
            @click="handleClose"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>

          <div class="funrun-poster-wrap">
            <img
              :src="posterSrc"
              :srcset="posterSrcset"
              sizes="(max-width: 768px) 94vw, 460px"
              width="642"
              height="801"
              alt="JTown Fun Run New Year Sale 5K & 1K Kids Run — 29–31 Desember 2026"
              class="funrun-poster"
              decoding="async"
            />
          </div>

          <div class="funrun-footer">
            <div class="funrun-info-wrap">
              <div v-if="isChristmas" class="funrun-ornament" aria-hidden="true">
                <ChristmasDecor variant="bell-3d" />
              </div>
              <div class="funrun-info">
                <span class="funrun-kicker">New Year Sale 29–31 Desember 2026</span>
                <strong class="funrun-heading">JTown Fun Run — 5K &amp; 1K Kids Run</strong>
              </div>
            </div>

            <div class="funrun-actions">
              <a
                :href="registerUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary funrun-register-btn"
              >
                <span>Daftar Sekarang</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
  background: rgba(12, 19, 17, 0.78);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: calc(16px + env(safe-area-inset-top)) 16px calc(16px + env(safe-area-inset-bottom));
  overscroll-behavior: contain;
}

.funrun-dialog {
  position: relative;
  width: min(460px, 100%);
  max-height: 94vh;
  max-height: 94dvh;
  background: #141d1a;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--radius-xl);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5);
}

.funrun-dialog--christmas {
  background: var(--color-dark);
  border-color: rgba(231, 203, 143, 0.34);
}

.funrun-close {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 3;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.18);
  background: rgba(17, 25, 23, 0.84);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color var(--transition-fast), border-color var(--transition-fast);
}

.funrun-close:hover {
  background: rgba(17, 25, 23, 0.98);
  border-color: rgba(255, 255, 255, 0.36);
}

.funrun-poster-wrap {
  width: 100%;
  background: #0d1412;
  overflow: hidden;
  line-height: 0;
  display: flex;
  justify-content: center;
}

.funrun-poster {
  width: 100%;
  height: auto;
  max-height: 74vh;
  max-height: 74dvh;
  object-fit: contain;
  display: block;
}

.funrun-footer {
  padding: 14px 18px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
  background: #141d1a;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.funrun-info-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.funrun-ornament {
  width: 36px;
  flex-shrink: 0;
  line-height: 0;
}

.funrun-ornament :deep(svg) {
  width: 100%;
  height: auto;
}

.funrun-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.funrun-kicker {
  font-family: var(--font-family);
  font-size: 0.75rem;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: rgba(255, 255, 255, 0.68);
}

.funrun-heading {
  font-family: var(--font-display);
  font-size: 0.9375rem;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.3;
}

.funrun-actions {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 8px;
  width: 100%;
}

.funrun-register-btn {
  width: 100%;
  min-height: 40px;
  padding: 0 16px;
  font-size: 0.875rem;
}

.funrun-dismiss-btn {
  min-height: 40px;
  padding: 0 16px;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.84);
  font-family: var(--font-family);
  font-size: 0.875rem;
  font-weight: 500;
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
  transition: opacity 200ms var(--ease-out);
}

.funrun-modal-enter-active .funrun-dialog,
.funrun-modal-leave-active .funrun-dialog {
  transition: transform 220ms var(--ease-out), opacity 200ms var(--ease-out);
}

.funrun-modal-enter-from,
.funrun-modal-leave-to {
  opacity: 0;
}

.funrun-modal-enter-from .funrun-dialog,
.funrun-modal-leave-to .funrun-dialog {
  transform: translateY(8px);
  opacity: 0;
}

@media (max-width: 640px) {
  .funrun-overlay {
    backdrop-filter: none;
    -webkit-backdrop-filter: none;
    background: rgba(12, 19, 17, 0.88);
  }

  .funrun-dialog {
    border-radius: var(--radius-lg);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
  }

  .funrun-footer {
    flex-direction: column;
    align-items: stretch;
    padding: 16px;
    gap: 12px;
  }

  .funrun-heading {
    font-size: 0.9375rem;
  }

  .funrun-actions {
    display: grid;
    grid-template-columns: 1fr auto;
    width: 100%;
  }

  .funrun-register-btn {
    width: 100%;
    min-height: 44px;
    padding: 0 16px;
    font-size: 0.875rem;
  }

  .funrun-dismiss-btn {
    min-height: 44px;
  }
}
</style>
