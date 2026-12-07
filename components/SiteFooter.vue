<template>
  <footer>
    <div class="wrap">
      <div class="foot-grid">
        <div>
          <h4>Codelab Game Studio</h4>
          <p>
            An independent game studio crafting procedural space exploration adventures for Android.
            Every world is generated, every discovery is a first.
          </p>
          <p>
            Contact us:
            <a href="mailto:support@codelab.my.id" style="display: inline; padding: 0; min-height: 0">
              support@codelab.my.id
            </a>
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <NuxtLink to="/">Home</NuxtLink><br />
          <NuxtLink to="/about">About</NuxtLink><br />
          <NuxtLink to="/games">Games</NuxtLink>
        </div>
        <div>
          <h4>Legal</h4>
          <NuxtLink to="/privacy">Privacy Policy</NuxtLink><br />
          <NuxtLink to="/terms">Terms of Service</NuxtLink>
        </div>
      </div>
      <div class="foot-base">
        <span>&copy; 2026 Codelab Game Studio. All rights reserved.</span>
        <span class="mono" style="text-transform: uppercase; letter-spacing: 0.14em">
          Signal ends // See you out there, explorer
        </span>
      </div>
    </div>
  </footer>
</template>
