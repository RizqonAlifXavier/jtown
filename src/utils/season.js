import { ref } from 'vue';

/**
 * Mengambil bulan & tanggal saat ini berdasarkan zona waktu WIB (Asia/Jakarta, UTC+7)
 * agar jadwal aktivasi & penonaktifan tema Natal konsisten di seluruh perangkat pengunjung.
 */
export function getJakartaDateParts(date = new Date()) {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Jakarta',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const parts = formatter.formatToParts(date);
    const map = {};
    for (const part of parts) {
      map[part.type] = part.value;
    }
    return {
      year: Number(map.year),
      month: Number(map.month),
      day: Number(map.day),
    };
  } catch {
    // Fallback manual UTC+7 jika browser lama tidak mendukung opsi timeZone
    const utcMs = date.getTime() + date.getTimezoneOffset() * 60000;
    const wib = new Date(utcMs + 7 * 3600000);
    return {
      year: wib.getFullYear(),
      month: wib.getMonth() + 1,
      day: wib.getDate(),
    };
  }
}

/**
 * Tema Natal aktif sepanjang bulan Desember (1–31 Desember WIB)
 * dan otomatis hilang tepat mulai 1 Januari pukul 00:00 WIB.
 */
export function isChristmasSeason(date = new Date()) {
  const { month } = getJakartaDateParts(date);
  return month === 12;
}

const christmasActive = ref(false);
let midnightTimer = null;

function applySeasonAttribute(active) {
  if (typeof document === 'undefined') return;
  if (active) {
    document.documentElement.setAttribute('data-season', 'christmas');
  } else {
    document.documentElement.removeAttribute('data-season');
  }
}

function scheduleNextCutoffCheck() {
  if (typeof window === 'undefined') return;
  if (midnightTimer) {
    clearTimeout(midnightTimer);
    midnightTimer = null;
  }

  // Jadwalkan pengecekan ulang otomatis tepat pada pergantian 1 Januari 00:00 WIB
  // jika halaman sedang dibuka pada 31 Desember.
  const now = new Date();
  const { year, month, day } = getJakartaDateParts(now);
  if (month === 12 && day === 31) {
    const jan1WibUtcMs = Date.UTC(year, 11, 31, 17, 0, 1); // 1 Jan 00:00:01 WIB = 31 Des 17:00:01 UTC
    const delay = jan1WibUtcMs - now.getTime();
    if (delay > 0 && delay <= 25 * 3600 * 1000) {
      midnightTimer = window.setTimeout(() => {
        syncChristmasSeason();
      }, delay);
    }
  }
}

export function syncChristmasSeason(date = new Date()) {
  const active = isChristmasSeason(date);
  christmasActive.value = active;
  applySeasonAttribute(active);
  if (active) {
    scheduleNextCutoffCheck();
  }
  return active;
}

export function useChristmasSeason() {
  return {
    isChristmas: christmasActive,
  };
}
