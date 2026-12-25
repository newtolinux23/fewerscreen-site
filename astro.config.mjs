import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://fewerscreen.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  redirects: { '/other-work': '/#products' },
  integrations: [sitemap({ filter: (p) => !p.includes('other-work') })],
  // The page policy only allows script files, so never inline them.
  vite: { build: { assetsInlineLimit: 0 } },
});
