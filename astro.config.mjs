// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import { SITE } from './src/config/site.ts';

// https://astro.build/config
export default defineConfig({
  site: SITE.url,
  // Cloudflare serves directory-style pages (/about/index.html) with a trailing slash.
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: {
    // Shiki injects inline styles, which the CSP below blocks. Prism highlights with classes.
    syntaxHighlight: 'prism'
  },
  security: {
    // Astro hashes its own scripts/styles and emits a CSP <meta> tag on every page.
    // Add the origins your site loads from (fonts, analytics, ...) to these directives.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'"
      ]
    }
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
