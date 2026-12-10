import { defineConfig } from 'vite'
import { brandName } from './src/config'

const description = `Descubre ${brandName}: aros, collares, anillos, pulseras y regalos.`

export default defineConfig({
  base: './',
  plugins: [{
    name: 'aurea-metadata',
    transformIndexHtml(html) {
      const url = process.env.PAGES_URL ? new URL(process.env.PAGES_URL) : undefined
      if (url && !url.pathname.endsWith('/')) url.pathname += '/'
      return {
        html,
        tags: [
          { tag: 'title', children: `${brandName} · Detalles que cuentan historias` },
          { tag: 'meta', attrs: { name: 'description', content: description } },
          { tag: 'meta', attrs: { property: 'og:title', content: brandName } },
          { tag: 'meta', attrs: { property: 'og:description', content: description } },
          { tag: 'meta', attrs: { property: 'og:image', content: url ? new URL('fotos/hero.webp', url).href : './fotos/hero.webp' } },
          ...(url ? [
            { tag: 'link', attrs: { rel: 'canonical', href: url.href } },
            { tag: 'meta', attrs: { property: 'og:url', content: url.href } },
          ] : []),
        ],
      }
    },
  }],
})
