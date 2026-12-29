<script setup lang="ts">
import { journey, navLinks, projects, site, skillGroups } from '~/data/portfolio'
// Same files the bundled @font-face rules use, preloaded so the page does not
// reflow when the hand-written and mono fonts arrive.
import caveatFont from '@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2?url'
import monoFont from '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?url'

const config = useRuntimeConfig()
const siteUrl = String(config.public.siteUrl || '').replace(/\/$/, '')
const pageUrl = `${siteUrl}/`
const ogImage = `${siteUrl}/og-image.png`

const title = `${site.sketchbook} — ${site.name}, ${site.role}`
const description =
  "Khadija El Haddad is a full stack web developer and YouCode student in Safi. Follow one hand-drawn line through her story: who is writing, her pencil case of skills, projects youCode and Bssahty, the line so far, and a note to say hello."

const ld = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  alternateName: site.sketchbook,
  url: pageUrl,
  image: ogImage,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  description,
  sameAs: [site.github.url, site.linkedin.url],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'UMP Oujda' },
    { '@type': 'EducationalOrganization', name: 'YouCode' },
  ],
  knowsLanguage: [
    { '@type': 'Language', name: 'Arabic' },
    { '@type': 'Language', name: 'English' },
    { '@type': 'Language', name: 'French' },
  ],
  knowsAbout: skillGroups.flatMap(g => g.items),
  owns: projects.map(p => ({
    '@type': 'SoftwareSourceCode',
    name: p.name,
    description: p.description,
    codeRepository: p.url,
  })),
}

useHead({
  title,
  link: [
    { rel: 'canonical', href: pageUrl },
    { rel: 'preload', as: 'font', type: 'font/woff2', href: caveatFont, crossorigin: 'anonymous' },
    { rel: 'preload', as: 'font', type: 'font/woff2', href: monoFont, crossorigin: 'anonymous' },
  ],
  meta: [
    { name: 'description', content: description },
    { name: 'author', content: site.name },
    { property: 'og:type', content: 'profile' },
    { property: 'og:site_name', content: site.sketchbook },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: pageUrl },
    { property: 'og:image', content: ogImage },
    { property: 'og:image:type', content: 'image/png' },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: "Khadija's Living Sketchbook: pastel doodles on a black page" },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: ogImage },
  ],
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify(ld) },
  ],
})

// Only real facts reach the page; keep the arrays referenced so lint sees them.
void journey
void navLinks

onMounted(() => {
  nextTick(() => initReveal())
})
</script>

<template>
  <div>
    <a class="skip-link" href="#main">Skip to content</a>

    <SiteNav />

    <main id="main" class="relative z-10 mx-auto max-w-6xl px-4 pb-14 sm:px-6 xl:pl-24">
      <ScrollInkLine />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <JourneySection />
      <SurpriseSection />
      <ContactSection />

      <footer class="mt-20 border-t border-white/10 pt-6 text-center text-sm text-dim">
        <p>Drawn by hand with Nuxt, Vue, Three.js and Tailwind <span aria-hidden="true">✎</span> 2026</p>
        <p class="hand mt-1 text-xl text-pink">Thanks for following the line.</p>
      </footer>
    </main>
  </div>
</template>
