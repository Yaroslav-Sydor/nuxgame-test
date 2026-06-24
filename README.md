# NuxGame — Senior Front-End Test Task

Login + Todo dashboard built with **Nuxt 3 / Vue 3 (Composition API) / TypeScript**, consuming the [jsonplaceholder](https://jsonplaceholder.typicode.com) REST API.


---

## Features (mapped to the task)

**Login page (`/`)**
- Form with `Username`, `Phone number` and a `Login` button.
- Username input accepts **letters only**; phone input accepts **digits and symbols** (letters blocked) — enforced live via a reusable `sanitize` filter on the input.
- On submit, `GET /users` is fetched and the credentials are matched:
  - match → redirect to `/dashboard`;
  - no match → `Login error`.
- To sign in, use any `/users` entry whose `username` is letters-only (e.g. `Bret`) with its phone from the API — phones are matched by significant digits, so formatting/extension don't matter.

**Dashboard (`/dashboard`, auth-protected)**
- Authenticated user's personal data rendered at the top (`UserCard`).
- Todo list from `GET /todos`:
  1. All todos rendered as a list.
  2. Filters: **status** (`All / Completed / Uncompleted / Favorites`) and **userId** (numbers + `All Users`).
  3. **Search by title**, applied on top of the active filters (debounced).
  4. **Create todo** block (`User ID` + `Title` + `Add`) — added to the list after a successful API response.
  5. **Favorites** toggle, persisted by id in `localStorage`.
- Responsive layout using Flexbox + CSS Grid.

> ⚠️ The task requires the username field to be **letters-only**, but some jsonplaceholder usernames contain `.`/`_` (e.g. `Leopoldo_Corkery`). Those users are not loginable by design — pick a letters-only username.

---

## Tech stack

- **Nuxt 3** (SPA, `ssr: false`) + **Vue 3** Composition API (`<script setup>`)
- **TypeScript** (strict, `noUncheckedIndexedAccess`)
- **Pinia** (setup stores) for state
- **SCSS** with design tokens + BEM (no Tailwind — see below)
- **Vitest** + `@vue/test-utils` + `@nuxt/test-utils` for unit/component tests
- **ESLint 9** flat config via `@nuxt/eslint` + **ESLint Stylistic** (the single formatter — no Prettier)
- **@vite-pwa/nuxt** for PWA / Service Worker
- **Docker** for local dev and production

---

## Architecture — lightweight Feature-Sliced Design

FSD is applied **pragmatically**: only the layers that earn their place, no empty slices. Dependencies always point downward: `pages → widgets → features → entities → shared`.

```
src/
├── pages/        # thin route shells (index = login, dashboard)
├── layouts/      # header/footer chrome
├── middleware/   # auth route guard
├── widgets/      # login-form, user-profile, todo-board
├── features/     # auth (store), todos (store + filter/search/create UI)
├── entities/     # user, todo (models, api, ui, pure filter logic)
└── shared/       # api (http client), lib (validators/phone/storage/debounce), ui, styles
```

Each slice exposes a public API via `index.ts`, so imports cross slice boundaries only through the front door.

---

## Key decisions (and why)

- **Phone matching by digits.** jsonplaceholder phones are "dirty" (`1-770-736-8031 x56442`). A naive string compare would never match, so `normalizePhone` drops the extension and non-digits, and login compares significant digits.
- **Optimistic create.** `POST /todos` on jsonplaceholder always returns `id: 201` and never persists. The new todo is added to the local list with a locally-unique id after a successful response.
- **No Tailwind, custom SCSS instead.**  a token-driven SCSS + BEM setup demonstrates that depth (cascade, custom properties, responsive Flexbox/Grid) and scales cleanly. SCSS is the modern syntax of the Sass preprocessor.
- **One machine-enforced code style.** Formatting is owned by ESLint Stylistic in a single flat config — there is no Prettier and therefore no formatter conflicts. `npm run lint:fix` makes every file identical in style.
- **SPA over SSR (`ssr: false`).** Auth lives in `localStorage` (client-only), so SSR would only cause hydration mismatches (server renders "logged out", client "logged in"). Running as a SPA keeps the route guard purely client-side and the dashboard protected without that mismatch.
- **No premature optimization.** ~200 todos render fine without virtualization; search is debounced and filtering is a pure `computed`. Runtime validation (Zod) was deliberately skipped for a fake API — noted as the next step for production.

---

## Getting started

Requires **Node ≥ 20.19** (Node 22 recommended — see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:3000
```

### Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` / `lint:fix` | Lint (and autofix) |
| `npm run typecheck` | `vue-tsc` type check |
| `npm run test` | Run unit/component tests |
| `npm run test:coverage` | Tests with coverage report |

---

## Testing

```bash
npm run test:coverage
```

66 tests covering pure logic (filters, sorting, validators, phone normalization, debounce, storage, toasts), the Pinia store, and components/widgets (LoginForm, TodoBoard, TodoItem, TodoCreateForm, BaseInput/BaseSelect, …).

Component tests touching Nuxt composables (e.g. `navigateTo`) run in the Nuxt test environment via `mockNuxtImport` + `mountSuspended`.

---

## Docker

```bash
# Production (Nitro server) on http://localhost:3000
docker compose up --build web

# Dev server with hot-reload
docker compose --profile dev up
```

---

## PWA

Configured via `@vite-pwa/nuxt` (auto-update SW, web manifest, runtime `NetworkFirst` caching of the API).

Because the app is a SPA (`ssr: false`), build it as static output so the app shell (`/`) is precached and the offline navigation fallback works:

```bash
npm run generate
npx serve .output/public -s   # serve over localhost (a secure context) to test the SW
```

The SW is disabled in dev; test it from the generated build (DevTools → Application → Service Workers / Manifest, then toggle Offline).

> Use `npm run generate` (not `npm run build`) for PWA. With `ssr: false`, `npm run build` produces a Nitro server bundle without an `index.html`, so `/` is never precached and the SW throws `non-precached-url :: [{"url":"/"}]` (the `navigateFallback: '/'` points to a missing precache entry). `npm run generate` emits a static `index.html`, so `/` is precached and the fallback resolves cleanly.

---
