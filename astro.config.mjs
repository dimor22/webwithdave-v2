import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const site = process.env.PUBLIC_SITE_URL;

if (site) {
  const parsedSite = new URL(site);

  if (parsedSite.protocol !== 'https:') {
    throw new Error('PUBLIC_SITE_URL must use HTTPS.');
  }
}

export default defineConfig({
  output: 'static',
  ...(site ? { site } : {}),
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: site ? [sitemap()] : [],
  vite: {
    plugins: [tailwindcss()],
  },
});
