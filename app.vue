<template>
  <SpaceshipLoader />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup>
// Canonical URL + og:url for every route, derived from the current path.
// Trailing slash matches the sitemap and the URL GitHub Pages serves.
const route = useRoute()
const canonicalUrl = computed(() => {
  const path = route.path === '/' ? '/' : `${route.path}/`
  return `https://codelab.my.id${path}`
})
useHead(() => ({
  link: [{ rel: 'canonical', href: canonicalUrl.value }],
  meta: [{ property: 'og:url', content: canonicalUrl.value }]
}))
</script>
