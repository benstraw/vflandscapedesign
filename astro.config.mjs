import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // www is the live host (the bare domain redirects here), so every canonical URL uses it.
  site: 'https://www.vflandscapedesign.com',
  output: 'static',
  // Page URLs have no trailing slash (/plantings), matching Matt's site map.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [tailwind(), sitemap({ filter: (page) => !page.includes('/404') })],
});
