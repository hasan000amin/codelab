<template>
  <!-- Spaceship loading indicator: a rocket streaks under the navbar while
       the page changes. Driven by Nuxt's shared loading indicator, so it
       follows real route changes (progress 0-100, instant start). -->
  <div class="ship-loader" :class="{ 'is-loading': isLoading }" aria-hidden="true">
    <div class="ship-loader__trail" :style="{ width: progress + '%' }" />
    <div class="ship-loader__ship" :style="{ left: progress + '%' }">
      <svg viewBox="0 0 72 36" fill="none" role="presentation">
        <path class="ship-loader__flame" d="M17 14 L3 18 L17 22 Z" fill="#ffb454" />
        <path class="ship-loader__flame-inner" d="M17 15.5 L8 18 L17 20.5 Z" fill="#ff5a3c" />
        <path d="M25 10 L18 2 L31 10 Z" fill="#1fd8c6" />
        <path d="M25 26 L18 34 L31 26 Z" fill="#1fd8c6" />
        <rect x="16" y="10" width="38" height="16" rx="8" fill="#eef7f5" />
        <path d="M54 10 L68 18 L54 26 Z" fill="#ff5a3c" />
        <circle cx="43" cy="18" r="4.5" fill="#1fd8c6" stroke="#0a1a29" stroke-width="1.5" />
        <circle cx="41.5" cy="16.5" r="1.4" fill="#eef7f5" />
      </svg>
    </div>
  </div>
</template>

<script setup>
const { progress, isLoading } = useLoadingIndicator({ throttle: 0, duration: 2000 })
</script>

<style scoped>
.ship-loader {
  position: fixed;
  top: 68px;
  left: 0;
  right: 0;
  height: 30px;
  pointer-events: none;
  z-index: 999999;
  opacity: 0;
  transition: opacity 0.3s;
}
.ship-loader.is-loading {
  opacity: 1;
}
.ship-loader__trail {
  position: absolute;
  top: 0;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, rgba(31, 216, 198, 0), #1fd8c6);
  box-shadow: 0 0 10px rgba(31, 216, 198, 0.7);
  border-radius: 0 3px 3px 0;
}
.ship-loader__ship {
  position: absolute;
  top: 1px;
  width: 44px;
  transform: translateX(-50%);
}
.ship-loader__ship svg {
  display: block;
  width: 100%;
  height: auto;
  filter: drop-shadow(0 0 6px rgba(31, 216, 198, 0.6));
  animation: ship-bob 0.5s ease-in-out infinite alternate;
}
@keyframes ship-bob {
  from {
    transform: translateY(-1.5px) rotate(-2deg);
  }
  to {
    transform: translateY(1.5px) rotate(1deg);
  }
}
.ship-loader__flame,
.ship-loader__flame-inner {
  transform-box: fill-box;
  transform-origin: right center;
  animation: flame-flicker 0.16s ease-in-out infinite alternate;
}
@keyframes flame-flicker {
  from {
    transform: scaleX(0.75);
    opacity: 0.85;
  }
  to {
    transform: scaleX(1.15);
    opacity: 1;
  }
}
</style>
