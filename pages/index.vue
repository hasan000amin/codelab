<template>
<section class="page" data-page="home">
  <div class="hero" id="hero">
    <img class="bg" src="/assets/hero-bg.webp" alt="An explorer in a white and orange spacesuit standing on a teal alien plain, looking at a giant ringed planet, with a red starship nearby">
    <ClientOnly><HeroThree /></ClientOnly>
    <div class="wrap hero-in">
      <p class="mono coord">Galactic Coordinates // 07.44 : PYXIS-07 : Signal Locked</p>
      <h1>Explore <em>infinite</em> worlds</h1>
      <p class="lede">Codelab Game Studio builds space exploration games where no two planets are ever the same. Land anywhere, discover alien life nobody has seen before, and chart a universe that keeps going long after you put the phone down.</p>
      <div class="cta-row">
        <NuxtLink class="btn btn-primary" to="/games">Explore Our Games</NuxtLink>
        <NuxtLink class="btn btn-ghost" to="/about">About the Studio</NuxtLink>
      </div>
      <div class="hud" role="list" aria-label="Studio highlights">
        <div role="listitem"><b>18 Quintillion</b><span>Procedural planets</span></div>
        <div role="listitem"><b>3</b><span>Games released</span></div>
        <div role="listitem"><b>Android</b><span>On Google Play</span></div>
      </div>
      <div class="orbit-bar">
        <span class="mono orbit-hint">Live 3D // Drag the planet to spin it</span>
        <button type="button" class="orbit-btn" id="orbitToggle" aria-pressed="false">Pause orbit</button>
      </div>
    </div>
  </div>

  <section class="block">
    <div class="wrap">
      <p class="mono kicker">The Codelab Way</p>
      <h2 class="title">Built for explorers, not tourists</h2>
      <p class="sub">Every world in our games is generated, not placed by hand. Terrain, weather, creatures, and flora are grown from a seed, so your discovery is genuinely yours.</p>
      <div class="grid3">
        <article class="pillar">
          <div class="dia"></div>
          <h3>Seamless Exploration</h3>
          <p>Fly from deep space straight down to a planet surface with no loading screens and no invisible walls. If you can see it on the horizon, you can walk to it.</p>
        </article>
        <article class="pillar">
          <div class="dia"></div>
          <h3>Discover and Catalog</h3>
          <p>Scan creatures, plants, and minerals to build your own discovery log. Name your finds, upload them, and earn rewards for every first discovery.</p>
        </article>
        <article class="pillar">
          <div class="dia"></div>
          <h3>Survive and Build</h3>
          <p>Gather resources, upgrade your suit and starship, and raise outposts on the frontier. Harsh worlds reward explorers who come prepared.</p>
        </article>
      </div>

      <article class="showcase">
        <img class="showcase-banner" loading="lazy" decoding="async" src="/assets/jeep-rescue-banner.webp" alt="Jeep Rescue feature graphic: a green military jeep in a desert canyon with the game title">
        <div class="showcase-body">
          <div class="showcase-head">
            <img class="showcase-icon" loading="lazy" decoding="async" src="/assets/jeep-rescue-icon.webp" alt="Jeep Rescue app icon: a top-down military jeep carrying a red cross supply crate">
            <div>
              <p class="mono" style="color:var(--amber)">First Release // Available Now on Google Play</p>
              <h3 style="margin-top:10px">Jeep Rescue: Convoy Shooter</h3>
              <div class="tags"><span class="tag hot">Released</span><span class="tag hot">Available Now</span><span class="tag">Top-Down Action</span><span class="tag">Rescue</span><span class="tag">Android</span><span class="tag">Free</span></div>
            </div>
          </div>
          <p style="margin-top:18px">Our first released game. Drive your jeep deep behind enemy lines, break into the barracks, pick up the prisoners, and get them to the helipad before the helicopter leaves without you.</p>
          <ul class="feat">
            <li>40 missions across 8 operations — desert, savanna, jungle, riverside, canyon, highlands, foundry, and enemy HQ</li>
            <li>Top-down arcade rescue action — free to play, fully offline</li>
            <li>English &amp; Indonesian, on Android</li>
          </ul>
          <div class="showcase-cta">
            <a class="gp-badge" href="https://play.google.com/store/apps/details?id=id.my.codelab.jeeprescue" target="_blank" rel="noopener"><img src="/assets/google-play-badge.png" alt="Get it on Google Play" width="180" height="70" loading="lazy" decoding="async"></a>
            <NuxtLink class="btn btn-ghost" to="/games/jeep-rescue">View game details &rarr;</NuxtLink>
          </div>
        </div>
      </article>
    </div>
  </section>

  <section class="block alt">
    <div class="wrap">
      <p class="mono kicker">Field Reports</p>
      <h2 class="title">Worlds our players found first</h2>
      <div class="grid2">
        <article class="game-card">
          <img loading="lazy" decoding="async" src="/assets/game-1.webp" alt="A diver explorer swimming among glowing alien coral, jellyfish, and strange sea creatures in a deep teal ocean">
          <div class="body">
            <h3>Abyssal Frontier</h3>
            <div class="tags"><span class="tag">Underwater</span><span class="tag">Exploration</span><span class="tag hot">New</span></div>
            <p>The planets are only half the story. Dive into alien oceans, catalog bioluminescent life, and build research stations in the deep.</p>
            <NuxtLink class="textlink" to="/games">View game details &rarr;</NuxtLink>
          </div>
        </article>
        <article class="game-card">
          <img loading="lazy" decoding="async" src="/assets/game-2.webp" alt="A futuristic explorer outpost with glass domes on a lush alien valley at sunset, with a giant creature walking in the distance">
          <div class="body">
            <h3>Frontier Worlds</h3>
            <div class="tags"><span class="tag">Base Building</span><span class="tag">Survival</span></div>
            <p>Claim a valley on an uncharted world, raise your outpost dome by dome, and keep it running while the local wildlife watches.</p>
            <NuxtLink class="textlink" to="/games">View game details &rarr;</NuxtLink>
          </div>
        </article>
      </div>
      <div class="notice">
        <p><strong style="color:#fff">Playing on Android?</strong> Jeep Rescue: Convoy Shooter, Sunny Spot: Cat Logic, and our latest release Nekosora: Find Hidden Cats are available now on Google Play. More titles are in development. Our <NuxtLink to="/privacy">Privacy Policy</NuxtLink> and <NuxtLink to="/terms">Terms of Service</NuxtLink> explain exactly what data our games use and the rules that apply when you play.</p>
      </div>
    </div>
  </section>
</section>
</template>

<script setup>
useSeoMeta({
  title: 'Codelab Game Studio',
  description: 'Codelab Game Studio is an independent game studio. Jeep Rescue: Convoy Shooter, Sunny Spot: Cat Logic, and Nekosora: Find Hidden Cats are out now on Google Play for Android. More worlds are in development.',
  ogTitle: 'Codelab Game Studio',
  ogDescription: 'Codelab Game Studio is an independent game studio. Jeep Rescue: Convoy Shooter, Sunny Spot: Cat Logic, and Nekosora: Find Hidden Cats are out now on Google Play for Android. More worlds are in development.'
})
</script>
