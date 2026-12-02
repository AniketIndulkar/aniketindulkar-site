import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { satteriKatex } from './plugins/satteri-katex.mjs';
import { satteriDsa } from './plugins/satteri-dsa.mjs';

export default defineConfig({
  site: 'https://aniketindulkar.dev',
  output: 'static',
  markdown: {
    // Sätteri is Astro's default processor; `markdown.remarkPlugins` would swap
    // the whole site back to the legacy unified pipeline, so extend it in place.
    processor: satteri({
      features: { math: true },
      mdastPlugins: [satteriKatex, satteriDsa],
    }),
  },
  integrations: [
    sitemap({
      namespaces: {
        news: false,
        video: false,
        xhtml: false,
      },
    }),
  ],
});
