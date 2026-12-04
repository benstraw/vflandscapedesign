import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // www is the live host (the bare domain redirects here), so every canonical URL uses it.
  site: 'https://www.vflandscapedesign.com',
  output: 'static',
  integrations: [tailwind(), sitemap()],
});
