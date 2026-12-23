<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import ChristmasDecor from './ChristmasDecor.vue';
import { getJakartaDateParts, useChristmasSeason } from '../utils/season';

const { isChristmas } = useChristmasSeason();
const nowMs = ref(Date.now());
let timer = null;

const pad2 = (n) => String(Math.max(0, Math.floor(n))).padStart(2, '0');

const countdownState = computed(() => {
  const current = new Date(nowMs.value);
  const { year, month, day } = getJakartaDateParts(current);

  if (month !== 12) {
    return null;
  }

  // 25 Desember WIB: tampilkan ucapan Hari Natal
  if (day === 25) {
    return {
      mode: 'christmas-day',
      label: 'Merry Christmas',
      sublabel: `25 Desember ${year}`,
    };
  }

  // 1–24 Desember WIB: hitung mundur ke Hari Natal (25 Des 00:00 WIB = 24 Des 17:00 UTC)
  // 26–31 Desember WIB: hitung mundur ke Tahun Baru (1 Jan 00:00 WIB = 31 Des 17:00 UTC)
  const isBeforeChristmas = day < 25;
  const targetUtcMs = isBeforeChristmas
    ? Date.UTC(year, 11, 24, 17, 0, 0)
    : Date.UTC(year, 11, 31, 17, 0, 0);

  const diffMs = Math.max(0, targetUtcMs - nowMs.value);
  const totalMinutes = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  return {
    mode: 'countdown',
    label: isBeforeChristmas ? 'Christmas Event' : `New Year ${year + 1}`,
    days: pad2(days),
    hours: pad2(hours),
    minutes: pad2(minutes),
  };
});

onMounted(() => {
  timer = window.setInterval(() => {
    nowMs.value = Date.now();
  }, 30000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<template>
  <div v-if="isChristmas && countdownState" class="xmas-countdown">
    <div class="countdown-heading">
      <ChristmasDecor variant="santa-hat" class="countdown-hat" />
      <span class="countdown-title">{{ countdownState.label }}</span>
    </div>

    <div v-if="countdownState.mode === 'countdown'" class="countdown-boxes" aria-live="off">
      <div class="countdown-unit">
        <div class="countdown-tile">{{ countdownState.days }}</div>
        <span class="countdown-caption">Days</span>
      </div>
      <div class="countdown-unit">
        <div class="countdown-tile">{{ countdownState.hours }}</div>
        <span class="countdown-caption">Hours</span>
      </div>
      <div class="countdown-unit">
        <div class="countdown-tile">{{ countdownState.minutes }}</div>
        <span class="countdown-caption">Minutes</span>
      </div>
    </div>

    <div v-else class="countdown-celebrate">
      <span class="celebrate-pill">{{ countdownState.sublabel }}</span>
    </div>
  </div>
</template>

<style scoped>
.xmas-countdown {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.countdown-heading {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding-left: 10px;
}

.countdown-hat {
  position: absolute;
  top: -14px;
  left: -8px;
  width: 28px;
}

.countdown-title {
  font-family: var(--font-display);
  font-size: 0.9375rem;
  font-weight: 600;
  color: #ffffff;
  letter-spacing: -0.01em;
}

.countdown-boxes {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.countdown-unit {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.countdown-tile {
  width: 52px;
  height: 52px;
  border-radius: var(--radius-md);
  background: linear-gradient(180deg, #10a36c 0%, #097c52 100%);
  border: 1px solid rgba(255, 255, 255, 0.22);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.25),
    0 6px 14px rgba(0, 0, 0, 0.22);
  color: #ffffff;
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  display: flex;
  align-items: center;
  justify-content: center;
}

.countdown-caption {
  font-size: 0.72rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.78);
}

.countdown-celebrate {
  display: flex;
  align-items: center;
  justify-content: center;
}

.celebrate-pill {
  padding: 10px 18px;
  border-radius: var(--radius-sm);
  background: linear-gradient(180deg, #10a36c 0%, #097c52 100%);
  border: 1px solid rgba(231, 203, 143, 0.45);
  color: #fffdf5;
  font-family: var(--font-display);
  font-size: 0.875rem;
  font-weight: 600;
}

@media (max-width: 640px) {
  .countdown-tile {
    width: 46px;
    height: 46px;
    font-size: 1.125rem;
  }
}
</style>
