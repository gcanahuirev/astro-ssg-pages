/** Locales supported by the template, in Open Graph format (`language_TERRITORY`). */
export const LOCALES = ["en_US", "es_PE"] as const

export type Locale = (typeof LOCALES)[number]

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
  /** Language of the site: `en_US` or `es_PE`. */
  locale: "en_US" as Locale,
  /** Default social preview image (1200x630 PNG in `public/`), used when a page does not set its own. */
  ogImage: "/og-default.png",
  /**
   * Browser UI color (address bar on mobile).
   * Keep in sync with `--background` in `src/styles/global.css`.
   */
  themeColor: {
    light: "#ffffff",
    dark: "#0b0d14",
  },
}

/** Value for the `<html lang>` attribute (BCP 47), e.g. `en-US`. */
export const LANG = SITE.locale.replace("_", "-")
