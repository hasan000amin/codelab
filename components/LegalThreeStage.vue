<template>
  <!-- One 3D stage per legal/games hero. The variant picks the scene:
       'privacy' = black hole, 'terms' = starship traffic,
       'games' = alien invasion. Rendered client-only. -->
  <div class="three-legal" :data-three-legal="variant" ref="containerRef" aria-hidden="true" />
</template>

<script setup>
import { createLegalStage } from '~/utils/legalStage'

const props = defineProps({
  variant: { type: String, required: true }
})

const containerRef = ref(null)
let destroy = null

onMounted(() => {
  const container = containerRef.value
  if (!container) return
  try {
    destroy = createLegalStage(container, props.variant)
  } catch (e) {
    /* decorative layer: never break the page */
  }
})

onBeforeUnmount(() => {
  if (destroy) destroy()
})
</script>
