/**
 * Single source of truth for site-wide metadata.
 * Replace these placeholders when starting a new project.
 */
export const SITE = {
  /** Site name, used in titles and Open Graph tags. */
  name: "Astro SSG Pages",
  /** Default meta description, used when a page does not provide its own. */
  description: "A minimal Astro starter for static sites deployed on Cloudflare.",
  /** Production origin without a trailing slash. Used for canonical URLs and the sitemap. */
  url: "https://astro-ssg-pages.pages.dev",
  /** Language of the site, used for the `lang` attribute and Open Graph locale. */
  locale: "en",
} as const
