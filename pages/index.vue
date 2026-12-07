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
        <div role="listitem"><b>3</b><span>Games in the universe</span></div>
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

      <article class="feature">
        <img loading="lazy" decoding="async" src="/assets/feature.webp" alt="A starship flying low over a crimson alien planet with giant mushroom rock formations and glowing turquoise flora">
        <div class="body">
          <p class="mono" style="color:var(--amber)">Flagship Title // Now Boarding</p>
          <h3 style="margin-top:10px">Stellar Drift: Odyssey</h3>
          <p>Our flagship exploration odyssey. Pilot the Nexus Explorer across a living galaxy of crimson deserts, glowing fungal forests, and oceans that hide entire civilizations.</p>
          <ul class="feat">
            <li>Procedural planets, creatures, and star systems</li>
            <li>Starship flight, ground exploration, and base building</li>
            <li>Free to play on Android, with optional in-app purchases</li>
          </ul>
          <NuxtLink class="btn btn-primary" to="/games">See All Games</NuxtLink>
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
        <p><strong style="color:#fff">Playing on Android?</strong> All Codelab Game Studio titles are published on Google Play. Our <NuxtLink to="/privacy">Privacy Policy</NuxtLink> and <NuxtLink to="/terms">Terms of Service</NuxtLink> explain exactly what data our games use and the rules that apply when you play.</p>
      </div>
    </div>
  </section>
</section>
</template>

<script setup>
useSeoMeta({
  title: 'Codelab Game Studio',
  description: 'Codelab Game Studio is an independent game studio crafting vast space exploration adventures for Android on Google Play. Explore infinite worlds, discover alien life, and build your frontier.',
  ogTitle: 'Codelab Game Studio',
  ogDescription: 'Codelab Game Studio is an independent game studio crafting vast space exploration adventures for Android on Google Play. Explore infinite worlds, discover alien life, and build your frontier.'
})
</script>
