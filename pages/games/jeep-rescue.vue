<template>
<section class="page" data-page="jeep-rescue">
  <div class="wrap">
    <div class="pagehead">
      <p class="mono kicker">First Release // Available Now</p>
      <h1>Jeep Rescue: Convoy Shooter</h1>
      <p>Rescue prisoners behind enemy lines and fly them out by helicopter!</p>
    </div>

    <img class="jr-banner" src="/assets/jeep-rescue-banner.webp" alt="Jeep Rescue feature graphic: a green military jeep in a desert canyon with the game title" fetchpriority="high">

    <div class="jr-intro">
      <img class="jr-icon" src="/assets/jeep-rescue-icon.webp" alt="Jeep Rescue app icon: a top-down military jeep carrying a red cross supply crate">
      <div class="jr-intro-body">
        <div class="tags"><span class="tag hot">Released</span><span class="tag hot">Available Now</span><span class="tag">Top-Down Action</span><span class="tag">Rescue</span><span class="tag">Android</span><span class="tag">Free</span></div>
        <p>Jeep Rescue: Convoy Shooter is a top-down action game inspired by classic arcade rescue missions. Drive your jeep deep behind enemy lines, break into the barracks, pick up the prisoners, and get them to the helipad before the helicopter leaves without you.</p>
        <p>Our first released game from Codelab Game Studio — free to play, fully offline, in English and Indonesian.</p>
        <div class="jr-cta">
          <a class="gp-badge" href="https://play.google.com/store/apps/details?id=id.my.codelab.jeeprescue" target="_blank" rel="noopener"><img src="/assets/google-play-badge.png" alt="Get it on Google Play" width="180" height="70" loading="lazy" decoding="async"></a>
          <NuxtLink class="btn btn-ghost" to="/games">All Games</NuxtLink>
        </div>
      </div>
    </div>

    <p class="mono kicker" style="margin-top:56px">How It Plays</p>
    <h2 class="title">Every run is a rescue</h2>
    <div class="grid2" style="margin-top:26px">
      <article class="game-card">
        <div class="body">
          <h3>Every Mission Is a Rescue</h3>
          <p>Every mission is a rescue. The map is open: you pick your own route, the order you tackle the objectives, and how much risk you take. Your jeep carries up to four prisoners at once — load up and race them to the helipad. But your armour only takes three hits, so every run is a gamble between one more rescue and getting out alive.</p>
        </div>
      </article>
      <article class="game-card">
        <div class="body">
          <h3>40 Missions, 8 Operations</h3>
          <p>Fight through 40 missions across 8 operations: desert, savanna, jungle, riverside, canyon, highlands, an industrial foundry, and the enemy headquarters. Every mission has its own layout — open fields, ponds, rock gaps, ruins, and boss fortresses. A heavily armoured boss waits at the end of each operation.</p>
        </div>
      </article>
      <article class="game-card">
        <div class="body">
          <h3>Fight Your Way Out</h3>
          <p>Your machine gun fires in the direction you drive, and your grenades upgrade into missiles and rockets. Enemy soldiers, guard tanks, and patrol trucks stand between you and the prisoners. A floating joystick keeps the two-thumb controls exactly where your thumbs are.</p>
        </div>
      </article>
      <article class="game-card">
        <div class="body">
          <h3>Endless Convoy Mode</h3>
          <p>Finish all 40 missions — or unlock it with Premium — and Endless Convoy Mode opens up. One jeep, one road, and enemies that keep getting harder. How far can your convoy go?</p>
        </div>
      </article>
    </div>

    <p class="mono kicker" style="margin-top:56px">Gameplay</p>
    <h2 class="title">Straight from the game</h2>
    <div class="jr-shots">
      <img loading="lazy" decoding="async" src="/assets/jeep-rescue-shot-1.webp" alt="Gameplay: the jeep drives down a jungle road toward the helipad, with the floating joystick and grenade button on screen">
      <img loading="lazy" decoding="async" src="/assets/jeep-rescue-shot-2.webp" alt="Operations map: mission nodes along the road through OP 3 Jungle and OP 4 Riverside, each ending in a boss fight">
      <img loading="lazy" decoding="async" src="/assets/jeep-rescue-shot-3.webp" alt="Main menu: Rescue Convoy with Play and Endless Convoy buttons and rescue stats">
      <img loading="lazy" decoding="async" src="/assets/jeep-rescue-shot-4.webp" alt="Gameplay: the jeep reaches the helipad while enemy tanks patrol the road">
      <img loading="lazy" decoding="async" src="/assets/jeep-rescue-shot-5.webp" alt="Gameplay: the jeep sneaks past a tank guarding the enemy barracks to pick up prisoners">
    </div>

    <div class="notice">
      <p><strong style="color:#fff">Quick facts:</strong> Free to play &bull; Play fully offline &bull; English &amp; Indonesian &bull; Premium unlocks all missions + Endless mode &bull; Content rating: Everyone</p>
      <p style="margin-top:10px">Jeep Rescue: Convoy Shooter is covered by our <NuxtLink to="/privacy-policy">Privacy Policy</NuxtLink> and <NuxtLink to="/terms-of-service">Terms of Service</NuxtLink>.</p>
    </div>
  </div>
</section>
</template>

<script setup>
const playUrl = 'https://play.google.com/store/apps/details?id=id.my.codelab.jeeprescue'
useSeoMeta({
  title: 'Jeep Rescue: Convoy Shooter | Codelab Game Studio',
  description: 'Rescue prisoners behind enemy lines and fly them out by helicopter! Jeep Rescue: Convoy Shooter is out now on Google Play — 40 missions across 8 operations, free to play and fully offline.',
  ogTitle: 'Jeep Rescue: Convoy Shooter | Codelab Game Studio',
  ogDescription: 'Rescue prisoners behind enemy lines and fly them out by helicopter! Jeep Rescue: Convoy Shooter is out now on Google Play — 40 missions across 8 operations, free to play and fully offline.',
  ogImage: 'https://codelab.my.id/assets/jeep-rescue-banner.webp'
})
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': ['VideoGame', 'MobileApplication'],
        name: 'Jeep Rescue: Convoy Shooter',
        applicationCategory: 'Game',
        operatingSystem: 'Android',
        inLanguage: ['en', 'id'],
        contentRating: 'Everyone',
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
.jr-shots{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-top:26px}
.jr-shots img{width:100%;border:1px solid var(--line-soft);border-radius:14px;display:block}
@media(max-width:880px){.jr-shots{grid-template-columns:repeat(2,1fr)} .jr-intro{flex-direction:column} .jr-icon{width:80px;height:80px}}
</style>
