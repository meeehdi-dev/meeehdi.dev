# Changelog

## 2.0.0 (unreleased)

### ⚠ BREAKING CHANGES

- Single-page redesign: `/projects`, `/resume` and `/contact` now redirect (301) to `/#work`, `/#cv` and `/#contact`.
- Contact form, `/api/contact`, Discord webhook and Turnstile removed; their environment variables are no longer used.

### Features

- Minimal monospace design (JetBrains Mono) keeping the zinc / amber / blue theme, with tool icons, project filters and private-site markers.
- New projects: Diptyque Paris, Jardin d'Acclimatation, Inside LVMH, Louis Vuitton (LV Essentials).
- `AGENTS.md` and vendored first-party agent skills (`nuxt-ui`, `web-design-guidelines`).

### Chores

- Upgrade Nuxt 4.7, Nuxt UI 4.13, Tailwind 4.3.5, pnpm 12.23 and tooling; add `@iconify-json/simple-icons`; drop `discord.js`, `@nuxtjs/turnstile`, `zod`, `h3`, `@nuxt/scripts`. TypeScript stays on 6.0.3 (vue-tsc 3.3.14 still fails with 7.0.2).

## [1.1.4](https://github.com/meeehdi-dev/meeehdi.dev/compare/v1.1.3...v1.1.4) (2026-07-25)

### Bug Fixes

- **build:** add vue-tsc and fix color mode toggle callback ([4192a12](https://github.com/meeehdi-dev/meeehdi.dev/commit/4192a12cca8b0236c3f5faf3c6fe1fdf4c62616b))

## [1.1.3](https://github.com/meeehdi-dev/meeehdi.dev/compare/v1.1.2...v1.1.3) (2026-06-17)

### Bug Fixes

- **pnpm:** update ([dcfeac8](https://github.com/meeehdi-dev/meeehdi.dev/commit/dcfeac899550db42d3ac7ac700187bd702542680))

## [1.1.2](https://github.com/meeehdi-dev/meeehdi.dev/compare/v1.1.1...v1.1.2) (2026-05-25)

### Bug Fixes

- **deploy:** leave v on image tag and separate coolify curl steps ([eddb97e](https://github.com/meeehdi-dev/meeehdi.dev/commit/eddb97e3dcd835424c61880fdab7f09bd8b36ae1))

## [1.1.1](https://github.com/meeehdi-dev/meeehdi.dev/compare/v1.1.0...v1.1.1) (2026-05-25)

### Bug Fixes

- **docker:** remove migrations copy step ([a74717c](https://github.com/meeehdi-dev/meeehdi.dev/commit/a74717c5e6517eac34b44dd2b558770b4d59ab6b))

## [1.1.0](https://github.com/meeehdi-dev/meeehdi.dev/compare/v1.0.2...v1.1.0) (2026-05-25)

### Features

- migrate to devcontainers and pnpm ([502927a](https://github.com/meeehdi-dev/meeehdi.dev/commit/502927a573b67ebbcb3e52aa46bda1d809dc8dae))

## [1.0.2](https://github.com/meeehdi-dev/meeehdi.dev/compare/v1.0.1...v1.0.2) (2026-04-09)

### Bug Fixes

- **ci:** explicit workflow names ([1a26613](https://github.com/meeehdi-dev/meeehdi.dev/commit/1a2661341a9317b6ef69479acd65be9f044867b8))
- **contact:** localized error messages ([22b27ed](https://github.com/meeehdi-dev/meeehdi.dev/commit/22b27ed54576bc249a1e92f93b0256b8766ae18e))

## [1.0.1](https://github.com/meeehdi-dev/meeehdi.dev/compare/v1.0.0...v1.0.1) (2026-04-06)

### Bug Fixes

- reset lock ([d71a3cc](https://github.com/meeehdi-dev/meeehdi.dev/commit/d71a3ccd011591c98c29cb8fee8e84a2a1d1d82c))

## 1.0.0 (2026-04-06)

### Features

- **colors:** update ([18557aa](https://github.com/meeehdi-dev/meeehdi.dev/commit/18557aa58bd3368c67570872d548104ffffb438b))
- **contact:** add links to linkedin and freelance platforms ([9ebe701](https://github.com/meeehdi-dev/meeehdi.dev/commit/9ebe7019718bcad889a9843fda002b006a516db9))
- **contact:** cf turnstile captcha ([2b604a2](https://github.com/meeehdi-dev/meeehdi.dev/commit/2b604a2425e0400f64132177a9f59e5e43fbedef))
- **contact:** ugly form + discord webhook ([0226967](https://github.com/meeehdi-dev/meeehdi.dev/commit/0226967b4d79d3b4f6f980045646d343a0006037))
- github actions ([d3188f0](https://github.com/meeehdi-dev/meeehdi.dev/commit/d3188f063da315069a7690deef3f4c9429f02a78))
- **hover-card:** improve ui ([be23272](https://github.com/meeehdi-dev/meeehdi.dev/commit/be23272929e6cf319c60d98dad73e399c7f288fd))
- **index:** improve responsive card behavior ([c5f0260](https://github.com/meeehdi-dev/meeehdi.dev/commit/c5f0260a8658f419f5b45c9134bde77db03f4d9f))
- **resume:** add maintenance page ([568ee8f](https://github.com/meeehdi-dev/meeehdi.dev/commit/568ee8ff73a39b04035990202a85a879c311d24d))
- **resume:** add page content ([a4f214d](https://github.com/meeehdi-dev/meeehdi.dev/commit/a4f214d50b40e1768d59651ce046fb75c275dba4))
- **seo:** add sitemap module ([8583793](https://github.com/meeehdi-dev/meeehdi.dev/commit/8583793f3b77a9c5ca032e55b7b5faddd9e346cd))

### Bug Fixes

- **color-mode:** margin & btn size update ([931d0d4](https://github.com/meeehdi-dev/meeehdi.dev/commit/931d0d404cf03810c84ec3ad1137a7c3f81309d3))
- **contact:** save file?? ([9abc18f](https://github.com/meeehdi-dev/meeehdi.dev/commit/9abc18f358396658838bd469cbe7887d61bb6d6e))
- **contact:** update style with page section component ([1bfce66](https://github.com/meeehdi-dev/meeehdi.dev/commit/1bfce66497e79a74f2635628fb69f8a45c5943b3))
- **discord:** uriencode mailto ([936c348](https://github.com/meeehdi-dev/meeehdi.dev/commit/936c3481e7c4506c3e2daad58c8d7929a974676d))
- fmt ([dff038f](https://github.com/meeehdi-dev/meeehdi.dev/commit/dff038f6531f5f4fae95744eedd7cc7756996948))
- **home:** links underline ([bf7876d](https://github.com/meeehdi-dev/meeehdi.dev/commit/bf7876d9df811bdded12ae19cb4aa63fd069c0bd))
- **hover-card:** smaller description text size ([c4b1bea](https://github.com/meeehdi-dev/meeehdi.dev/commit/c4b1bea86b2457b2ed137670b932dc9ccd4afc2b))
- **html:** add lang fr ([89f17ff](https://github.com/meeehdi-dev/meeehdi.dev/commit/89f17fff7482b1c6f98cd9ed5f7c297190510d41))
- **html:** move lang to app head ([4f198c4](https://github.com/meeehdi-dev/meeehdi.dev/commit/4f198c45ad8da68d852dae74b126b96b9a8d1c4e))
- **index:** hero title align ([75ef665](https://github.com/meeehdi-dev/meeehdi.dev/commit/75ef665a0e82ad8ceb47665d90465c677953383e))
- **index:** tools ([528e852](https://github.com/meeehdi-dev/meeehdi.dev/commit/528e852d02189b579d52326769e82bf9e7cc6043))
- **projects:** tccc url ([057c92a](https://github.com/meeehdi-dev/meeehdi.dev/commit/057c92acbfa6e2e64a47c08b3fe08c5d2c70958f))
- **projects:** tools ([d327ab9](https://github.com/meeehdi-dev/meeehdi.dev/commit/d327ab9ceaff46c62001407d280a79809fc8e593))
- **resume:** smaller icon size on mobile ([3d7f9ab](https://github.com/meeehdi-dev/meeehdi.dev/commit/3d7f9ab72ce7a62cc8b23bf839716d47b7253342))
- **turnstile:** do not provide env var at build time ([c87657b](https://github.com/meeehdi-dev/meeehdi.dev/commit/c87657b07b35501082e7c8492c5b5b240f56655d))
- **turnstile:** provide env var at build time ([4e7131f](https://github.com/meeehdi-dev/meeehdi.dev/commit/4e7131f07cacc53794f22f6d07768735060851fa))
- **ui:** use pointer coarse/fine to detect mobile devices ([8e2428b](https://github.com/meeehdi-dev/meeehdi.dev/commit/8e2428b4c679662b4c4609984f75584e7df5aa9c))
