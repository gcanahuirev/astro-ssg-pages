// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import { SITE } from './src/config/site.ts';

// https://astro.build/config
export default defineConfig({
  site: SITE.url,
  // Cloudflare serves directory-style pages (/about/index.html) with a trailing slash.
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()]
  }
});
