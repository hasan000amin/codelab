// Codelab Game Studio — Nuxt 3 port of the static site (codelab.my.id).
// Static hosting on GitHub Pages: every route is prerendered to a real
// HTML file, custom domain at the root (baseURL '/').
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  ssr: true,
  app: {
    baseURL: '/',
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Codelab Game Studio',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'color-scheme', content: 'dark' },
        {
          name: 'description',
          content:
            'Codelab Game Studio is an independent game studio crafting vast space exploration adventures for Android on Google Play. Explore infinite worlds, discover alien life, and build your frontier.'
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Codelab Game Studio' },
        { property: 'og:image', content: 'https://codelab.my.id/assets/hero-bg.webp' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://codelab.my.id/assets/hero-bg.webp' }
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Codelab Game Studio',
            url: 'https://codelab.my.id/',
            description:
              'Codelab Game Studio is an independent game studio crafting vast space exploration adventures for Android on Google Play.'
          })
        }
      ],
      link: [
        {
          rel: 'icon',
          type: 'image/svg+xml',
          href: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23060e17'/%3E%3Ccircle cx='32' cy='30' r='13' fill='%231fd8c6'/%3E%3Ccircle cx='27' cy='25' r='4' fill='%23ffb454' opacity='.85'/%3E%3Ccircle cx='37' cy='35' r='3' fill='%23ff5a3c' opacity='.8'/%3E%3Cellipse cx='32' cy='34' rx='24' ry='7' fill='none' stroke='%23ffb454' stroke-width='3.5' transform='rotate(-18 32 34)'/%3E%3Ccircle cx='52' cy='12' r='2.2' fill='%23ffffff'/%3E%3Ccircle cx='10' cy='14' r='1.6' fill='%23ffffff' opacity='.8'/%3E%3C/svg%3E"
        },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Michroma&family=Exo+2:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Share+Tech+Mono&display=swap'
        }
      ]
    }
  },
  css: ['~/assets/css/main.css'],
  routeRules: {
    '/privacy-policy': { redirect: '/privacy' },
    '/terms-of-service': { redirect: '/terms' }
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/about', '/games', '/games/jeep-rescue', '/games/sunny-spot', '/games/neko-sora', '/privacy', '/terms']
    }
  }
})
