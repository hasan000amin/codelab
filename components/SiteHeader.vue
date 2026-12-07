<template>
  <header class="site">
    <div class="wrap nav">
      <NuxtLink class="brand" to="/" aria-label="Codelab Game Studio, home">
        <span class="mark"><span>C</span></span>
        <span class="word">CODELAB<small>Game Studio</small></span>
      </NuxtLink>
      <button
        class="burger"
        type="button"
        aria-label="Open menu"
        :aria-expanded="navOpen ? 'true' : 'false'"
        @click="navOpen = !navOpen"
      >
        &#9776;
      </button>
      <nav class="main" :class="{ open: navOpen }" aria-label="Main navigation">
        <NuxtLink to="/" exact-active-class="active" @click="navOpen = false">Home</NuxtLink>
        <NuxtLink to="/about" active-class="active" @click="navOpen = false">About</NuxtLink>
        <NuxtLink to="/games" active-class="active" @click="navOpen = false">Games</NuxtLink>
        <NuxtLink to="/privacy" active-class="active" @click="navOpen = false">Privacy Policy</NuxtLink>
        <NuxtLink to="/terms" active-class="active" @click="navOpen = false">Terms of Service</NuxtLink>
      </nav>
    </div>
  </header>
</template>

<script setup>
const route = useRoute()
const navOpen = ref(false)
watch(
  () => route.path,
  () => {
    navOpen.value = false
  }
)
</script>
