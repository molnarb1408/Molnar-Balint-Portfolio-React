# Molnár Bálint – Portfolio

A personal one-page portfolio site built to showcase skills, work experience, and projects. Built with **React 19**, **TypeScript**, and **Vite**, deployed on **Netlify**.

🔗 Live site: [molnarbalint-portfolio.netlify.app](https://molnarbalint-portfolio.netlify.app)

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8** — dev server & build tool
- **Native CSS** — component, container, and shared styles consolidated under `src/styles/` (fully migrated from SCSS)
- **i18next + react-i18next** — Hungarian / English localization
- **react-awesome-reveal** — scroll animations
- **lottie-react** — Lottie animations
- **GitHub GraphQL API** — pulls pinned repos & profile data at build/runtime (`fetch.js`)

## Getting Started

```bash
npm install
npm run dev       # start dev server
npm run build     # production build → ./build
npm run preview   # preview the production build locally
npm run lint      # run ESLint
npm run i18n:check # verify hu/en locale files have identical keys (also runs before build)
```

## Project Structure

```
react-portfolio/
├── public/
│   ├── favicon.ico, favicon-16x16.png, favicon-32x32.png
│   ├── apple-touch-icon.png, safari-pinned-tab.svg
│   ├── manifest.json
│   └── profile.json            
├── src/
│   ├── App.tsx / App.css
│   ├── index.tsx / index.css
│   ├── portfolio.tsx            # language-neutral config (flags, links, logos, ids)
│   ├── i18n/
│   │   ├── index.ts             # i18next setup, language detection, <html lang>/meta sync
│   │   ├── i18next.d.ts         # type-safe translation keys
│   │   └── locales/
│   │       ├── hu.json          # Hungarian (source of truth)
│   │       └── en.json          # English
│   ├── utils.tsx
│   ├── vite-env.d.ts
│   ├── assets/
│   │   ├── fonts/
│   │   ├── images/
│   │   └── lottie/
│   ├── components/
│   │   ├── AchievementCard.tsx
│   │   ├── Button.tsx
│   │   ├── DisplayLottie.tsx
│   │   ├── EducationCard.tsx
│   │   ├── ExperienceCard.tsx
│   │   ├── Footer.tsx
│   │   ├── GithubProfileCard.tsx
│   │   ├── GithubRepoCard.tsx
│   │   ├── Header.tsx
│   │   ├── LanguageSwitcher.tsx
│   │   ├── SocialMedia.tsx
│   │   ├── SoftwareSkill.tsx
│   │   ├── TalkCard.tsx
│   │   └── ToggleSwitch.tsx
│   ├── containers/
│   │   ├── Achievement.tsx
│   │   ├── Contact.tsx
│   │   ├── Education.tsx
│   │   ├── Greeting.tsx
│   │   ├── Loading.tsx
│   │   ├── Main.tsx
│   │   ├── Profile.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── skillProgress.tsx
│   │   ├── SplashScreen.tsx
│   │   ├── StartupProject.tsx
│   │   ├── Top.tsx
│   │   └── WorkExperience.tsx
│   ├── contexts/
│   │   ├── StyleContext.tsx
│   │   └── StyleProvider.tsx
│   ├── hooks/
│   │   ├── useHeadroom.tsx
│   │   ├── useLocalStorage.tsx
│   │   └── useStyle.tsx
│   ├── styles/
│   │   ├── components.css       # All component styles, consolidated
│   │   ├── containers.css       # All container styles, consolidated
│   │   ├── variables.css        # Global CSS custom properties
│   │   └── shared.css           # Shared utility classes
│   └── types/
│       ├── AchievementCard.types.ts
│       ├── Button.types.ts
│       ├── EducationCard.types.ts
│       ├── ExperienceCard.types.ts
│       ├── GithubProfileCard.types.ts
│       ├── GithubRepo.types.ts
│       ├── StyleContextType.ts
│       └── TalkCard.types.ts
├── scripts/
│   └── check-locales.mjs         # locale key-parity check
├── Dockerfile
├── fetch.js                      # GitHub GraphQL + Medium RSS
├── index.html
├── netlify.toml
├── package.json
├── vite.config.ts
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
└── eslint.config.js
```

Language-neutral section configuration (which sections are shown, links, images, logos, colors) lives in `src/portfolio.tsx`. All visible text lives in the locale files under `src/i18n/locales/` — no need to touch component code to update the content.

## Localization (HU / EN)

The site is localized with [i18next](https://www.i18next.com/) and [react-i18next](https://react.i18next.com/). The **HU | EN** switch is in the header.

- **Language choice:** `?lng=en` in the URL → the visitor's saved choice (`localStorage`, key `lang`) → the browser language. Anything unsupported falls back to Hungarian. `<html lang>`, the tab title and the SEO / Open Graph meta tags follow the active language.
- **Editing text:** change the string in `src/i18n/locales/hu.json` and `en.json`. Repeated items (jobs, schools, projects, achievements) are keyed by an `id`, e.g. `experience.items.aphyra.desc`, and linked to their logo / color / URL entry in `src/portfolio.tsx` by that same `id`.
- **Adding an entry:** add the `id` + non-text data to `portfolio.tsx`, then add the same `id` block to **both** locale files.
- **Safety nets:** `hu.json` defines the key shape; a key missing from `en.json` is a TypeScript error, and `npm run i18n:check` (run automatically before `npm run build`) fails on missing, extra or empty keys. `t("...")` keys are type-checked.
- **Adding a language:** create `src/i18n/locales/<code>.json` with the same keys, register it in `src/i18n/index.ts` (`SUPPORTED_LANGUAGES` and `resources`) and add its name under `language.<code>` in every locale file.
- **Not translated:** GitHub repository descriptions and the profile bio come from the GitHub API (`public/profile.json`); the CV PDFs are separate files (HU / EN buttons).

## Deployment

Deployed automatically via Netlify on push to `main`. Node version is pinned via `netlify.toml` (see `NODE_VERSION`).

## Roadmap

- [x] Update project 
- [x] Migrate all styling from SCSS to native CSS
- [x] Replace remaining `any` types with proper typings
- [x] Fix any errors and dead code
- [ ] Code-split large bundle (Lottie / animation-heavy chunks)

# Changelog

All notable changes to this project are documented in this file.

## [Unreleased]

### Added
- Hungarian / English localization with i18next + react-i18next (`src/i18n/`), including a **HU | EN** language switch in the header, automatic language detection with a persisted choice, and `<html lang>` / title / meta sync.
- Full English translation of the site (`src/i18n/locales/en.json`).
- `npm run i18n:check` locale key-parity check, run before every build.

### Changed
- All visible text moved from `portfolio.tsx` and the components into `src/i18n/locales/hu.json`; `portfolio.tsx` now only holds language-neutral configuration.

## [0.4.4] - 2026-09-02

### Fixed
- `portfolio.tsx`: fixed typos and wording issues across greeting, skills, education, and project descriptions; improved phrasing 
- `README.md`: removed outdated SCSS reference in Tech Stack (project fully migrated to native CSS as of 0.4.0)
- `README.md`: corrected Project Structure to reflect the actual flat `components/`/`containers/` layout and consolidated `styles/` files (previously implied non-existent per-component subfolders and CSS files)

## [0.4.3] - 2026-09-02

### CSS Refactor
- Consolidated all component CSS into `styles/components.css`.
- Consolidated all container CSS into `styles/containers.css`.
- Removed redundant per-component/container CSS files and imports.
- `App.css` is now the single CSS entry point with deterministic import order: `variables → shared → components → containers`.
- Kept `index.css` for global/native element styles.
- Removed unused/redundant styles and resolved CSS class conflicts while preserving the existing appearance.
- Fixed hidden CSS issues including `StartupProjects`/`shared` class conflicts, `TalkCard` media query handling, and `Skills`/`Greeting` style overlap.
- `App.tsx` remains unchanged.


## [0.4.2] - 2026-09-01
 
### Fixed
- `Main.tsx`: `window.matchMedia("(prefers-color-scheme: dark)")` was re-evaluated on every render — wrapped in `useMemo` so it only runs once
- `index.html`: removed hand-copied, hash-pinned font `preload` links (`Montserrat-Regular.dKSYcarW.ttf`, `Agustina.QfTSMhmS.woff`) that would silently 404 and stop preloading once a build regenerated different content hashes; replaced with a `?url`-based dynamic preload in `src/index.tsx` that always resolves to the actual current build asset
- `index.html` / `index.tsx`: corrected the `type` attribute for the Montserrat font preload from `font/woff` to `font/ttf`, matching its actual file extension
### Removed
- `Projects.tsx`: removed the unnecessary `FailedLoading = () => null` wrapper component — the failure branch now returns `null` directly
### Notes
- No visual or functional changes — this release is a bugfix + dead-code cleanup pass only

## [0.4.1] - 2026-09-01

### Fixed
- `Footer.tsx`: both `<p>` elements were empty, rendering a functionally invisible footer — content added back
- `Contact.tsx`: fallback `<img>` (shown when `illustration.animated === false`) was missing a `src`, resulting in a broken image — now uses `new URL(..., import.meta.url).href` for the placeholder asset, consistent with `skillProgress.tsx`
- `Greeting.tsx`, `Skills.tsx`: fallback placeholder `<img src="../../assets/images/placeholder.webp">` used a raw relative path instead of a Vite-resolved URL, which can point to a stale/incorrect path after build hashing — switched to `new URL(..., import.meta.url).href`
- `Footer.css`: the unscoped, global `.dark-mode` rule (with `!important`) could collide with the intentionally global `.dark-mode` wrapper rule in `Main.css` and leak onto unrelated elements — scoped it to `.dark-mode.footer-text`
- `Profile.tsx`: removed a runtime mutation of the imported `openSource` module object (`openSource.showGithubProfile = "false"`) inside the fetch error handler — an anti-pattern that also had no functional effect, since the render branch already short-circuits on `prof !== null`

### Removed
- `GithubProfileCard.types.ts`: dropped the unused `hireable?: string` field from the `GithubProfile` interface (the component actually reads the `isHireable` boolean from `portfolio.tsx`, never this field)

### Changed
- Extracted CSS classes duplicated verbatim across multiple stylesheets into a single shared file, `src/styles/shared.css` (imported once in `index.css`):
  - `.subTitle` — previously redefined identically in `App.css`, `Achievement.css`, `GithubProfileCard.css`, `Greeting.css` (twice, including an internal duplicate), `Skills.css`, and `StartupProjects.css`
  - `.card-title`, `.card-subtitle`, `.card-image` — previously redefined identically in `AchievementCard.css` and `StartupProjects.css`
- `Greeting.css`: removed a duplicated `.greeting-main { display: flex; }` block that was declared twice in the same file
- Kept the `!important`-overridden `.subTitle` in `Contact.css` as-is (intentional override, not a duplicate)

### Notes
- No visual or functional changes — this release is a bugfix + dead-code/structural cleanup pass only

## [0.4.0] - 2026-09-01

### Removed
- Full SCSS → native CSS migration: all 25 `.scss` files converted to `.css`
- `_globalColor.scss` → `src/styles/variables.css` (CSS custom properties, `:root`)
- Removed `sass-embedded` dependency
- Removed `.scss` extension from the `format` / `check-format` npm script glob patterns

### Changed
- Updated all component/container `.tsx` imports from `.scss` to `.css`
- Design tokens (colors, shadows, gradients) are now loaded once, centrally (`index.css` → `styles/variables.css`), instead of being imported per-file via `@use`

### Notes
- Visual appearance and functionality unchanged — only the styling implementation was refactored

## [0.3.0] - 2026-09-01

### Major dependency upgrades
- **React**: 18.3.1 → 19.2.8 (ran official `types-react-codemod` migration)
- **TypeScript**: 5.6.2 → 6.0.3
- **Vite**: 5.4.10 → 8.x
- **ESLint** + `typescript-eslint` + related plugins updated to latest, mutually compatible versions
- Node.js pinned to v22 for local dev and Netlify builds (required by Vite 8)

### Removed
- `@emotion/react` — re-added after discovering it's an actual peer dependency of `react-awesome-reveal` (initially thought unused)
- `react-twitter-embed` — unused, no longer referenced anywhere
- `gh-pages` — unused (no `deploy` script; project deploys via Netlify)
- `glob` — unused, no direct references in source
- `jest`, `jest-canvas-mock`, `@testing-library/jest-dom` — test setup was broken (`test` script called a non-existent `vite test` command) and unused; removed entirely
- `react-headroom` — replaced with a small custom `useHeadroom` hook (no dependency, avoids peer-dependency conflicts with React 19)
- `react-easy-emoji` — replaced with native Unicode emoji strings (no longer needed on modern platforms)
- `src/App.test.js` — removed along with the Jest setup
- `src/serviceWorker.tsx` — dead code, `register()` was never called; only `unregister()` was used, and it relied on broken `process.env` references incompatible with Vite

### Fixed
- `skillProgress.tsx`: replaced CommonJS `require()` image import with Vite-compatible `new URL(..., import.meta.url).href`
- `vite.config.ts`: removed obsolete `css.preprocessorOptions.scss.api: 'modern-compiler'` option (modern Sass API is the default since Vite 6)
- Added `@types/node` + `"types": ["node"]` in `tsconfig.node.json` to fix missing Node typings in `vite.config.ts`
- Worked around a Vite 8 CJS/ESM default-export interop issue affecting `lottie-react` and `react-headroom` (unwrapped `.default` manually before the headroom replacement)
- `GithubRepoCard.tsx`, `StartupProject.tsx`: `var` → `const`
- Removed a stale `eslint-disable-next-line jsx-a11y/anchor-is-valid` comment referencing a plugin that isn't installed
- Replaced `any` types with proper types/generics in `DisplayLottie.tsx`, `useLocalStorage.tsx`, and `Projects.tsx` (now uses the existing `GithubRepo` type)
- `npm audit`: resolved all reported vulnerabilities (dev-only, transitive ESLint tooling dependencies)

### Cleaned up
- Removed dead `eslintConfig` field from `package.json` (leftover from Create React App, conflicted with the flat ESLint config)
- Removed dead `browserslist` field from `package.json` (not read by Vite/esbuild; no `autoprefixer` or legacy plugin consumes it)
- Removed duplicate Sass installation — kept `sass-embedded` only (matches the modern compiler API used by Vite)

### Infrastructure
- Added `netlify.toml` pinning `NODE_VERSION = "24"` to match Vite 8's Node requirement

---

## [0.2.0] - prior state

- React 18 + Vite 5 + TypeScript 5.6 project baseline (CRA-to-Vite migration already completed prior to this changelog).