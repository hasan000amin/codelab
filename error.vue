<template>
  <div>
    <SiteHeader />
    <main id="app">
      <section class="page" data-page="error">
        <div class="wrap">
          <div class="pagehead">
            <p class="mono kicker">404 // Signal Lost</p>
            <h1>Page not found</h1>
            <p>
              This sector of the universe doesn't exist — or it drifted away.
              Head back home and try another route.
            </p>
            <div class="cta-row" style="margin-top: 26px">
              <NuxtLink class="btn btn-primary" to="/">Back to Home</NuxtLink>
              <NuxtLink class="btn btn-ghost" to="/games">Explore Games</NuxtLink>
            </div>
          </div>
        </div>
        <div style="height: 120px" />
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<script setup>
defineProps({ error: Object })
useHead({ title: 'Page Not Found | Codelab Game Studio' })
</script>
