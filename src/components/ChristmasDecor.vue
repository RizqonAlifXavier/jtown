<script>
let nextDecorUid = 0;
</script>

<script setup>
import { useChristmasSeason } from '../utils/season';

defineOptions({ name: 'ChristmasDecor' });

defineProps({
  variant: {
    type: String,
    default: 'section-divider',
    // 'top-icicles' | 'string-lights' | 'peeking-santa' | 'santa-wave-3d' | 'santa-hat'
    // | 'tree-3d' | 'snowman-3d' | 'gift-left' | 'gift-right' | 'wreath-3d' | 'bell-3d'
    // | 'candy-cane-3d' | 'bauble-cluster-left' | 'bauble-cluster-right'
    // | 'star-ornament-3d' | 'stocking-3d' | 'gingerbread-3d' | 'snowflake-ornament-3d'
    // | 'pine-corner-left' | 'pine-corner-right'
    // | 'hero-snow-bank' | 'section-divider' | 'footer-snow'
  },
});

const { isChristmas } = useChristmasSeason();

// Unique ID prefix per instance so display:none responsive copies never break SVG url(#id) gradients
const uid = `xd${++nextDecorUid}`;
const gid = (name) => `${uid}-${name}`;
const gurl = (name) => `url(#${uid}-${name})`;
</script>

<template>
  <!-- 1. Top Snow Icicles (Left & Right corners) -->
  <div v-if="isChristmas && variant === 'top-icicles'" v-bind="$attrs" class="xmas-top-icicles" aria-hidden="true">
    <svg class="icicle-svg icicle-svg--left" viewBox="0 0 280 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient :id="gid('icicleGradL')" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="72%" stop-color="#eef4f2" />
          <stop offset="100%" stop-color="#d2e2dc" stop-opacity="0.9" />
        </linearGradient>
      </defs>
      <path
        d="M0 0 H272 C258 0 250 11 240 11 C231 11 226 4 218 4 C208 4 204 20 194 20 C185 20 181 7 170 7 C159 7 154 27 142 27 C131 27 126 10 114 10 C104 10 100 18 90 18 C80 18 75 6 62 6 C49 6 44 34 32 34 C21 34 17 12 8 12 C3 12 0 8 0 0 Z"
        :fill="gurl('icicleGradL')"
      />
    </svg>
    <svg class="icicle-svg icicle-svg--right" viewBox="0 0 280 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient :id="gid('icicleGradR')" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="72%" stop-color="#eef4f2" />
          <stop offset="100%" stop-color="#d2e2dc" stop-opacity="0.9" />
        </linearGradient>
      </defs>
      <path
        d="M280 0 H8 C22 0 30 11 40 11 C49 11 54 4 62 4 C72 4 76 20 86 20 C95 20 99 7 110 7 C121 7 126 27 138 27 C149 27 154 10 166 10 C176 10 180 18 190 18 C200 18 205 6 218 6 C231 6 236 34 248 34 C259 34 263 12 272 12 C277 12 280 8 280 0 Z"
        :fill="gurl('icicleGradR')"
      />
    </svg>
  </div>

  <!-- 2. Dangling Christmas Fairy String Lights (lampu hias pohon natal menjuntai — zero clip, clear outer corners) -->
  <div v-else-if="isChristmas && variant === 'string-lights'" v-bind="$attrs" class="xmas-string-lights" aria-hidden="true">
    <svg
      class="string-lights-svg"
      viewBox="0 0 1600 64"
      preserveAspectRatio="xMidYMin slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient :id="gid('bulbWarm')" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#fffef0" />
          <stop offset="55%" stop-color="#fde047" />
          <stop offset="100%" stop-color="#d97706" />
        </radialGradient>
        <radialGradient :id="gid('bulbRed')" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#ffd4d4" />
          <stop offset="55%" stop-color="#ef4444" />
          <stop offset="100%" stop-color="#991b1b" />
        </radialGradient>
        <radialGradient :id="gid('bulbGreen')" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#d1fae5" />
          <stop offset="55%" stop-color="#34d399" />
          <stop offset="100%" stop-color="#047857" />
        </radialGradient>
        <radialGradient :id="gid('bulbCream')" cx="45%" cy="35%" r="65%">
          <stop offset="0%" stop-color="#ffffff" />
          <stop offset="60%" stop-color="#fef3c7" />
          <stop offset="100%" stop-color="#e5b85c" />
        </radialGradient>
        <radialGradient :id="gid('haloGold')" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#fde047" stop-opacity="0.52" />
          <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
        </radialGradient>
        <radialGradient :id="gid('haloRed')" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#f87171" stop-opacity="0.48" />
          <stop offset="100%" stop-color="#f87171" stop-opacity="0" />
        </radialGradient>
        <radialGradient :id="gid('haloGreen')" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#34d399" stop-opacity="0.44" />
          <stop offset="100%" stop-color="#34d399" stop-opacity="0" />
        </radialGradient>
      </defs>

      <!-- Draped Dark Cord Swags (5 graceful scallops across 1600px, outer ends kept bulb-free for corner baubles) -->
      <path
        d="M0 4 Q160 32 320 5 Q480 32 640 5 Q800 32 960 5 Q1120 32 1280 5 Q1440 32 1600 4"
        stroke="#0b1f17"
        stroke-width="2.4"
        stroke-linecap="round"
        fill="none"
      />
      <path
        d="M0 4 Q160 32 320 5 Q480 32 640 5 Q800 32 960 5 Q1120 32 1280 5 Q1440 32 1600 4"
        stroke="#4b6b5d"
        stroke-opacity="0.55"
        stroke-width="1"
        stroke-linecap="round"
        fill="none"
      />

      <!-- Swag 1 (0..320 — left margin 0..145 kept open for corner bauble cluster) -->
      <g class="bulb-group bulb-twinkle-a" transform="translate(156 18) rotate(2)">
        <circle cx="0" cy="14" r="14" :fill="gurl('haloRed')" />
        <rect x="-2.5" y="0" width="5" height="5" rx="1.2" fill="#183d2d" />
        <path d="M-4.2 5 C-5.5 11 -3 18 0 20 C3 18 5.5 11 4.2 5 Z" :fill="gurl('bulbRed')" />
      </g>
      <g class="bulb-group bulb-twinkle-b" transform="translate(244 15) rotate(-8)">
        <circle cx="0" cy="14" r="14" :fill="gurl('haloGold')" />
        <rect x="-2.5" y="0" width="5" height="5" rx="1.2" fill="#183d2d" />
        <path d="M-4.2 5 C-5.5 11 -3 18 0 20 C3 18 5.5 11 4.2 5 Z" :fill="gurl('bulbWarm')" />
      </g>

      <!-- Swag 2 (320..640) -->
      <g class="bulb-group bulb-twinkle-c" transform="translate(390 14) rotate(9)">
        <circle cx="0" cy="14" r="14" :fill="gurl('haloGreen')" />
        <rect x="-2.5" y="0" width="5" height="5" rx="1.2" fill="#183d2d" />
        <path d="M-4.2 5 C-5.5 11 -3 18 0 20 C3 18 5.5 11 4.2 5 Z" :fill="gurl('bulbGreen')" />
      </g>
      <g class="bulb-group bulb-twinkle-a" transform="translate(480 18.5)">
        <circle cx="0" cy="14" r="13" :fill="gurl('haloGold')" />
        <rect x="-2.5" y="0" width="5" height="5" rx="1.2" fill="#183d2d" />
        <path d="M-4.2 5 C-5.5 11 -3 18 0 20 C3 18 5.5 11 4.2 5 Z" :fill="gurl('bulbCream')" />
      </g>
      <g class="bulb-group bulb-twinkle-b" transform="translate(570 14) rotate(-9)">
        <circle cx="0" cy="14" r="14" :fill="gurl('haloRed')" />
        <rect x="-2.5" y="0" width="5" height="5" rx="1.2" fill="#183d2d" />
        <path d="M-4.2 5 C-5.5 11 -3 18 0 20 C3 18 5.5 11 4.2 5 Z" :fill="gurl('bulbRed')" />
      </g>

      <!-- Swag 3 (640..960) -->
      <g class="bulb-group bulb-twinkle-c" transform="translate(710 14) rotate(9)">
        <circle cx="0" cy="14" r="14" :fill="gurl('haloGold')" />
        <rect x="-2.5" y="0" width="5" height="5" rx="1.2" fill="#183d2d" />
        <path d="M-4.2 5 C-5.5 11 -3 18 0 20 C3 18 5.5 11 4.2 5 Z" :fill="gurl('bulbWarm')" />
      </g>
      <g class="bulb-group bulb-twinkle-a" transform="translate(800 18.5)">
        <circle cx="0" cy="14" r="14" :fill="gurl('haloGreen')" />
        <rect x="-2.5" y="0" width="5" height="5" rx="1.2" fill="#183d2d" />
        <path d="M-4.2 5 C-5.5 11 -3 18 0 20 C3 18 5.5 11 4.2 5 Z" :fill="gurl('bulbGreen')" />
      </g>
      <g class="bulb-group bulb-twinkle-b" transform="translate(890 14) rotate(-9)">
        <circle cx="0" cy="14" r="13" :fill="gurl('haloGold')" />
        <rect x="-2.5" y="0" width="5" height="5" rx="1.2" fill="#183d2d" />
        <path d="M-4.2 5 C-5.5 11 -3 18 0 20 C3 18 5.5 11 4.2 5 Z" :fill="gurl('bulbCream')" />
      </g>

      <!-- Swag 4 (960..1280) -->
      <g class="bulb-group bulb-twinkle-c" transform="translate(1030 14) rotate(9)">
        <circle cx="0" cy="14" r="14" :fill="gurl('haloRed')" />
        <rect x="-2.5" y="0" width="5" height="5" rx="1.2" fill="#183d2d" />
        <path d="M-4.2 5 C-5.5 11 -3 18 0 20 C3 18 5.5 11 4.2 5 Z" :fill="gurl('bulbRed')" />
      </g>
      <g class="bulb-group bulb-twinkle-a" transform="translate(1120 18.5)">
        <circle cx="0" cy="14" r="14" :fill="gurl('haloGold')" />
        <rect x="-2.5" y="0" width="5" height="5" rx="1.2" fill="#183d2d" />
        <path d="M-4.2 5 C-5.5 11 -3 18 0 20 C3 18 5.5 11 4.2 5 Z" :fill="gurl('bulbWarm')" />
      </g>
      <g class="bulb-group bulb-twinkle-b" transform="translate(1210 14) rotate(-9)">
        <circle cx="0" cy="14" r="14" :fill="gurl('haloGreen')" />
        <rect x="-2.5" y="0" width="5" height="5" rx="1.2" fill="#183d2d" />
        <path d="M-4.2 5 C-5.5 11 -3 18 0 20 C3 18 5.5 11 4.2 5 Z" :fill="gurl('bulbGreen')" />
      </g>

      <!-- Swag 5 (1280..1600 — right margin 1455..1600 kept open for corner bauble cluster) -->
      <g class="bulb-group bulb-twinkle-c" transform="translate(1356 15) rotate(8)">
        <circle cx="0" cy="14" r="13" :fill="gurl('haloGold')" />
        <rect x="-2.5" y="0" width="5" height="5" rx="1.2" fill="#183d2d" />
        <path d="M-4.2 5 C-5.5 11 -3 18 0 20 C3 18 5.5 11 4.2 5 Z" :fill="gurl('bulbCream')" />
      </g>
      <g class="bulb-group bulb-twinkle-a" transform="translate(1444 18) rotate(-2)">
        <circle cx="0" cy="14" r="14" :fill="gurl('haloRed')" />
        <rect x="-2.5" y="0" width="5" height="5" rx="1.2" fill="#183d2d" />
        <path d="M-4.2 5 C-5.5 11 -3 18 0 20 C3 18 5.5 11 4.2 5 Z" :fill="gurl('bulbRed')" />
      </g>
    </svg>
  </div>

  <!-- 3. Cute 3D-Shaded Peeking Santa (perches on top of Navbar CTA button) -->
  <svg
    v-else-if="isChristmas && variant === 'peeking-santa'"
    v-bind="$attrs"
    class="xmas-peeking-santa"
    viewBox="0 0 88 58"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="gid('sHatRed')" cx="35%" cy="25%" r="75%">
        <stop offset="0%" stop-color="#f24949" />
        <stop offset="60%" stop-color="#c91f26" />
        <stop offset="100%" stop-color="#8c1118" />
      </radialGradient>
      <radialGradient :id="gid('sSkin')" cx="42%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#ffe0c9" />
        <stop offset="70%" stop-color="#f5bfa0" />
        <stop offset="100%" stop-color="#df9b7a" />
      </radialGradient>
      <radialGradient :id="gid('sFur')" cx="40%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="75%" stop-color="#edf2f0" />
        <stop offset="100%" stop-color="#cfdcd8" />
      </radialGradient>
    </defs>
    <path d="M22 24 C24 8 38 3 52 7 C61 9 67 16 70 24 L22 24 Z" :fill="gurl('sHatRed')" />
    <path d="M56 9 C67 10 74 16 75 24 C69 24 63 22 60 18 Z" :fill="gurl('sHatRed')" />
    <circle cx="75" cy="24" r="5.5" :fill="gurl('sFur')" />
    <rect x="20" y="20" width="48" height="9" rx="4.5" :fill="gurl('sFur')" />
    <ellipse cx="44" cy="35" rx="17" ry="13" :fill="gurl('sSkin')" />
    <ellipse cx="33" cy="37.5" rx="3.4" ry="2.2" fill="#f07878" fill-opacity="0.55" />
    <ellipse cx="55" cy="37.5" rx="3.4" ry="2.2" fill="#f07878" fill-opacity="0.55" />
    <path d="M35.5 34.5 Q38 31.8 40.5 34.5" stroke="#2c1d1a" stroke-width="2" stroke-linecap="round" fill="none" />
    <path d="M47.5 34.5 Q50 31.8 52.5 34.5" stroke="#2c1d1a" stroke-width="2" stroke-linecap="round" fill="none" />
    <path
      d="M25 38 C25 49 33 56 44 56 C55 56 63 49 63 38 C59 41 53 42 44 42 C35 42 29 41 25 38 Z"
      :fill="gurl('sFur')"
    />
    <ellipse cx="38.5" cy="41.5" rx="7" ry="3.8" fill="#ffffff" />
    <ellipse cx="49.5" cy="41.5" rx="7" ry="3.8" fill="#ffffff" />
    <circle cx="44" cy="38.5" r="3.4" fill="#eb7c70" />
    <circle cx="43" cy="37.4" r="1.1" fill="#ffd8d0" fill-opacity="0.8" />
    <ellipse cx="17" cy="51" rx="8" ry="5.5" :fill="gurl('sHatRed')" />
    <ellipse cx="23.5" cy="50.5" rx="4" ry="3.8" :fill="gurl('sFur')" />
    <ellipse cx="71" cy="51" rx="8" ry="5.5" :fill="gurl('sHatRed')" />
    <ellipse cx="64.5" cy="50.5" rx="4" ry="3.8" :fill="gurl('sFur')" />
  </svg>

  <!-- 4. Cute Full-Body 3D Waving Santa (Hero snow bank & Events spotlight) -->
  <svg
    v-else-if="isChristmas && variant === 'santa-wave-3d'"
    v-bind="$attrs"
    class="xmas-santa-wave-3d"
    viewBox="0 0 132 152"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="gid('swRed')" cx="35%" cy="28%" r="75%">
        <stop offset="0%" stop-color="#f24949" />
        <stop offset="60%" stop-color="#c91f26" />
        <stop offset="100%" stop-color="#871016" />
      </radialGradient>
      <radialGradient :id="gid('swSkin')" cx="42%" cy="35%" r="68%">
        <stop offset="0%" stop-color="#ffe2cc" />
        <stop offset="72%" stop-color="#f4bca0" />
        <stop offset="100%" stop-color="#dd9978" />
      </radialGradient>
      <radialGradient :id="gid('swWhite')" cx="38%" cy="28%" r="75%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="74%" stop-color="#eef3f1" />
        <stop offset="100%" stop-color="#cad8d3" />
      </radialGradient>
      <linearGradient :id="gid('swGold')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fef08a" />
        <stop offset="55%" stop-color="#eab308" />
        <stop offset="100%" stop-color="#a16207" />
      </linearGradient>
    </defs>
    <!-- Soft shadow -->
    <ellipse cx="66" cy="142" rx="36" ry="7" fill="#062819" fill-opacity="0.34" />
    <!-- Red Gift Sack behind right shoulder -->
    <ellipse cx="95" cy="96" rx="22" ry="26" transform="rotate(14 95 96)" fill="#a8181f" />
    <ellipse cx="93" cy="94" rx="18" ry="22" transform="rotate(14 93 94)" :fill="gurl('swRed')" />
    <!-- Boots -->
    <rect x="44" y="122" width="17" height="19" rx="7" fill="#1e2422" />
    <rect x="71" y="122" width="17" height="19" rx="7" fill="#1e2422" />
    <!-- Waving Left Arm -->
    <path d="M40 86 C24 80 18 68 22 57 C25 49 35 51 37 59 L46 74 Z" :fill="gurl('swRed')" />
    <circle cx="25" cy="54" r="7.5" :fill="gurl('swWhite')" />
    <circle cx="23" cy="49" r="5" :fill="gurl('swRed')" />
    <!-- Right Arm Holding Sack -->
    <path d="M88 86 C100 90 105 100 98 106 C92 110 85 104 82 96 Z" :fill="gurl('swRed')" />
    <circle cx="96" cy="103" r="6" :fill="gurl('swWhite')" />
    <!-- Round Coat Body -->
    <ellipse cx="66" cy="100" rx="31" ry="30" :fill="gurl('swRed')" />
    <!-- Center Coat Fur Trim & Bottom Trim -->
    <rect x="61" y="74" width="10" height="52" rx="5" :fill="gurl('swWhite')" />
    <rect x="36" y="118" width="60" height="11" rx="5.5" :fill="gurl('swWhite')" />
    <!-- Black Belt + Gold Buckle -->
    <path d="M36 102 Q66 108 96 102 L96 111 Q66 117 36 111 Z" fill="#1f2523" />
    <rect x="57" y="100" width="18" height="14" rx="3.5" :fill="gurl('swGold')" />
    <rect x="61" y="103.5" width="10" height="7" rx="1.8" fill="#1f2523" />
    <!-- Head & Hat -->
    <path d="M44 36 C46 16 62 10 78 15 C88 18 94 26 95 36 Z" :fill="gurl('swRed')" />
    <path d="M78 16 C92 17 101 25 102 35 C95 35 88 32 84 26 Z" :fill="gurl('swRed')" />
    <circle cx="102" cy="35" r="6.5" :fill="gurl('swWhite')" />
    <rect x="42" y="31" width="48" height="10" rx="5" :fill="gurl('swWhite')" />
    <ellipse cx="66" cy="49" rx="19" ry="15" :fill="gurl('swSkin')" />
    <ellipse cx="53.5" cy="52" rx="3.8" ry="2.4" fill="#f07878" fill-opacity="0.55" />
    <ellipse cx="78.5" cy="52" rx="3.8" ry="2.4" fill="#f07878" fill-opacity="0.55" />
    <path d="M56.5 48 Q59.5 44.5 62.5 48" stroke="#2c1d1a" stroke-width="2.2" stroke-linecap="round" fill="none" />
    <path d="M69.5 48 Q72.5 44.5 75.5 48" stroke="#2c1d1a" stroke-width="2.2" stroke-linecap="round" fill="none" />
    <!-- Lush Beard & Mustache -->
    <path
      d="M44 52 C44 68 54 78 66 78 C78 78 88 68 88 52 C83 56 76 58 66 58 C56 58 49 56 44 52 Z"
      :fill="gurl('swWhite')"
    />
    <ellipse cx="59.5" cy="57" rx="8" ry="4.4" fill="#ffffff" />
    <ellipse cx="72.5" cy="57" rx="8" ry="4.4" fill="#ffffff" />
    <circle cx="66" cy="53" r="3.8" fill="#eb7c70" />
    <circle cx="64.8" cy="51.8" r="1.2" fill="#ffd8d0" fill-opacity="0.85" />
  </svg>

  <!-- 5. Cute 3D-Shaded Santa Hat (perched on headings/badges) -->
  <svg
    v-else-if="isChristmas && variant === 'santa-hat'"
    v-bind="$attrs"
    class="xmas-santa-hat"
    viewBox="0 0 44 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="gid('miniHatRed')" cx="35%" cy="25%" r="75%">
        <stop offset="0%" stop-color="#f24949" />
        <stop offset="65%" stop-color="#c41c24" />
        <stop offset="100%" stop-color="#871016" />
      </radialGradient>
      <radialGradient :id="gid('miniHatFur')" cx="40%" cy="25%" r="75%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="#d5e2dd" />
      </radialGradient>
    </defs>
    <path d="M7 24 C8 10 20 4 31 8 C37 10 39 15 39 20 C34 18 30 16 28 19 L27 24 Z" :fill="gurl('miniHatRed')" />
    <circle cx="38" cy="21" r="4.5" :fill="gurl('miniHatFur')" />
    <rect x="4" y="21" width="26" height="8" rx="4" transform="rotate(-10 4 21)" :fill="gurl('miniHatFur')" />
  </svg>

  <!-- 6. 3D Clay-Style Tiered Christmas Tree with Glowing Baubles & Gift Boxes -->
  <svg
    v-else-if="isChristmas && variant === 'tree-3d'"
    v-bind="$attrs"
    class="xmas-tree-3d"
    viewBox="0 0 220 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="gid('treeGlow')" cx="50%" cy="48%" r="48%">
        <stop offset="0%" stop-color="#d8f08a" stop-opacity="0.24" />
        <stop offset="55%" stop-color="#22a569" stop-opacity="0.08" />
        <stop offset="100%" stop-color="#0a5837" stop-opacity="0" />
      </radialGradient>
      <linearGradient :id="gid('tierGreen')" x1="0.2" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stop-color="#48b878" />
        <stop offset="52%" stop-color="#198350" />
        <stop offset="100%" stop-color="#0d5232" />
      </linearGradient>
      <linearGradient :id="gid('tierCream')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fff4cc" />
        <stop offset="55%" stop-color="#f2d28b" />
        <stop offset="100%" stop-color="#cfa04d" />
      </linearGradient>
      <radialGradient :id="gid('baubleRed')" cx="32%" cy="28%" r="70%">
        <stop offset="0%" stop-color="#ff7474" />
        <stop offset="55%" stop-color="#d42228" />
        <stop offset="100%" stop-color="#7f1016" />
      </radialGradient>
      <radialGradient :id="gid('baubleGold')" cx="32%" cy="28%" r="70%">
        <stop offset="0%" stop-color="#fff4bf" />
        <stop offset="60%" stop-color="#e3b149" />
        <stop offset="100%" stop-color="#9e6d1c" />
      </radialGradient>
      <linearGradient :id="gid('giftRed')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ef4444" />
        <stop offset="100%" stop-color="#991b1b" />
      </linearGradient>
      <linearGradient :id="gid('giftGold')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fcd34d" />
        <stop offset="100%" stop-color="#b45309" />
      </linearGradient>
      <linearGradient :id="gid('trunkGrad')" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#8b5a33" />
        <stop offset="50%" stop-color="#6b3f20" />
        <stop offset="100%" stop-color="#472711" />
      </linearGradient>
    </defs>

    <circle cx="110" cy="112" r="98" :fill="gurl('treeGlow')" />
    <ellipse cx="110" cy="196" rx="76" ry="12" fill="#062819" fill-opacity="0.38" />
    <rect x="97" y="162" width="26" height="32" rx="6" :fill="gurl('trunkGrad')" />

    <path d="M110 92 L176 156 C182 162 178 174 166 174 H54 C42 174 38 162 44 156 Z" :fill="gurl('tierGreen')" />
    <rect x="40" y="158" width="140" height="17" rx="8.5" :fill="gurl('tierCream')" />
    <ellipse cx="110" cy="160" rx="64" ry="6" fill="#0c4c2e" fill-opacity="0.28" />

    <path d="M110 60 L162 118 C168 125 163 135 152 135 H68 C57 135 52 125 58 118 Z" :fill="gurl('tierGreen')" />
    <rect x="55" y="119" width="110" height="15" rx="7.5" :fill="gurl('tierCream')" />
    <ellipse cx="110" cy="121" rx="48" ry="5" fill="#0c4c2e" fill-opacity="0.28" />

    <path d="M110 30 L146 82 C151 89 147 98 137 98 H83 C73 98 69 89 74 82 Z" :fill="gurl('tierGreen')" />
    <rect x="71" y="83" width="78" height="13" rx="6.5" :fill="gurl('tierCream')" />

    <!-- Draped fairy garland on tree -->
    <path d="M84 68 Q110 78 136 68" stroke="#fde68a" stroke-opacity="0.72" stroke-width="1.6" stroke-dasharray="3 4" fill="none" />
    <path d="M68 106 Q110 118 152 106" stroke="#fde68a" stroke-opacity="0.72" stroke-width="1.6" stroke-dasharray="3 4" fill="none" />
    <path d="M52 146 Q110 160 168 146" stroke="#fde68a" stroke-opacity="0.72" stroke-width="1.6" stroke-dasharray="3 4" fill="none" />

    <!-- Star Topper -->
    <path
      d="M110 10 L114.2 21.2 L126 22.2 L117 29.8 L119.8 41.5 L110 35.2 L100.2 41.5 L103 29.8 L94 22.2 L105.8 21.2 Z"
      :fill="gurl('baubleGold')"
    />
    <circle cx="108" cy="24" r="3" fill="#fffbe8" fill-opacity="0.65" />

    <!-- Glossy 3D Baubles -->
    <circle cx="110" cy="64" r="6" :fill="gurl('baubleRed')" />
    <circle cx="94" cy="76" r="4.5" :fill="gurl('baubleGold')" />
    <circle cx="127" cy="74" r="5" :fill="gurl('baubleRed')" />
    <circle cx="86" cy="106" r="6" :fill="gurl('baubleRed')" />
    <circle cx="114" cy="110" r="5.5" :fill="gurl('baubleGold')" />
    <circle cx="137" cy="105" r="6" :fill="gurl('baubleRed')" />
    <circle cx="72" cy="146" r="6.5" :fill="gurl('baubleRed')" />
    <circle cx="102" cy="149" r="5.5" :fill="gurl('baubleGold')" />
    <circle cx="132" cy="144" r="6.5" :fill="gurl('baubleRed')" />
    <circle cx="152" cy="150" r="5" :fill="gurl('baubleGold')" />

    <!-- Stacked Gift Boxes at Tree Base -->
    <g transform="translate(36 164)">
      <rect x="0" y="6" width="32" height="26" rx="5" :fill="gurl('giftGold')" />
      <rect x="-2" y="2" width="36" height="9" rx="3.5" fill="#fbbf24" />
      <rect x="13" y="2" width="6" height="30" fill="#dc2626" />
      <ellipse cx="12" cy="2" rx="5" ry="3" transform="rotate(-18 12 2)" fill="#ef4444" />
      <ellipse cx="20" cy="2" rx="5" ry="3" transform="rotate(18 20 2)" fill="#ef4444" />
    </g>
    <g transform="translate(148 162)">
      <rect x="0" y="6" width="34" height="28" rx="5" :fill="gurl('giftRed')" />
      <rect x="-2" y="2" width="38" height="9" rx="3.5" fill="#f05252" />
      <rect x="14" y="2" width="6" height="32" fill="#facc15" />
      <ellipse cx="13" cy="2" rx="5.5" ry="3" transform="rotate(-18 13 2)" fill="#fde047" />
      <ellipse cx="21" cy="2" rx="5.5" ry="3" transform="rotate(18 21 2)" fill="#fde047" />
    </g>
    <g transform="translate(116 174)">
      <rect x="0" y="4" width="24" height="20" rx="4" :fill="gurl('giftGold')" />
      <rect x="-1" y="1" width="26" height="7" rx="3" fill="#fde68a" />
      <rect x="9.5" y="1" width="5" height="23" fill="#b91c1c" />
    </g>
  </svg>

  <!-- 7. Cute 3D-Shaded Snowman -->
  <svg
    v-else-if="isChristmas && variant === 'snowman-3d'"
    v-bind="$attrs"
    class="xmas-snowman-3d"
    viewBox="0 0 112 132"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="gid('snowBall')" cx="35%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="70%" stop-color="#edf4f2" />
        <stop offset="100%" stop-color="#c3d6d0" />
      </radialGradient>
      <radialGradient :id="gid('beanieRed')" cx="35%" cy="25%" r="75%">
        <stop offset="0%" stop-color="#f24949" />
        <stop offset="65%" stop-color="#c41c24" />
        <stop offset="100%" stop-color="#871016" />
      </radialGradient>
      <linearGradient :id="gid('scarfGold')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#facc15" />
        <stop offset="100%" stop-color="#d97706" />
      </linearGradient>
    </defs>
    <ellipse cx="56" cy="122" rx="30" ry="6" fill="#0d3524" fill-opacity="0.22" />
    <path d="M27 84 L12 72 M17 76 L15 68" stroke="#7c4f2b" stroke-width="3.2" stroke-linecap="round" />
    <path d="M85 84 L100 71 M95 75 L97 67" stroke="#7c4f2b" stroke-width="3.2" stroke-linecap="round" />
    <circle cx="56" cy="95" r="28" :fill="gurl('snowBall')" />
    <circle cx="56" cy="87" r="2.8" fill="#1e2925" />
    <circle cx="56" cy="98" r="2.8" fill="#1e2925" />
    <circle cx="56" cy="54" r="21" :fill="gurl('snowBall')" />
    <rect x="35" y="67" width="42" height="10" rx="5" :fill="gurl('beanieRed')" />
    <path d="M64 74 L72 95 C73 98 66 100 63 97 L56 76 Z" :fill="gurl('beanieRed')" />
    <path d="M39 72 H73" stroke="#fcd34d" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round" />
    <ellipse cx="43.5" cy="57" rx="3.4" ry="2.2" fill="#f47272" fill-opacity="0.52" />
    <ellipse cx="68.5" cy="57" rx="3.4" ry="2.2" fill="#f47272" fill-opacity="0.52" />
    <circle cx="48.5" cy="51.5" r="2.6" fill="#1e2925" />
    <circle cx="47.8" cy="50.7" r="0.9" fill="#ffffff" />
    <circle cx="63.5" cy="51.5" r="2.6" fill="#1e2925" />
    <circle cx="62.8" cy="50.7" r="0.9" fill="#ffffff" />
    <path d="M55 54 L67 57.5 L55 60 Z" fill="#f97316" />
    <path d="M55 54 L64 56.6" stroke="#fdba74" stroke-width="1" stroke-linecap="round" />
    <path d="M49 62 Q56 66.5 63 62" stroke="#2c3a35" stroke-width="1.8" stroke-linecap="round" fill="none" />
    <path d="M36 42 C37 25 46 19 56 19 C66 19 75 25 76 42 Z" :fill="gurl('beanieRed')" />
    <rect x="34" y="36" width="44" height="9" rx="4.5" :fill="gurl('scarfGold')" />
    <circle cx="56" cy="15" r="6" :fill="gurl('snowBall')" />
  </svg>

  <!-- 8. Floating 3D Gift Box Left (Crimson & Gold) -->
  <svg
    v-else-if="isChristmas && variant === 'gift-left'"
    v-bind="$attrs"
    class="xmas-floating-gift xmas-floating-gift--left"
    viewBox="0 0 84 84"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="gid('gLeftBox')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f04848" />
        <stop offset="65%" stop-color="#c41c24" />
        <stop offset="100%" stop-color="#871016" />
      </linearGradient>
      <linearGradient :id="gid('gLeftRib')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fef08a" />
        <stop offset="55%" stop-color="#eab308" />
        <stop offset="100%" stop-color="#a16207" />
      </linearGradient>
    </defs>
    <g transform="rotate(-11 42 42)">
      <rect x="14" y="28" width="56" height="44" rx="8" :fill="gurl('gLeftBox')" />
      <rect x="10" y="20" width="64" height="15" rx="6" fill="#f86060" />
      <rect x="14" y="34" width="56" height="3.5" fill="#700d13" fill-opacity="0.28" />
      <rect x="36" y="20" width="12" height="52" :fill="gurl('gLeftRib')" />
      <rect x="14" y="45" width="56" height="10" :fill="gurl('gLeftRib')" fill-opacity="0.92" />
      <ellipse cx="33" cy="18" rx="10" ry="6.5" transform="rotate(-22 33 18)" :fill="gurl('gLeftRib')" />
      <ellipse cx="51" cy="18" rx="10" ry="6.5" transform="rotate(22 51 18)" :fill="gurl('gLeftRib')" />
      <circle cx="42" cy="20" r="5" fill="#fef08a" />
    </g>
  </svg>

  <!-- 9. Floating 3D Gift Box Right (Warm Gold & Crimson) -->
  <svg
    v-else-if="isChristmas && variant === 'gift-right'"
    v-bind="$attrs"
    class="xmas-floating-gift xmas-floating-gift--right"
    viewBox="0 0 84 84"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="gid('gRightBox')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fde68a" />
        <stop offset="55%" stop-color="#e3a83b" />
        <stop offset="100%" stop-color="#9e6215" />
      </linearGradient>
      <linearGradient :id="gid('gRightRib')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f87171" />
        <stop offset="60%" stop-color="#dc2626" />
        <stop offset="100%" stop-color="#991b1b" />
      </linearGradient>
    </defs>
    <g transform="rotate(12 42 42)">
      <rect x="14" y="28" width="56" height="44" rx="8" :fill="gurl('gRightBox')" />
      <rect x="10" y="20" width="64" height="15" rx="6" fill="#fef08a" />
      <rect x="14" y="34" width="56" height="3.5" fill="#78350f" fill-opacity="0.22" />
      <rect x="36" y="20" width="12" height="52" :fill="gurl('gRightRib')" />
      <rect x="14" y="45" width="56" height="10" :fill="gurl('gRightRib')" fill-opacity="0.92" />
      <ellipse cx="33" cy="18" rx="10" ry="6.5" transform="rotate(-22 33 18)" :fill="gurl('gRightRib')" />
      <ellipse cx="51" cy="18" rx="10" ry="6.5" transform="rotate(22 51 18)" :fill="gurl('gRightRib')" />
      <circle cx="42" cy="20" r="5" fill="#fca5a5" />
    </g>
  </svg>

  <!-- 10. 3D Evergreen Christmas Wreath with Crimson Bow & Gold Baubles -->
  <svg
    v-else-if="isChristmas && variant === 'wreath-3d'"
    v-bind="$attrs"
    class="xmas-wreath-3d"
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="gid('wrPine')" cx="35%" cy="28%" r="75%">
        <stop offset="0%" stop-color="#38a169" />
        <stop offset="60%" stop-color="#146c43" />
        <stop offset="100%" stop-color="#0b4027" />
      </radialGradient>
      <radialGradient :id="gid('wrRed')" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#ff6b6b" />
        <stop offset="60%" stop-color="#cc1f26" />
        <stop offset="100%" stop-color="#7f1016" />
      </radialGradient>
      <radialGradient :id="gid('wrGold')" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#fff3b0" />
        <stop offset="60%" stop-color="#e5b342" />
        <stop offset="100%" stop-color="#9e6d1c" />
      </radialGradient>
    </defs>
    <!-- Fluffy scalloped evergreen ring -->
    <circle cx="48" cy="50" r="28" fill="none" :stroke="gurl('wrPine')" stroke-width="18" />
    <circle cx="48" cy="50" r="28" fill="none" stroke="#48bb78" stroke-opacity="0.35" stroke-width="6" stroke-dasharray="10 8" />
    <!-- Festive Baubles around wreath -->
    <circle cx="24" cy="36" r="4.8" :fill="gurl('wrGold')" />
    <circle cx="72" cy="36" r="4.8" :fill="gurl('wrRed')" />
    <circle cx="20" cy="58" r="4.8" :fill="gurl('wrRed')" />
    <circle cx="76" cy="58" r="4.8" :fill="gurl('wrGold')" />
    <circle cx="36" cy="76" r="4.5" :fill="gurl('wrGold')" />
    <circle cx="60" cy="76" r="4.5" :fill="gurl('wrRed')" />
    <!-- Top Crimson Bow & Trailing Ribbons -->
    <path d="M44 26 L36 44 L44 39 L48 26 Z" fill="#a8181f" />
    <path d="M52 26 L60 44 L52 39 L48 26 Z" fill="#a8181f" />
    <ellipse cx="37" cy="22" rx="11" ry="7" transform="rotate(-18 37 22)" :fill="gurl('wrRed')" />
    <ellipse cx="59" cy="22" rx="11" ry="7" transform="rotate(18 59 22)" :fill="gurl('wrRed')" />
    <circle cx="48" cy="23" r="5.5" fill="#ef4444" />
  </svg>

  <!-- 11. 3D Golden Twin Christmas Bells with Crimson Ribbon & Holly -->
  <svg
    v-else-if="isChristmas && variant === 'bell-3d'"
    v-bind="$attrs"
    class="xmas-bell-3d"
    viewBox="0 0 96 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="gid('bellGold')" x1="0.15" y1="0.1" x2="0.85" y2="0.95">
        <stop offset="0%" stop-color="#fff7c2" />
        <stop offset="45%" stop-color="#f2c14e" />
        <stop offset="100%" stop-color="#a86d16" />
      </linearGradient>
      <radialGradient :id="gid('bellRed')" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#f86060" />
        <stop offset="65%" stop-color="#c41c24" />
        <stop offset="100%" stop-color="#7f1016" />
      </radialGradient>
    </defs>
    <!-- Pine leaves behind bow -->
    <ellipse cx="32" cy="26" rx="13" ry="6" transform="rotate(-24 32 26)" fill="#157a4b" />
    <ellipse cx="64" cy="26" rx="13" ry="6" transform="rotate(24 64 26)" fill="#157a4b" />
    <!-- Left Bell -->
    <g transform="translate(33 52) rotate(-20)">
      <path d="M0 -22 C-12 -22 -16 -10 -18 8 L-22 14 H22 L18 8 C16 -10 12 -22 0 -22 Z" :fill="gurl('bellGold')" />
      <ellipse cx="0" cy="14" rx="22" ry="4.5" fill="#c2831d" />
      <circle cx="0" cy="19" r="5" fill="#eab308" />
    </g>
    <!-- Right Bell -->
    <g transform="translate(63 54) rotate(20)">
      <path d="M0 -22 C-12 -22 -16 -10 -18 8 L-22 14 H22 L18 8 C16 -10 12 -22 0 -22 Z" :fill="gurl('bellGold')" />
      <ellipse cx="0" cy="14" rx="22" ry="4.5" fill="#c2831d" />
      <circle cx="0" cy="19" r="5" fill="#eab308" />
    </g>
    <!-- Crimson Bow Center -->
    <ellipse cx="39" cy="26" rx="9" ry="5.5" transform="rotate(-15 39 26)" :fill="gurl('bellRed')" />
    <ellipse cx="57" cy="26" rx="9" ry="5.5" transform="rotate(15 57 26)" :fill="gurl('bellRed')" />
    <circle cx="48" cy="27" r="5" fill="#ef4444" />
  </svg>

  <!-- 12. 3D Glossy Candy Cane with Festive Ribbon Bow -->
  <svg
    v-else-if="isChristmas && variant === 'candy-cane-3d'"
    v-bind="$attrs"
    class="xmas-candy-cane-3d"
    viewBox="0 0 76 92"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="gid('caneWhite')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="100%" stop-color="#dce7e2" />
      </linearGradient>
    </defs>
    <g transform="rotate(14 38 46)">
      <path
        d="M26 30 C26 14 52 14 52 30 V78"
        :stroke="gurl('caneWhite')"
        stroke-width="14"
        stroke-linecap="round"
        fill="none"
      />
      <path
        d="M26 30 C26 14 52 14 52 30 V78"
        stroke="#d42228"
        stroke-width="14"
        stroke-dasharray="9 11"
        stroke-linecap="butt"
        fill="none"
      />
      <path
        d="M23 28 C23 16 49 16 49 28 V76"
        stroke="#ffffff"
        stroke-opacity="0.4"
        stroke-width="3"
        stroke-linecap="round"
        fill="none"
      />
      <!-- Cute Green & Gold Bow -->
      <ellipse cx="43" cy="48" rx="9" ry="5" transform="rotate(-18 43 48)" fill="#15804d" />
      <ellipse cx="60" cy="48" rx="9" ry="5" transform="rotate(18 60 48)" fill="#15804d" />
      <circle cx="51.5" cy="48" r="4" fill="#eab308" />
    </g>
  </svg>

  <!-- 13. Hero Bottom Sculpted Snow Drift Bank + 3D Tree, Gifts, Waving Santa & Snowman -->
  <div v-else-if="isChristmas && variant === 'hero-snow-bank'" v-bind="$attrs" class="xmas-hero-snow-bank" aria-hidden="true">
    <div class="snow-bank-props">
      <!-- Left Cluster: 3D Christmas Tree + Gift Box + Mini Pine -->
      <div class="snow-bank-left-group">
        <div class="sb-wrap sb-wrap--tree">
          <ChristmasDecor variant="tree-3d" />
        </div>
        <div class="sb-wrap sb-wrap--gift">
          <ChristmasDecor variant="gift-left" />
        </div>
        <div class="sb-wrap sb-wrap--mini-tree">
          <ChristmasDecor variant="tree-3d" />
        </div>
      </div>

      <!-- Center Subtle Accents (Desktop >= 960px) -->
      <div class="snow-bank-center-group">
        <div class="sb-wrap sb-wrap--center-gift">
          <ChristmasDecor variant="gift-right" />
        </div>
        <div class="sb-wrap sb-wrap--center-ginger">
          <ChristmasDecor variant="gingerbread-3d" />
        </div>
        <div class="sb-wrap sb-wrap--center-candy">
          <ChristmasDecor variant="candy-cane-3d" />
        </div>
        <div class="sb-wrap sb-wrap--center-stocking">
          <ChristmasDecor variant="stocking-3d" />
        </div>
      </div>

      <!-- Right Cluster: Mini Pine + Waving 3D Santa + 3D Snowman -->
      <div class="snow-bank-right-group">
        <div class="sb-wrap sb-wrap--mini-tree">
          <ChristmasDecor variant="tree-3d" />
        </div>
        <div class="sb-wrap sb-wrap--santa">
          <ChristmasDecor variant="santa-wave-3d" />
        </div>
        <div class="sb-wrap sb-wrap--snowman">
          <ChristmasDecor variant="snowman-3d" />
        </div>
      </div>
    </div>

    <!-- Sculpted White Snow Drift Curve (blends seamlessly into #f8f7f4 background below) -->
    <svg
      class="snow-drift-svg"
      viewBox="0 0 1440 46"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 24 C120 8 240 28 380 18 C520 8 640 30 780 18 C920 6 1060 26 1210 16 C1310 9 1385 18 1440 14 V46 H0 Z"
        fill="#e6efec"
        fill-opacity="0.76"
      />
      <path
        d="M0 30 C160 14 310 34 490 22 C650 12 810 34 990 22 C1150 11 1300 28 1440 20 V46 H0 Z"
        fill="#f8f7f4"
      />
    </svg>
  </div>

  <!-- 14. Architectural Section Divider -->
  <div v-else-if="isChristmas && variant === 'section-divider'" v-bind="$attrs" class="xmas-section-divider" aria-hidden="true">
    <span class="divider-line"></span>
    <svg
      class="divider-emblem"
      width="64"
      height="18"
      viewBox="0 0 64 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M4 9 H21 M10 9 L14 5 M10 9 L14 13 M16 9 L19 6 M16 9 L19 12" stroke="#0d5c43" stroke-opacity="0.55" stroke-width="1.2" stroke-linecap="round" />
      <path
        d="M32 1.5 L33.8 7.2 L39.5 9 L33.8 10.8 L32 16.5 L30.2 10.8 L24.5 9 L30.2 7.2 Z"
        fill="#b88d3e"
      />
      <path d="M60 9 H43 M54 9 L50 5 M54 9 L50 13 M48 9 L45 6 M48 9 L45 12" stroke="#0d5c43" stroke-opacity="0.55" stroke-width="1.2" stroke-linecap="round" />
    </svg>
    <span class="divider-line"></span>
  </div>

  <!-- 15. Footer Top Snow Wave -->
  <div v-else-if="isChristmas && variant === 'footer-snow'" v-bind="$attrs" class="xmas-footer-snow" aria-hidden="true">
    <svg
      class="footer-snow-svg"
      viewBox="0 0 1440 48"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M0 0 H1440 V12 C1360 22 1260 6 1160 16 C1050 26 940 8 820 18 C700 28 580 8 460 18 C340 28 210 6 100 16 C50 20 20 14 0 12 Z"
        fill="#f8f7f4"
      />
    </svg>
  </div>

  <!-- 16. Hanging 3D Christmas Tree Baubles Cluster (Left) -->
  <svg
    v-else-if="isChristmas && variant === 'bauble-cluster-left'"
    v-bind="$attrs"
    class="xmas-bauble-cluster xmas-bauble-cluster--left"
    viewBox="0 0 132 168"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="gid('blRed')" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#ff8585" />
        <stop offset="42%" stop-color="#dc2626" />
        <stop offset="82%" stop-color="#991b1b" />
        <stop offset="100%" stop-color="#5c0b10" />
      </radialGradient>
      <radialGradient :id="gid('blGold')" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#fff8cc" />
        <stop offset="45%" stop-color="#f3c44d" />
        <stop offset="85%" stop-color="#b47618" />
        <stop offset="100%" stop-color="#6b4209" />
      </radialGradient>
      <radialGradient :id="gid('blGreen')" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#6ee7b7" />
        <stop offset="45%" stop-color="#10b981" />
        <stop offset="85%" stop-color="#047857" />
        <stop offset="100%" stop-color="#023d2d" />
      </radialGradient>
      <linearGradient :id="gid('blCap')" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#b47618" />
        <stop offset="45%" stop-color="#fef08a" />
        <stop offset="100%" stop-color="#925b10" />
      </linearGradient>
    </defs>

    <!-- Hanging Gold Cords -->
    <line x1="34" y1="0" x2="34" y2="104" stroke="#d4af5a" stroke-width="1.5" />
    <line x1="74" y1="0" x2="74" y2="66" stroke="#d4af5a" stroke-width="1.5" />
    <line x1="106" y1="0" x2="106" y2="42" stroke="#d4af5a" stroke-width="1.5" />

    <!-- Feathered Evergreen Pine Sprig & Holly Berries -->
    <g stroke-linecap="round">
      <path d="M6 3 Q62 12 122 3" stroke="#0d5232" stroke-width="4.5" fill="none" />
      <path
        d="M16 5 L8 13 M26 7 L19 16 M38 8 L32 17 M50 8 L45 17 M62 8 L58 17 M76 8 L72 16 M88 7 L85 15 M100 6 L98 14 M112 5 L111 12"
        stroke="#15804d"
        stroke-width="2.6"
      />
      <path d="M22 6 L30 14 M44 8 L52 15 M68 8 L76 15 M92 7 L100 13" stroke="#22a569" stroke-width="2" />
    </g>
    <circle cx="34" cy="10" r="3.6" fill="#dc2626" />
    <circle cx="39" cy="12" r="3" fill="#ef4444" />
    <circle cx="74" cy="10" r="3.4" fill="#dc2626" />
    <circle cx="106" cy="8" r="3" fill="#ef4444" />

    <!-- Bauble 1: Large Crimson with Gold Band & Pearls -->
    <g class="ornament-sway-a" transform="translate(34 128)">
      <circle cx="0" cy="-28" r="3.5" stroke="#e7cb8f" stroke-width="1.6" fill="none" />
      <rect x="-7" y="-25" width="14" height="7" rx="2" :fill="gurl('blCap')" />
      <circle cx="0" cy="0" r="22" :fill="gurl('blRed')" />
      <path d="M-20.5 -5 Q0 2 20.5 -5 M-20.5 6 Q0 13 20.5 6" stroke="#fde68a" stroke-opacity="0.78" stroke-width="1.6" fill="none" />
      <circle cx="-11" cy="2" r="2" fill="#fff8cc" fill-opacity="0.9" />
      <circle cx="0" cy="4.5" r="2.2" fill="#fff8cc" fill-opacity="0.95" />
      <circle cx="11" cy="2" r="2" fill="#fff8cc" fill-opacity="0.9" />
      <ellipse cx="-8" cy="-9" rx="5.5" ry="3.2" transform="rotate(-32 -8 -9)" fill="#ffffff" fill-opacity="0.54" />
      <circle cx="-11" cy="-3" r="1.6" fill="#ffffff" fill-opacity="0.45" />
    </g>

    <!-- Bauble 2: Medium Champagne Gold with Crimson Ribbon Bow -->
    <g class="ornament-sway-b" transform="translate(74 86)">
      <circle cx="0" cy="-23" r="3" stroke="#e7cb8f" stroke-width="1.5" fill="none" />
      <rect x="-6" y="-20" width="12" height="6" rx="1.8" :fill="gurl('blCap')" />
      <circle cx="0" cy="0" r="17.5" :fill="gurl('blGold')" />
      <path d="M-16 0 L-8 -5 L0 0 L8 -5 L16 0" stroke="#991b1b" stroke-opacity="0.55" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <path d="M-15 6 L-7 1 L0 6 L7 1 L15 6" stroke="#ffffff" stroke-opacity="0.62" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <ellipse cx="-6.5" cy="-7.5" rx="4.5" ry="2.6" transform="rotate(-32 -6.5 -7.5)" fill="#ffffff" fill-opacity="0.62" />
      <ellipse cx="-5" cy="-19" rx="4.5" ry="2.6" transform="rotate(-18 -5 -19)" fill="#dc2626" />
      <ellipse cx="5" cy="-19" rx="4.5" ry="2.6" transform="rotate(18 5 -19)" fill="#dc2626" />
      <circle cx="0" cy="-19" r="2.2" fill="#ef4444" />
    </g>

    <!-- Bauble 3: Small Emerald Jewel with Golden Star -->
    <g class="ornament-sway-c" transform="translate(106 58)">
      <circle cx="0" cy="-19" r="2.6" stroke="#e7cb8f" stroke-width="1.4" fill="none" />
      <rect x="-5" y="-16.5" width="10" height="5" rx="1.5" :fill="gurl('blCap')" />
      <circle cx="0" cy="0" r="14" :fill="gurl('blGreen')" />
      <path d="M0 -6.5 L1.8 -1.8 L6.5 0 L1.8 1.8 L0 6.5 L-1.8 1.8 L-6.5 0 L-1.8 -1.8 Z" fill="#fef08a" fill-opacity="0.92" />
      <ellipse cx="-5" cy="-5.8" rx="3.5" ry="2" transform="rotate(-32 -5 -5.8)" fill="#ffffff" fill-opacity="0.52" />
    </g>
  </svg>

  <!-- 17. Hanging 3D Christmas Tree Baubles Cluster (Right, asymmetric color balance) -->
  <svg
    v-else-if="isChristmas && variant === 'bauble-cluster-right'"
    v-bind="$attrs"
    class="xmas-bauble-cluster xmas-bauble-cluster--right"
    viewBox="0 0 132 168"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="gid('brRed')" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#ff8585" />
        <stop offset="42%" stop-color="#dc2626" />
        <stop offset="82%" stop-color="#991b1b" />
        <stop offset="100%" stop-color="#5c0b10" />
      </radialGradient>
      <radialGradient :id="gid('brGold')" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#fff8cc" />
        <stop offset="45%" stop-color="#f3c44d" />
        <stop offset="85%" stop-color="#b47618" />
        <stop offset="100%" stop-color="#6b4209" />
      </radialGradient>
      <radialGradient :id="gid('brGreen')" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#6ee7b7" />
        <stop offset="45%" stop-color="#10b981" />
        <stop offset="85%" stop-color="#047857" />
        <stop offset="100%" stop-color="#023d2d" />
      </radialGradient>
      <linearGradient :id="gid('brCap')" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#b47618" />
        <stop offset="45%" stop-color="#fef08a" />
        <stop offset="100%" stop-color="#925b10" />
      </linearGradient>
    </defs>

    <!-- Hanging Gold Cords -->
    <line x1="26" y1="0" x2="26" y2="42" stroke="#d4af5a" stroke-width="1.5" />
    <line x1="58" y1="0" x2="58" y2="66" stroke="#d4af5a" stroke-width="1.5" />
    <line x1="98" y1="0" x2="98" y2="104" stroke="#d4af5a" stroke-width="1.5" />

    <!-- Feathered Evergreen Pine Sprig & Holly Berries -->
    <g stroke-linecap="round">
      <path d="M10 3 Q70 12 126 3" stroke="#0d5232" stroke-width="4.5" fill="none" />
      <path
        d="M20 5 L21 12 M32 6 L34 14 M44 7 L47 15 M56 8 L60 16 M70 8 L74 17 M82 8 L87 17 M94 8 L100 17 M106 7 L113 16 M116 5 L124 13"
        stroke="#15804d"
        stroke-width="2.6"
      />
      <path d="M40 7 L32 13 M64 8 L56 15 M88 8 L80 15 M110 6 L102 14" stroke="#22a569" stroke-width="2" />
    </g>
    <circle cx="26" cy="8" r="3" fill="#ef4444" />
    <circle cx="58" cy="10" r="3.4" fill="#dc2626" />
    <circle cx="98" cy="10" r="3.6" fill="#dc2626" />
    <circle cx="93" cy="12" r="3" fill="#ef4444" />

    <!-- Inner Small Emerald Bauble -->
    <g class="ornament-sway-c" transform="translate(26 58)">
      <circle cx="0" cy="-19" r="2.6" stroke="#e7cb8f" stroke-width="1.4" fill="none" />
      <rect x="-5" y="-16.5" width="10" height="5" rx="1.5" :fill="gurl('brCap')" />
      <circle cx="0" cy="0" r="14" :fill="gurl('brGreen')" />
      <path d="M-12.5 0 Q0 6 12.5 0" stroke="#fef08a" stroke-opacity="0.82" stroke-width="1.5" fill="none" />
      <ellipse cx="-5" cy="-5.8" rx="3.5" ry="2" transform="rotate(-32 -5 -5.8)" fill="#ffffff" fill-opacity="0.52" />
    </g>

    <!-- Middle Crimson Bauble with Gold Bow -->
    <g class="ornament-sway-a" transform="translate(58 86)">
      <circle cx="0" cy="-23" r="3" stroke="#e7cb8f" stroke-width="1.5" fill="none" />
      <rect x="-6" y="-20" width="12" height="6" rx="1.8" :fill="gurl('brCap')" />
      <circle cx="0" cy="0" r="17.5" :fill="gurl('brRed')" />
      <path d="M-16 0 L-8 -5 L0 0 L8 -5 L16 0" stroke="#fef08a" stroke-opacity="0.82" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
      <ellipse cx="-6.5" cy="-7.5" rx="4.5" ry="2.6" transform="rotate(-32 -6.5 -7.5)" fill="#ffffff" fill-opacity="0.54" />
      <ellipse cx="-5" cy="-19" rx="4.5" ry="2.6" transform="rotate(-18 -5 -19)" fill="#eab308" />
      <ellipse cx="5" cy="-19" rx="4.5" ry="2.6" transform="rotate(18 5 -19)" fill="#eab308" />
      <circle cx="0" cy="-19" r="2.2" fill="#fef08a" />
    </g>

    <!-- Outer Large Champagne Gold Bauble (Longest Drop) -->
    <g class="ornament-sway-b" transform="translate(98 128)">
      <circle cx="0" cy="-28" r="3.5" stroke="#e7cb8f" stroke-width="1.6" fill="none" />
      <rect x="-7" y="-25" width="14" height="7" rx="2" :fill="gurl('brCap')" />
      <circle cx="0" cy="0" r="22" :fill="gurl('brGold')" />
      <path d="M-20.5 -5 Q0 2 20.5 -5 M-20.5 6 Q0 13 20.5 6" stroke="#b91c1c" stroke-opacity="0.55" stroke-width="1.6" fill="none" />
      <path d="M0 -4 L2 1.2 L7.2 3 L2 4.8 L0 10 L-2 4.8 L-7.2 3 L-2 1.2 Z" fill="#ffffff" fill-opacity="0.85" />
      <ellipse cx="-8" cy="-9" rx="5.5" ry="3.2" transform="rotate(-32 -8 -9)" fill="#ffffff" fill-opacity="0.62" />
      <circle cx="-11" cy="-3" r="1.6" fill="#ffffff" fill-opacity="0.5" />
    </g>
  </svg>

  <!-- 18. 3D Faceted Golden Christmas Tree Star Ornament -->
  <svg
    v-else-if="isChristmas && variant === 'star-ornament-3d'"
    v-bind="$attrs"
    class="xmas-star-ornament-3d"
    viewBox="0 0 84 116"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="gid('stLight')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fffbe6" />
        <stop offset="55%" stop-color="#fde047" />
        <stop offset="100%" stop-color="#eab308" />
      </linearGradient>
      <linearGradient :id="gid('stDark')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#d97706" />
        <stop offset="100%" stop-color="#92400e" />
      </linearGradient>
      <radialGradient :id="gid('stGlow')" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fde047" stop-opacity="0.42" />
        <stop offset="100%" stop-color="#fde047" stop-opacity="0" />
      </radialGradient>
    </defs>
    <line x1="42" y1="0" x2="42" y2="28" stroke="#d4af5a" stroke-width="1.8" />
    <circle cx="42" cy="30" r="3.6" stroke="#eab308" stroke-width="1.8" fill="none" />
    <ellipse cx="35" cy="26" rx="6.5" ry="3.8" transform="rotate(-18 35 26)" fill="#dc2626" />
    <ellipse cx="49" cy="26" rx="6.5" ry="3.8" transform="rotate(18 49 26)" fill="#dc2626" />
    <circle cx="42" cy="26" r="3.2" fill="#f87171" />
    <circle cx="42" cy="70" r="36" :fill="gurl('stGlow')" />
    <polygon
      points="42,37 50.2,58.7 73.4,59.8 55.3,74.3 61.4,96.7 42,84 22.6,96.7 28.7,74.3 10.6,59.8 33.8,58.7"
      :fill="gurl('stLight')"
    />
    <polygon points="42,70 42,37 50.2,58.7" fill="#ca8a04" fill-opacity="0.55" />
    <polygon points="42,70 73.4,59.8 55.3,74.3" :fill="gurl('stDark')" fill-opacity="0.72" />
    <polygon points="42,70 61.4,96.7 42,84" :fill="gurl('stDark')" fill-opacity="0.82" />
    <polygon points="42,70 22.6,96.7 28.7,74.3" fill="#ca8a04" fill-opacity="0.62" />
    <polygon points="42,70 10.6,59.8 33.8,58.7" fill="#ffffff" fill-opacity="0.38" />
    <circle cx="42" cy="70" r="4.5" fill="#fffef5" fill-opacity="0.82" />
  </svg>

  <!-- 19. 3D Christmas Stocking Tree Ornament -->
  <svg
    v-else-if="isChristmas && variant === 'stocking-3d'"
    v-bind="$attrs"
    class="xmas-stocking-3d"
    viewBox="0 0 92 116"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="gid('skRed')" x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stop-color="#f24949" />
        <stop offset="55%" stop-color="#c91f26" />
        <stop offset="100%" stop-color="#7f1016" />
      </linearGradient>
      <radialGradient :id="gid('skFur')" cx="40%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="72%" stop-color="#eef3f1" />
        <stop offset="100%" stop-color="#c8d6d1" />
      </radialGradient>
      <linearGradient :id="gid('skGold')" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fef08a" />
        <stop offset="60%" stop-color="#eab308" />
        <stop offset="100%" stop-color="#a16207" />
      </linearGradient>
    </defs>
    <path d="M56 18 C64 6 76 12 66 24" stroke="#eab308" stroke-width="3.2" stroke-linecap="round" fill="none" />
    <g transform="translate(24 10) rotate(-18)">
      <path d="M6 16 C6 6 20 6 20 16 V34" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" fill="none" />
      <path d="M6 16 C6 6 20 6 20 16 V34" stroke="#dc2626" stroke-width="6.5" stroke-dasharray="4.5 5" fill="none" />
    </g>
    <path
      d="M29 34 H66 V70 C66 84 57 96 42 102 L26 106 C14 109 7 98 12 87 C16 79 24 75 29 73 V34 Z"
      :fill="gurl('skRed')"
    />
    <path d="M24 76 C16 79 11 85 11 93 C11 102 19 107 28 105 C29 94 28 84 24 76 Z" :fill="gurl('skGold')" />
    <path d="M66 64 C56 66 52 75 56 85 C63 80 66 73 66 64 Z" :fill="gurl('skGold')" />
    <path
      d="M31 54 L38 49 L45 54 L52 49 L59 54 L64 50"
      stroke="#fff7e6"
      stroke-opacity="0.88"
      stroke-width="2.4"
      stroke-linecap="round"
      stroke-linejoin="round"
      fill="none"
    />
    <circle cx="38" cy="59" r="2" fill="#fde68a" />
    <circle cx="48" cy="59" r="2" fill="#fde68a" />
    <circle cx="58" cy="59" r="2" fill="#fde68a" />
    <rect x="24" y="24" width="48" height="17" rx="8.5" :fill="gurl('skFur')" />
    <ellipse cx="56" cy="36" rx="7" ry="3.5" transform="rotate(-24 56 36)" fill="#15804d" />
    <ellipse cx="64" cy="37" rx="7" ry="3.5" transform="rotate(24 64 37)" fill="#198350" />
    <circle cx="60" cy="37" r="3" fill="#dc2626" />
    <circle cx="63.5" cy="39" r="2.4" fill="#ef4444" />
  </svg>

  <!-- 20. 3D Gingerbread Cookie Tree Ornament -->
  <svg
    v-else-if="isChristmas && variant === 'gingerbread-3d'"
    v-bind="$attrs"
    class="xmas-gingerbread-3d"
    viewBox="0 0 92 112"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="gid('gbCookie')" cx="38%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#e3a05b" />
        <stop offset="58%" stop-color="#b86b2d" />
        <stop offset="100%" stop-color="#7c3f14" />
      </radialGradient>
      <radialGradient :id="gid('gbRed')" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#ff6b6b" />
        <stop offset="100%" stop-color="#b91c1c" />
      </radialGradient>
      <radialGradient :id="gid('gbGreen')" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#6ee7b7" />
        <stop offset="100%" stop-color="#047857" />
      </radialGradient>
    </defs>
    <path d="M38 18 C38 6 54 6 54 18" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round" fill="none" />
    <circle cx="46" cy="18" r="2.6" fill="#eab308" />
    <rect x="11" y="51" width="70" height="16" rx="8" :fill="gurl('gbCookie')" />
    <rect x="26" y="76" width="16" height="30" rx="8" transform="rotate(10 34 91)" :fill="gurl('gbCookie')" />
    <rect x="50" y="76" width="16" height="30" rx="8" transform="rotate(-10 58 91)" :fill="gurl('gbCookie')" />
    <rect x="29" y="48" width="34" height="38" rx="14" :fill="gurl('gbCookie')" />
    <circle cx="46" cy="36" r="19" :fill="gurl('gbCookie')" />
    <path d="M18 53 Q21 59 18 65" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" fill="none" />
    <path d="M74 53 Q71 59 74 65" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" fill="none" />
    <path d="M26 95 Q33 98 39 95" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" fill="none" />
    <path d="M53 95 Q59 98 66 95" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" fill="none" />
    <path d="M32 25 Q39 20 46 25 Q53 20 60 25" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" fill="none" />
    <circle cx="39.5" cy="34" r="2.6" fill="#231610" />
    <circle cx="38.8" cy="33.2" r="0.9" fill="#ffffff" />
    <circle cx="52.5" cy="34" r="2.6" fill="#231610" />
    <circle cx="51.8" cy="33.2" r="0.9" fill="#ffffff" />
    <ellipse cx="34.5" cy="39" rx="3" ry="1.8" fill="#f87171" fill-opacity="0.6" />
    <ellipse cx="57.5" cy="39" rx="3" ry="1.8" fill="#f87171" fill-opacity="0.6" />
    <path d="M39.5 41.5 Q46 47 52.5 41.5" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" fill="none" />
    <ellipse cx="40.5" cy="54" rx="5.5" ry="3.4" transform="rotate(-14 40.5 54)" :fill="gurl('gbRed')" />
    <ellipse cx="51.5" cy="54" rx="5.5" ry="3.4" transform="rotate(14 51.5 54)" :fill="gurl('gbRed')" />
    <circle cx="46" cy="54" r="2.5" fill="#fef08a" />
    <circle cx="46" cy="65" r="4" :fill="gurl('gbGreen')" />
    <circle cx="44.8" cy="63.8" r="1.2" fill="#ffffff" fill-opacity="0.65" />
    <circle cx="46" cy="76" r="4" :fill="gurl('gbRed')" />
    <circle cx="44.8" cy="74.8" r="1.2" fill="#ffffff" fill-opacity="0.65" />
  </svg>

  <!-- 21. 3D Crystal Snowflake Tree Ornament -->
  <svg
    v-else-if="isChristmas && variant === 'snowflake-ornament-3d'"
    v-bind="$attrs"
    class="xmas-snowflake-ornament-3d"
    viewBox="0 0 88 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="gid('sfIce')" gradientUnits="userSpaceOnUse" x1="-32" y1="-32" x2="32" y2="32">
        <stop offset="0%" stop-color="#ffffff" />
        <stop offset="48%" stop-color="#7dd3fc" />
        <stop offset="100%" stop-color="#0284c7" />
      </linearGradient>
      <radialGradient :id="gid('sfGlow')" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#7dd3fc" stop-opacity="0.34" />
        <stop offset="100%" stop-color="#7dd3fc" stop-opacity="0" />
      </radialGradient>
    </defs>
    <line x1="44" y1="0" x2="44" y2="32" stroke="#d4af5a" stroke-width="1.6" />
    <circle cx="44" cy="35" r="3.4" stroke="#eab308" stroke-width="1.7" fill="none" />
    <circle cx="44" cy="74" r="36" :fill="gurl('sfGlow')" />
    <g transform="translate(44 74)">
      <g :stroke="gurl('sfIce')" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <g>
          <path d="M0 -31 V31 M-8 -22 L0 -15 L8 -22 M-8 22 L0 15 L8 22" />
          <circle cx="0" cy="-31" r="2.8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1" />
          <circle cx="0" cy="31" r="2.8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1" />
        </g>
        <g transform="rotate(60)">
          <path d="M0 -31 V31 M-8 -22 L0 -15 L8 -22 M-8 22 L0 15 L8 22" />
          <circle cx="0" cy="-31" r="2.8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1" />
          <circle cx="0" cy="31" r="2.8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1" />
        </g>
        <g transform="rotate(120)">
          <path d="M0 -31 V31 M-8 -22 L0 -15 L8 -22 M-8 22 L0 15 L8 22" />
          <circle cx="0" cy="-31" r="2.8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1" />
          <circle cx="0" cy="31" r="2.8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1" />
        </g>
      </g>
      <polygon points="0,-11 9.5,-5.5 9.5,5.5 0,11 -9.5,5.5 -9.5,-5.5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.4" />
      <polygon points="0,-6 5.2,-3 5.2,3 0,6 -5.2,3 -5.2,-3" fill="#ffffff" />
      <circle cx="0" cy="0" r="3.4" fill="#eab308" />
    </g>
  </svg>

  <!-- 22. Lush 3D Pine Corner Swag with Bow, Baubles & Holly (Top-Left) -->
  <svg
    v-else-if="isChristmas && (variant === 'pine-corner-left' || variant === 'pine-corner-right')"
    v-bind="$attrs"
    class="xmas-pine-corner"
    :class="{ 'xmas-pine-corner--right': variant === 'pine-corner-right' }"
    viewBox="0 0 140 96"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <radialGradient :id="gid('pcRed')" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#ff7474" />
        <stop offset="60%" stop-color="#cc1f26" />
        <stop offset="100%" stop-color="#7f1016" />
      </radialGradient>
      <radialGradient :id="gid('pcGold')" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#fff4bf" />
        <stop offset="60%" stop-color="#e3b149" />
        <stop offset="100%" stop-color="#9e6d1c" />
      </radialGradient>
    </defs>
    <g :transform="variant === 'pine-corner-right' ? 'translate(140 0) scale(-1 1)' : undefined">
      <g stroke-linecap="round">
        <path d="M12 14 Q62 12 118 18" stroke="#0a3b24" stroke-width="4.5" fill="none" />
        <path
          d="M26 13 L38 5 M38 13 L52 4 M52 13 L66 5 M66 14 L80 6 M80 15 L94 8 M94 16 L108 10"
          stroke="#15804d"
          stroke-width="3.2"
        />
        <path
          d="M28 14 L42 24 M44 14 L58 25 M60 15 L74 26 M76 16 L90 27 M92 17 L106 26 M106 18 L118 23"
          stroke="#198350"
          stroke-width="3.2"
        />
        <path d="M14 16 Q48 34 80 62" stroke="#0b462b" stroke-width="4.2" fill="none" />
        <path d="M28 24 L42 22 M38 30 L54 29 M48 38 L64 38 M58 46 L74 47 M68 54 L82 57" stroke="#22a569" stroke-width="3" />
        <path d="M26 26 L22 39 M36 33 L32 47 M46 41 L42 55 M56 49 L54 63 M66 56 L66 68" stroke="#146c43" stroke-width="3" />
        <path d="M12 14 Q14 48 22 84" stroke="#0a3b24" stroke-width="4.2" fill="none" />
        <path d="M13 28 L4 40 M14 42 L5 55 M16 56 L8 69 M18 68 L12 80" stroke="#15804d" stroke-width="3" />
        <path d="M14 30 L26 40 M15 44 L28 54 M17 58 L30 68 M19 70 L30 80" stroke="#198350" stroke-width="3" />
      </g>
      <circle cx="88" cy="19" r="7" :fill="gurl('pcGold')" />
      <circle cx="85.5" cy="16.5" r="2" fill="#ffffff" fill-opacity="0.7" />
      <circle cx="52" cy="44" r="7.5" :fill="gurl('pcRed')" />
      <circle cx="49.5" cy="41.5" r="2.2" fill="#ffffff" fill-opacity="0.6" />
      <circle cx="22" cy="60" r="6" :fill="gurl('pcGold')" />
      <circle cx="20" cy="58" r="1.7" fill="#ffffff" fill-opacity="0.65" />
      <circle cx="64" cy="16" r="3.6" fill="#ef4444" />
      <circle cx="70" cy="19" r="3.2" fill="#dc2626" />
      <circle cx="64" cy="22" r="3" fill="#b91c1c" />
      <path d="M20 22 L12 42 L22 36 L26 22 Z" fill="#991b1b" />
      <path d="M28 20 L44 32 L34 34 L25 22 Z" fill="#991b1b" />
      <ellipse cx="17" cy="16" rx="11" ry="6.5" transform="rotate(-24 17 16)" :fill="gurl('pcRed')" />
      <ellipse cx="33" cy="13" rx="11" ry="6.5" transform="rotate(14 33 13)" :fill="gurl('pcRed')" />
      <circle cx="24" cy="16" r="5" fill="#ef4444" />
    </g>
  </svg>
</template>

<style scoped>
/* 1. Top Snow Icicles */
.xmas-top-icicles {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 3;
  display: flex;
  justify-content: space-between;
  pointer-events: none;
  overflow: hidden;
}

.icicle-svg {
  width: clamp(160px, 22vw, 280px);
  height: auto;
  flex-shrink: 0;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.16));
}

/* 2. Dangling Fairy String Lights */
.xmas-string-lights {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 3;
  pointer-events: none;
  overflow: hidden;
  line-height: 0;
}

.string-lights-svg {
  width: 100%;
  height: clamp(48px, 4.2vw, 84px);
  display: block;
}

.bulb-twinkle-a {
  animation: xmas-twinkle 2.8s ease-in-out infinite;
}

.bulb-twinkle-b {
  animation: xmas-twinkle 3.4s ease-in-out -1.1s infinite;
}

.bulb-twinkle-c {
  animation: xmas-twinkle 3.1s ease-in-out -2.2s infinite;
}

@keyframes xmas-twinkle {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.62;
  }
}

/* 3–12. Individual 3D Props */
.xmas-peeking-santa {
  width: 44px;
  height: auto;
  display: block;
  pointer-events: none;
  filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.25));
}

.xmas-santa-wave-3d {
  width: 82px;
  height: auto;
  display: block;
  pointer-events: none;
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.25));
}

.xmas-santa-hat {
  width: 30px;
  height: auto;
  display: block;
  pointer-events: none;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.22));
}

.xmas-tree-3d {
  width: 132px;
  height: 132px;
  display: block;
  flex-shrink: 0;
  pointer-events: none;
  filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.28));
}

.xmas-snowman-3d {
  width: 68px;
  height: auto;
  display: block;
  pointer-events: none;
  filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.22));
}

.xmas-wreath-3d,
.xmas-bell-3d {
  width: 64px;
  height: 64px;
  display: block;
  pointer-events: none;
  filter: drop-shadow(0 5px 10px rgba(17, 25, 23, 0.14));
}

.xmas-candy-cane-3d {
  width: 52px;
  height: auto;
  display: block;
  pointer-events: none;
  filter: drop-shadow(0 5px 10px rgba(17, 25, 23, 0.14));
}

/* Gift Boxes (reusable inline or floating) */
.xmas-floating-gift {
  width: 64px;
  height: 64px;
  display: block;
  pointer-events: none;
  filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.22));
}

/* 13. Hero Bottom Snow Bank (visible across desktop, laptop, tablet & mobile) */
.xmas-hero-snow-bank {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 3;
  pointer-events: none;
}

.snow-bank-props {
  position: relative;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  transform: translateY(12px);
}

.snow-bank-left-group,
.snow-bank-right-group,
.snow-bank-center-group {
  display: flex;
  align-items: flex-end;
  gap: 6px;
}

.snow-bank-center-group {
  gap: 36px;
  padding-bottom: 2px;
}

.sb-wrap {
  flex-shrink: 0;
  line-height: 0;
}

.sb-wrap :deep(svg) {
  width: 100%;
  height: auto;
  display: block;
}

.sb-wrap--tree {
  width: 78px;
}

.sb-wrap--gift {
  width: 36px;
  transform: translateY(-2px);
}

.sb-wrap--mini-tree {
  width: 48px;
  transform: translateY(-1px);
}

.sb-wrap--center-gift {
  width: 34px;
  transform: translateY(-2px);
}

.sb-wrap--center-ginger {
  width: 34px;
  transform: translateY(-1px);
}

.sb-wrap--center-candy {
  width: 32px;
  transform: translateY(-2px);
}

.sb-wrap--center-stocking {
  width: 34px;
  transform: translateY(-1px);
}

.sb-wrap--santa {
  width: 60px;
}

.sb-wrap--snowman {
  width: 50px;
  transform: translateY(2px);
}

.snow-drift-svg {
  width: 100%;
  height: 24px;
  display: block;
}

/* 14. Section Divider */
.xmas-section-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  max-width: 320px;
  margin: 0 auto 24px;
  pointer-events: none;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(184, 141, 62, 0.45), transparent);
}

.divider-emblem {
  flex-shrink: 0;
}

/* 15. Footer Snow Top Edge */
.xmas-footer-snow {
  position: absolute;
  top: -1px;
  left: 0;
  right: 0;
  z-index: 2;
  pointer-events: none;
  line-height: 0;
}

.footer-snow-svg {
  width: 100%;
  height: 22px;
  display: block;
}

@media (min-width: 1440px) {
  .snow-bank-props {
    max-width: 1520px;
    padding: 0 32px;
    transform: translateY(14px);
  }

  .sb-wrap--tree {
    width: 92px;
  }

  .sb-wrap--gift {
    width: 42px;
  }

  .sb-wrap--mini-tree {
    width: 56px;
  }

  .sb-wrap--santa {
    width: 70px;
  }

  .sb-wrap--snowman {
    width: 58px;
  }

  .snow-drift-svg {
    height: 28px;
  }
}

@media (max-width: 960px) {
  .icicle-svg {
    width: 144px;
  }

  .string-lights-svg {
    height: 44px;
  }

  .snow-bank-props {
    padding: 0 16px;
    transform: translateY(10px);
  }

  .snow-bank-center-group {
    display: none;
  }

  .sb-wrap--tree {
    width: 68px;
  }

  .sb-wrap--gift {
    width: 32px;
  }

  .sb-wrap--mini-tree {
    width: 42px;
  }

  .sb-wrap--santa {
    width: 54px;
  }

  .sb-wrap--snowman {
    width: 46px;
  }

  .snow-drift-svg {
    height: 20px;
  }
}

@media (max-width: 640px) {
  .icicle-svg {
    width: 108px;
  }

  .string-lights-svg {
    height: 40px;
  }

  .snow-bank-props {
    padding: 0 12px;
    transform: translateY(8px);
  }

  .sb-wrap--mini-tree {
    display: none;
  }

  .sb-wrap--tree {
    width: 58px;
  }

  .sb-wrap--gift {
    width: 28px;
  }

  .sb-wrap--santa {
    width: 46px;
  }

  .sb-wrap--snowman {
    width: 40px;
  }

  .snow-drift-svg {
    height: 16px;
  }
}

/* 16–22. Hanging & Tree Ornaments */
.xmas-bauble-cluster {
  width: 108px;
  height: auto;
  display: block;
  pointer-events: none;
  transform-origin: 50% 0%;
  animation: xmas-cluster-sway 6.4s ease-in-out infinite;
  filter: drop-shadow(0 8px 14px rgba(0, 0, 0, 0.22));
}

.xmas-bauble-cluster--right {
  animation-delay: -2.7s;
}

@keyframes xmas-cluster-sway {
  0%,
  100% {
    transform: rotate(-1.6deg);
  }
  50% {
    transform: rotate(1.6deg);
  }
}

.xmas-star-ornament-3d {
  width: 60px;
  height: auto;
  display: block;
  pointer-events: none;
  transform-origin: 50% 0%;
  animation: xmas-gentle-sway 5.2s ease-in-out infinite;
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.2));
}

.xmas-stocking-3d {
  width: 56px;
  height: auto;
  display: block;
  pointer-events: none;
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.18));
}

.xmas-gingerbread-3d {
  width: 54px;
  height: auto;
  display: block;
  pointer-events: none;
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.18));
}

.xmas-snowflake-ornament-3d {
  width: 60px;
  height: auto;
  display: block;
  pointer-events: none;
  transform-origin: 50% 0%;
  animation: xmas-gentle-sway 6s ease-in-out -1.8s infinite;
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.16));
}

.xmas-pine-corner {
  width: 112px;
  height: auto;
  display: block;
  pointer-events: none;
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.2));
}

.ornament-sway-a {
  transform-box: fill-box;
  transform-origin: 50% 0%;
  animation: xmas-bauble-bob 4.8s ease-in-out infinite;
}

.ornament-sway-b {
  transform-box: fill-box;
  transform-origin: 50% 0%;
  animation: xmas-bauble-bob 5.6s ease-in-out -1.5s infinite;
}

.ornament-sway-c {
  transform-box: fill-box;
  transform-origin: 50% 0%;
  animation: xmas-bauble-bob 4.4s ease-in-out -2.8s infinite;
}

@keyframes xmas-gentle-sway {
  0%,
  100% {
    transform: rotate(-2.5deg);
  }
  50% {
    transform: rotate(2.5deg);
  }
}

@keyframes xmas-bauble-bob {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.94;
  }
}

@media (prefers-reduced-motion: reduce) {
  .bulb-twinkle-a,
  .bulb-twinkle-b,
  .bulb-twinkle-c,
  .xmas-star-ornament-3d,
  .xmas-snowflake-ornament-3d,
  .ornament-sway-a,
  .ornament-sway-b,
  .ornament-sway-c {
    animation: none;
  }
}
</style>
