import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production domain is configurable via SITE_URL environment variable at build time.
// Example: SITE_URL=https://your-actual-domain.in npm run build
const siteUrl = process.env.SITE_URL?.replace(/\/+$/, '') || 'https://example.com';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
});
