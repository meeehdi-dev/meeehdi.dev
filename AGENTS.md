# AGENTS.md

Personal portfolio for meeehdi.dev: a single French page built with Nuxt 4, Nuxt UI 4 and Tailwind 4, served as a standalone Nitro server by Coolify (see README).

## Stack

- Nuxt UI components first (`U*`); load the `nuxt-ui` skill for UI work. Use its semantic color classes (`text-muted`, `bg-elevated`, …), never raw palette classes.
- Theme colors live in `app/app.config.ts` (neutral zinc, primary amber, secondary blue). Fonts and tokens in `app/assets/css/main.css`.
- Icons are Iconify names used through `UIcon`/`icon` props: `lucide:*`, `simple-icons:*`, `fa6-brands:*`, `fa6-solid:*`. Only installed `@iconify-json/*` sets work offline; add new sets to `knip.json` `ignoreDependencies`.
- Content (projects, resume, tools) lives in typed files under `app/data/`; edit data there, not in templates.
- No backend besides `server/api/health.get.ts`; there is no contact form.

## Commands

Node is pinned to major 26 via `mise` (`mise.toml` `26`, CI `26`, Docker `node:26-alpine`, `engines` floor `>=26.15.1`), pnpm version from `packageManager`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run before finishing a change:

```sh
pnpm format:check && pnpm lint && pnpm check:duplicates && pnpm check:unused && pnpm typecheck && pnpm build
```

- `pnpm fmt` formats locally. Never regenerate `.jscpd-baseline.json` to silence clones; see README for the policy.
- After dependency changes, smoke-test the built server: `PORT=3000 node .output/server/index.mjs`, then check `/` and `/api/health`. A stale `node_modules` can produce a build that fails at runtime; reinstall from scratch if pages return 500.
- TypeScript stays on 6.x until `vue-tsc` supports TypeScript 7.
- No E2E tests in this repo; do not add them unless asked.

## Conventions

- Conventional Commits. UI copy is French.
- Accessibility: labelled icon-only controls, visible focus, keyboard-operable disclosures, respect `prefers-reduced-motion`. Use the `web-design-guidelines` skill to review UI changes.
- Vendored skills in `.agents/skills/` are verbatim upstream copies (see `SOURCES.md`); do not edit or format them.
