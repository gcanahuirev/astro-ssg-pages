# astro-ssg-pages

Minimal [Astro](https://astro.build) starter for static sites, built with [Bun](https://bun.sh) and deployed on [Cloudflare Pages](https://pages.cloudflare.com).

## Features

- **Astro 7** (static output) with **Tailwind CSS 4** and strict TypeScript
- **SEO**: per-page title, description, canonical, Open Graph, Twitter card, sitemap, generated `robots.txt`
- **Theming**: OKLCH color tokens with automatic dark mode and matching `theme-color`
- **404 page** served with a real `404` status
- **Cloudflare headers**: immutable caching for hashed assets, security headers, Astro-managed CSP
- **Tooling**: Biome (TypeScript), `astro check`, [just](https://just.systems) recipes, optional [prek](https://github.com/j178/prek) git hooks
- **GitHub Actions**: CI, CodeQL, workflow linting (actionlint, zizmor), dependency review, Dependabot

## Requirements

- [Bun](https://bun.sh) `>=1.4`
- [just](https://just.systems) (optional, wraps the `bun run` scripts)
- [prek](https://github.com/j178/prek) (optional, git hooks): run `just hooks-install` once per clone

## Getting started

Click **Use this template** on GitHub, or use the GitHub CLI:

```sh
gh repo create my-site --template gcanahuirev/astro-ssg-pages --clone
cd my-site
just setup   # bun install --frozen-lockfile
just dev     # http://localhost:4321
```

Run `just --list` to see every recipe (build, check, lint, preview, deploy, hooks).

## Project structure

```text
.
├── .github/              # Workflows and Dependabot
├── public/
│   ├── _headers          # Cloudflare cache and security headers
│   ├── og-default.png    # Default social preview (1200x630)
│   └── favicon.*
├── src/
│   ├── components/Seo.astro   # <head> SEO tags
│   ├── config/site.ts         # Site name, URL, locale, theme colors
│   ├── layouts/Layout.astro
│   ├── pages/                 # index, 404, robots.txt
│   └── styles/global.css      # Tailwind and color tokens
├── astro.config.mjs
├── Justfile
├── prek.toml
└── wrangler.jsonc
```

## First steps for a new project

1. **Site metadata**: edit `src/config/site.ts` (`name`, `description`, `url`, `locale`, `themeColor`). `url` feeds `site` in `astro.config.mjs`, so canonical URLs, the sitemap and `robots.txt` follow it. `locale` accepts `en_US` or `es_PE`.
2. **Package name**: set `name` in `package.json` and `wrangler.jsonc`.
3. **Assets**: replace `public/favicon.svg`, `public/favicon.ico` and `public/og-default.png`.
4. **Colors**: adjust the palette in `src/styles/global.css`.
5. **Content**: replace `src/pages/index.astro`.

## Notes

- `trailingSlash` is `"always"`: in dev, `/about` returns 404 and `/about/` works. Link with a trailing slash.
- `themeColor` in `site.ts` is defined separately from `--background` in `global.css`. Keep both in sync, in light and dark mode.
- `public/og-default.png` has hard-coded text and is not generated from `site.ts`.
- `astro dev` does not apply `public/_headers`. Use `just preview` to test caching, security headers and the CSP.
- Markdown code blocks use Prism instead of Shiki, because Shiki emits inline styles that the CSP blocks.

## Security headers and CSP

Headers are defined in `public/_headers`. Astro generates a CSP `<meta>` tag with hashes for its own scripts and styles; the base directives live in `astro.config.mjs` (`security.csp`). A `<meta>` CSP cannot set `frame-ancestors`, so framing is blocked by `X-Frame-Options: DENY`.

> [!IMPORTANT]
> Any external origin (fonts, analytics, CDN images) must be added to `security.csp.directives`, otherwise the browser blocks it silently.

## Deployment

The site is deployed on Cloudflare Pages by connecting the GitHub repository from the Cloudflare dashboard. Cloudflare builds and deploys it on every push; GitHub Actions only verify the code.

## CI/CD

| Workflow | Trigger | Purpose |
| :-- | :-- | :-- |
| `ci.yml` | PR, push to `main` | `just ci` (Biome, `astro check`, build) |
| `security.yml` | PR, push to `main`, weekly | actionlint, zizmor, dependency review (PRs only) |
| `codeql.yml` | PR, push to `main`, weekly | CodeQL for JavaScript/TypeScript |

Actions are pinned by commit SHA. Dependabot updates them and the Bun dependencies weekly.

## License

Not defined yet. Until a license is added, all rights are reserved.
