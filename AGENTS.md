# AGENTS.md

Conventions for this repository and for any static site created from it. The README explains what the project is and how to run it; this file explains how to change it.

## Stack

| Tool | Role | Notes |
| :-- | :-- | :-- |
| Astro 7 | Static site generator | Static output only. No SSR adapter, no server endpoints except build-time ones such as `robots.txt.ts`. |
| TypeScript | Language | Major version 6 (Dependabot ignores major updates). Extends `astro/tsconfigs/strict`. Alias `@/*` maps to `src/*`. |
| Bun | Package manager and script runner | `engines.bun >=1.4`; CI runs `1.4.x`. Lockfile is committed. Do not use npm, pnpm or yarn. |
| Tailwind CSS 4 | Styling | CSS-first config in `src/styles/global.css`, loaded through `@tailwindcss/vite`. No `tailwind.config`. |
| Cloudflare Pages | Hosting | Connected to GitHub; Cloudflare builds and deploys. Wrangler is only used for local preview and manual deploys. |
| Biome | Lint and format | Covers `*.ts`, `*.tsx`, `*.json` and `wrangler.jsonc` only. |
| just | Task runner | Thin wrappers over `bun run` scripts. |
| prek | Git hooks | Optional, see [Git hooks](#git-hooks-prek). |
| GitHub Actions | Verification and security | Never deploys. |

## Working rules for agents

- **Ask before guessing.** State assumptions. If a request is ambiguous or a simpler approach exists, say so instead of choosing silently.
- **Smallest coherent change.** No unrequested features, abstractions or configurability. Do not reformat or refactor adjacent code.
- **Preserve other changes.** Never revert, delete or overwrite worktree changes or untracked files you did not make.
- **Verify before claiming.** Do not state that a file, command or behavior exists without checking it. Cite the file or run the command, and say when something is unverified.
- **Report outcomes faithfully.** If `just ci` or a check fails, or a step was skipped, say so with the relevant output.

## Planned migrations

Do not start these unless asked. Keep tool-specific names inside the touch points below, so each migration stays a small, isolated commit.

### Wrangler to `cf`

`cf` has no Pages support (according to third-party write-ups; verify against the official docs before starting). Moving to it requires moving the project from Pages to Workers Static Assets first.

Touch points: `wrangler.jsonc`, the `cf:*` scripts and the `wrangler` devDependency in `package.json`, the `preview` and `deploy` recipes in `Justfile`, `.wrangler` in `.gitignore`, `Justfile` (`clean`) and `tsconfig.json` (`exclude`), and `wrangler.jsonc` in `biome.json`.

### Biome to Oxc (oxlint, oxfmt)

Touch points: `biome.json`, the `biome:*` scripts and the `ci` script in `package.json`, the `lint` and `fmt` recipes in `Justfile`, and the `biome-check` hook in `prek.toml`. Keep the `lint` and `fmt` recipe names so nothing else changes.

## Commands

Run `just ci` before considering a change done. It runs Biome, `astro check` and the build, the same as the CI job.

| Recipe | Use |
| :-- | :-- |
| `just setup` | `bun install --frozen-lockfile` |
| `just dev` | Dev server. It does not apply `public/_headers`. |
| `just preview` | Build and serve `dist` with Wrangler. Use it to test headers, caching and the CSP. |
| `just lint` / `just fmt` | Check / fix with Biome |
| `just check` | `astro check` |
| `just clean` | Remove `dist`, `.astro`, `.wrangler` |

## Code conventions

- **Language**: code, comments, docs and commit messages in English. Technical tone.
- **TypeScript style**: enforced by Biome. Double quotes, no semicolons, 2 spaces, 100 columns, trailing commas.
- **`.astro`, `.css`, `.mjs`**: not checked by Biome (the editor extensions handle them). Follow the surrounding file. Existing `.astro` frontmatter uses double quotes and semicolons.
- **Site metadata**: name, description, URL, locale and theme colors live only in `src/config/site.ts`. Never hard-code them elsewhere. `locale` is limited to `en_US` and `es_PE`.
- **Pages**: always render through `Layout.astro`, passing `title` and, when useful, `description` and `image`. Pages that must not be indexed pass `noindex`.
- **Links**: `trailingSlash` is `"always"`, so internal links end with `/`.
- **Styling**: use Tailwind utilities with the semantic tokens (`bg-background`, `bg-surface`, `text-foreground`, `text-muted`, `text-accent`, `border-border`) instead of raw colors. Dark mode follows `prefers-color-scheme`. Change the palette only in `global.css`.
- **Theme color**: `themeColor` in `site.ts` must match `--background` in `global.css`, in light and dark mode.
- **Dependencies**: add with `bun add`. Keep `^` ranges and the committed `bun.lock`. Pin exact versions only for beta tooling.

## Security and caching

- **CSP**: Astro emits a CSP `<meta>` tag from `security.csp` in `astro.config.mjs`. Do not add inline `<script>` or `style=` attributes. Any external origin (fonts, analytics, CDN images) must be added to `security.csp.directives`, otherwise the browser blocks it silently.
- **Markdown code blocks** use Prism, not Shiki, because Shiki emits inline styles.
- **Headers** live in `public/_headers`. Hashed files under `/_astro/*` are immutable; unhashed static files cache for a day; HTML is revalidated on every request.
- After touching headers or the CSP, run `just preview` and check the browser console for CSP violations.

## Git and commits

- **Format**: Conventional Commits, `type(scope): subject`, imperative, lowercase subject. Types in use: `feat`, `fix`, `docs`, `refactor`, `chore`, `ci`. Dependabot uses `chore(deps)` and `ci(deps)`.
- **Granularity**: one logical change per commit, and every commit leaves `just ci` green.
- **Branches**: work happens on `dev`; `main` is what Cloudflare deploys.
- **Agents**: do not commit or push unless asked. Stage the changes and report what changed so the maintainer can review them.

## GitHub Actions

- Every workflow sets minimal `permissions` (top level `{}` or `contents: read`, widened per job only when needed), `concurrency`, `timeout-minutes`, and `persist-credentials: false` on checkout.
- Pin actions by full commit SHA with the version in a comment, for example `uses: actions/checkout@<sha> # v7.0.1`. Dependabot keeps them updated.
- Workflows verify and audit only. Deployment is done by Cloudflare.

## Git hooks (prek)

This section is self-contained so it can be reused in projects with other stacks (Go, Rust, Python).

- **Optional.** Hooks are a local convenience. CI is the required check, so never depend on hooks for correctness.
- **Install** once per clone with `prek install` (`just hooks-install`). Hooks live in `.git/hooks`, which git does not clone. Editing `prek.toml` applies immediately; changing `default_install_hook_types` needs a reinstall.
- **Config** is `prek.toml`, in two blocks:
  - `repo = "local"`: project-specific commands, with `language = "system"` and `pass_filenames = false` for whole-project checks. Here: `astro check` and Biome.
  - `repo = "builtin"`: generic hygiene hooks implemented by prek, nothing to install. Here: trailing whitespace, end of file, line endings, merge conflicts, large files and YAML syntax. List them with `prek util list-builtins`.
- **Naming**: `id` in kebab-case, `name` short and capitalized, and every hook declares both.
- **Stack independence**: keep the `builtin` block as is in any project. Only the `local` hooks change, and swapping a tool changes only its `entry`.
- **Global config**: secret scanning and commit message linting are part of the maintainer's global prek setup, not this repository. Do not add them here.
- **Verify** changes with `prek validate-config` and `prek run --all-files` (`just hooks-run`).
