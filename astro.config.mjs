import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://ai-tool-scout-ee8.pages.dev',
  integrations: [sitemap()]
});
