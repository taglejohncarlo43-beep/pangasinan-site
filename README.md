# Pangasinan Heritage Digital Showcase (Nuxt 3)

## Run
    npm install
    npm run dev          # local
    npm run generate     # static build -> .output/public (deploy to Netlify / Vercel / GitHub Pages)

## Framework selection (Deliverable 1.1 notes)
- **Nuxt 3 + Vue 3**: file-based routing, auto-imported components, and `nuxt generate` pre-renders HTML for a JAMstack deploy.
- **Lightning fast**: static HTML, system fonts, inline SVG icons, lazy images with fixed dimensions, no UI framework or icon library.
- **Mobile-first**: base CSS targets phones; `min-width` queries add layout for larger screens.
- **Maintainable**: atoms / molecules / organisms in `components/`, design tokens in `assets/css/tokens.css`, content isolated in `composables/useHeritage.ts` (swap for a headless CMS or Markdown via @nuxt/content).
- **Accessible (WCAG 2.1 AA)**: skip link, landmarks, 44px targets, visible focus, AA contrast, reduced-motion, live region for search results.

## Lighthouse tips
1. Never test `npm run dev`. Run `npm run generate && npm run preview`, open in an Incognito window, then Chrome DevTools > Lighthouse > Mobile.
2. Disable browser extensions (they lower scores). Public/_headers adds long-term caching on Netlify/Cloudflare Pages.
3. If you add real photos: use WebP/AVIF, keep width/height set, and pass `priority` only to the first visible image.
