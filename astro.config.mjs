import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

const site = 'https://webwithdave.com/';

if (process.env.PUBLIC_SITE_URL && new URL(process.env.PUBLIC_SITE_URL).href !== site) {
  throw new Error('PUBLIC_SITE_URL must match the approved canonical URL ' + site);
}

export default defineConfig({
  output: 'static',
  site,
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
