<template>
<section class="page" data-page="sunny-spot">
  <div class="wrap">
    <div class="pagehead">
      <p class="mono kicker">New Release // Available Now</p>
      <h1>Sunny Spot: Cat Logic</h1>
      <p>Every cat needs its sunny spot. One per row, one per column, one per color, and no touching.</p>
    </div>

    <img class="jr-banner" src="/assets/sunny-spot-banner.webp" alt="Sunny Spot feature graphic: cats sitting one per cell on a colorful logic grid in warm sunlight" fetchpriority="high">

    <div class="jr-intro">
      <img class="jr-icon" src="/assets/sunny-spot-icon.webp" alt="Sunny Spot app icon: an orange cat sitting in a sunny spot on a colorful puzzle grid">
      <div class="jr-intro-body">
        <div class="tags"><span class="tag hot">Released</span><span class="tag hot">Available Now</span><span class="tag">Cat Logic Puzzle</span><span class="tag">Casual</span><span class="tag">Android</span><span class="tag">Free</span></div>
        <p>Sunny Spot: Cat Logic is a relaxing cat logic puzzle where every cat needs the right place. Place exactly one cat in every row, every column, and every colored region, with no two cats touching, even diagonally. Every puzzle has exactly one solution.</p>
        <p>Our second released game from Codelab Game Studio, free to play, works offline, in English or Indonesian.</p>
        <div class="jr-cta">
          <a class="gp-badge" href="https://play.google.com/store/apps/details?id=id.my.codelab.sunnyspot" target="_blank" rel="noopener"><img src="/assets/google-play-badge.png" alt="Get it on Google Play" width="180" height="70" loading="lazy" decoding="async"></a>
          <NuxtLink class="btn btn-ghost" to="/games">All Games</NuxtLink>
        </div>
      </div>
    </div>

    <p class="mono kicker" style="margin-top:56px">How It Plays</p>
    <h2 class="title">One cat, one sunny spot</h2>
    <div class="grid2" style="margin-top:26px">
      <article class="game-card">
        <div class="body">
          <h3>One Cat Per Row, Column, and Color</h3>
          <p>The rule is simple to learn and satisfying to solve. Exactly one cat belongs in every row, every column, and every colored region on the board. Find the one arrangement where every cat gets its own sunny spot.</p>
        </div>
      </article>
      <article class="game-card">
        <div class="body">
          <h3>No Touching, Even Diagonally</h3>
          <p>Cats like their space. No two cats may touch each other, not even corner to corner. That one extra rule turns a simple placement into a real logic puzzle, and every board has exactly one solution.</p>
        </div>
      </article>
      <article class="game-card">
        <div class="body">
          <h3>100 Levels, 10 Stages</h3>
          <p>Play through 100 levels across 10 themed stages, with grids growing from 6x6 to 9x9. Early boards teach the rules gently, later boards ask for careful deduction on every move.</p>
        </div>
      </article>
      <article class="game-card">
        <div class="body">
          <h3>Relaxing and Offline</h3>
          <p>No timers rushing you and no connection needed. Sunny Spot works fully offline, in English or Indonesian, so it fits a quiet break anywhere. Premium unlocks all levels and removes ads.</p>
        </div>
      </article>
    </div>

    <div class="notice">
      <p><strong style="color:#fff">Quick facts:</strong> Free to play &bull; Works offline &bull; English &amp; Indonesian &bull; 100 levels, 10 stages &bull; Premium unlocks all levels and removes ads</p>
      <p style="margin-top:10px">Sunny Spot: Cat Logic is covered by our <NuxtLink to="/privacy">Privacy Policy</NuxtLink> and <NuxtLink to="/terms">Terms of Service</NuxtLink>.</p>
    </div>
  </div>
</section>
</template>

<script setup>
const playUrl = 'https://play.google.com/store/apps/details?id=id.my.codelab.sunnyspot'
useSeoMeta({
  title: 'Sunny Spot: Cat Logic | Codelab Game Studio',
  description: 'Every cat needs its sunny spot. Sunny Spot: Cat Logic is out now on Google Play, a relaxing cat logic puzzle with 100 levels across 10 stages, free to play and offline in English or Indonesian.',
  ogTitle: 'Sunny Spot: Cat Logic | Codelab Game Studio',
  ogDescription: 'Every cat needs its sunny spot. Sunny Spot: Cat Logic is out now on Google Play, a relaxing cat logic puzzle with 100 levels across 10 stages, free to play and offline in English or Indonesian.',
  ogImage: 'https://codelab.my.id/assets/sunny-spot-banner.webp'
})
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': ['VideoGame', 'MobileApplication'],
        name: 'Sunny Spot: Cat Logic',
        applicationCategory: 'Game',
        operatingSystem: 'Android',
        inLanguage: ['en', 'id'],
        author: {
          '@type': 'Organization',
          name: 'Codelab Game Studio',
          url: 'https://codelab.my.id/'
        },
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        url: playUrl
      })
    }
  ]
})
</script>

<style scoped>
.jr-banner{display:block;width:100%;border:1px solid var(--line);border-radius:var(--radius);margin-top:18px}
.jr-intro{display:flex;gap:24px;align-items:flex-start;margin-top:28px}
.jr-icon{width:96px;height:96px;border-radius:20px;border:1px solid var(--line-soft);flex:none}
.jr-intro-body p{color:var(--muted);margin:0 0 14px}
.jr-intro-body .tags{margin-top:0}
.jr-cta{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:20px}
.gp-badge{display:inline-flex}
.gp-badge img{display:block;height:56px;width:auto}
@media(max-width:880px){.jr-intro{flex-direction:column} .jr-icon{width:80px;height:80px}}
</style>
