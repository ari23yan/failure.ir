import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://failure.ir',
  integrations: [react(), tailwind()],
  i18n: {
    defaultLocale: 'fa',
    locales: ['fa'],
  },
  vite: {
    resolve: {
      alias: {
        '@': '/src',
      },
    },
  },
});
