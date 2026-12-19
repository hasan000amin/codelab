<template>
<section class="page" data-page="neko-sora">
  <div class="wrap">
    <div class="pagehead">
      <p class="mono kicker">Latest Release // Available Now</p>
      <h1>Nekosora: Find Hidden Cats</h1>
      <p>Find every cat tucked into 100 twilight worlds, one quiet scene at a time.</p>
    </div>

    <img class="jr-banner" src="/assets/nekosora-banner.webp" alt="Nekosora feature graphic: a cream cat with a crescent moon collar sitting under a golden twilight sky" fetchpriority="high">

    <div class="jr-intro">
      <img class="jr-icon" src="/assets/nekosora-icon.webp" alt="Nekosora app icon: a cream cat with a crescent moon collar against a twilight sky">
      <div class="jr-intro-body">
        <div class="tags"><span class="tag hot">Released</span><span class="tag hot">Available Now</span><span class="tag">Hidden Object</span><span class="tag">Casual</span><span class="tag">Android</span><span class="tag">Free</span></div>
        <p>Nekosora: Find Hidden Cats is a calm hidden object game set in 100 twilight worlds in an anime style. Cats rest on rooftops, bridges, station platforms, and garden paths, blended into each scene. Zoom in, look closely, and tap each cat you find.</p>
        <p>Our latest release from Codelab Game Studio, free to play in English or Indonesian, in full screen portrait.</p>
        <div class="jr-cta">
          <a class="gp-badge" href="https://play.google.com/store/apps/details?id=id.my.codelab.nekosora" target="_blank" rel="noopener"><img src="/assets/google-play-badge.png" alt="Get it on Google Play" width="180" height="70" loading="lazy" decoding="async"></a>
          <NuxtLink class="btn btn-ghost" to="/games">All Games</NuxtLink>
        </div>
      </div>
    </div>

    <p class="mono kicker" style="margin-top:56px">How It Plays</p>
    <h2 class="title">Spot every cat in the twilight</h2>
    <div class="grid2" style="margin-top:26px">
      <article class="game-card">
        <div class="body">
          <h3>100 Twilight Worlds, 10 Stages</h3>
          <p>Play through 100 levels across 10 stages, from a seaside station and a sakura bridge to rice terraces, an onsen village, and a sky chapel. Every level is a new scene to explore.</p>
        </div>
      </article>
      <article class="game-card">
        <div class="body">
          <h3>More Cats as You Go</h3>
          <p>Each level hides at least 10 cats, and the count rises to 20 in later levels. The cats are camouflaged into the scenery, so a careful eye matters more than speed.</p>
        </div>
      </article>
      <article class="game-card">
        <div class="body">
          <h3>Zoom, Hint, and Glowing Pawprints</h3>
          <p>Pinch to zoom and drag to look around each scene. When you are stuck, a hint draws a golden circle and zooms to the area. Every cat you find is marked with a glowing pawprint.</p>
        </div>
      </article>
      <article class="game-card">
        <div class="body">
          <h3>Collection and Gallery</h3>
          <p>Found cats join your collection, and finished scenes stay in the gallery to revisit. Premium removes ads, opens all levels, and gives unlimited hints.</p>
        </div>
      </article>
    </div>

    <p class="mono kicker" style="margin-top:56px">Screenshots</p>
    <h2 class="title">From the Google Play listing</h2>
    <div class="jr-shots">
      <img loading="lazy" decoding="async" src="/assets/nekosora-shot-1.webp" alt="Gameplay: cats hidden around a seaside station platform at twilight, with found cats marked by glowing pawprints">
      <img loading="lazy" decoding="async" src="/assets/nekosora-shot-2.webp" alt="Gameplay: cats blended into a sakura bridge scene over a quiet river">
      <img loading="lazy" decoding="async" src="/assets/nekosora-shot-3.webp" alt="World select: twilight scenes including Sakura Bridge, Onsen Village, Rice Terraces, Clock Tower, Floating Island, and Sky Chapel">
      <img loading="lazy" decoding="async" src="/assets/nekosora-shot-4.webp" alt="Premium screen: no ads, all 100 levels open, and unlimited hints">
    </div>

    <div class="notice">
      <p><strong style="color:#fff">Quick facts:</strong> Free to play &bull; English &amp; Indonesian &bull; 100 levels, 10 stages &bull; Premium removes ads, opens all levels, and gives unlimited hints</p>
      <p style="margin-top:10px">Nekosora: Find Hidden Cats is covered by our <NuxtLink to="/privacy">Privacy Policy</NuxtLink> and <NuxtLink to="/terms">Terms of Service</NuxtLink>.</p>
    </div>
  </div>
</section>
</template>

<script setup>
const playUrl = 'https://play.google.com/store/apps/details?id=id.my.codelab.nekosora'
useSeoMeta({
  title: 'Nekosora: Find Hidden Cats | Codelab Game Studio',
  description: 'Nekosora: Find Hidden Cats is out now on Google Play. Find hidden cats across 100 twilight worlds and 10 stages, free to play in English or Indonesian.',
  ogTitle: 'Nekosora: Find Hidden Cats | Codelab Game Studio',
  ogDescription: 'Nekosora: Find Hidden Cats is out now on Google Play. Find hidden cats across 100 twilight worlds and 10 stages, free to play in English or Indonesian.',
  ogImage: 'https://codelab.my.id/assets/nekosora-banner.webp'
})
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': ['VideoGame', 'MobileApplication'],
        name: 'Nekosora: Find Hidden Cats',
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
.jr-shots{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:26px}
.jr-shots img{width:100%;border:1px solid var(--line-soft);border-radius:14px;display:block}
@media(max-width:880px){.jr-shots{grid-template-columns:repeat(2,1fr)} .jr-intro{flex-direction:column} .jr-icon{width:80px;height:80px}}
</style>
