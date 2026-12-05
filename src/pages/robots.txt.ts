import type { APIRoute } from "astro"

/** Generated at build time so the sitemap URL always follows `site` in astro.config.mjs. */
export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = new URL("sitemap-index.xml", site)
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl.href}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
