<template>
  <!-- The hero planet canvas lives here; CSS (#three-hero) positions it
       absolutely over the hero art. Rendered client-only: WebGL never runs
       during prerendering. -->
  <div id="three-hero" ref="containerRef" aria-hidden="true" />
</template>

<script setup>
import { createHeroScene } from '~/utils/heroScene'

const containerRef = ref(null)
let destroy = null

onMounted(() => {
  const container = containerRef.value
  if (!container) return
  const hero = container.parentElement
  const toggle = document.getElementById('orbitToggle')
  try {
    destroy = createHeroScene(container, hero, toggle)
  } catch (e) {
    /* decorative layer: never break the page */
  }
})

onBeforeUnmount(() => {
  if (destroy) destroy()
})
</script>
