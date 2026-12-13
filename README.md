<h1>
  <img src="./public/logo.png" alt="GameHub logo" width="40" height="40" align="absmiddle" />
<a href="https://gamehub-nextjs-v0.vercel.app">GameHub</a></h1>

A fast, responsive game discovery app. Browse games with infinite scroll, filter by genre and platform, sort, search with live suggestions, and open a details page with trailer and screenshots. Every filter lives in the URL, so any view can be shared or bookmarked.

**[Live demo](https://gamehub-nextjs-v0.vercel.app)**


---

## Features

- **Infinite scroll** game list with loading skeletons, empty state and error state
- **Filters in the URL**: genre (sidebar), platform (dropdown), and sort order, all shareable and back-button friendly
- **Search dialog** with debounced suggestions (limited to 5 results), then a full search on submit
- **Game details page** with description, publishers, trailer and screenshots
- **Dark / light mode** (follows system preference)
- **SEO**: dynamic metadata per game (`generateMetadata`), canonical URLs, Open Graph image, favicon
- **Content filtering on the server**: only games with a Metacritic rating are listed, and Adults Only titles are excluded
- **Responsive** layout from mobile to desktop, with a collapsible sidebar

## Screenshots

| Home | Games List |
|---|---|
| ![Home](./docs/screenshots/home.png) | ![Games List](./docs/screenshots/games-list.png) |

| Filters & sidebar | Search dialog |
|---|---|
| ![Filters](./docs/screenshots/filters.png) | ![Search dialog](./docs/screenshots/search.png) |

| Game details | Light mode  |
|---|---|
| ![Details](./docs/screenshots/game-details.png) | ![Light Mode](./docs/screenshots/light-mode.png) |

| Mobile | Moile Sidebar  |
|---|---|
| ![Mobile](./docs/screenshots/mobile-view.png)  | ![Mobile side](./docs/screenshots/mobile-side-view.png)  |



## Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js (App Router), React 19, TypeScript |
| Styling & UI | Tailwind CSS, shadcn/ui (Base UI), lucide-react |
| Data fetching | TanStack Query (infinite queries), `react-infinite-scroll-component` |
| Theming | next-themes |
| API | [RAWG Video Games Database API](https://rawg.io/apidocs) |
| Package manager | pnpm |

## Architecture

The RAWG API key must never reach the browser, so all calls to RAWG go through the server.

```
Server Components (game details)
        │  getGameDetails(), getGameScreenshots()
        ▼
   lib/rawg.ts  ──────────────►  RAWG API
   (server-only, adds the key,     ▲
    caches with revalidate)        │
        ▲                          │
        │                          │
Route Handlers  /api/games, /api/genres, /api/platforms
        ▲   (whitelist of allowed query params, forced Metacritic filter)
        │
Client: fetch + TanStack Query hooks (useGames, useGenres, usePlatforms)
        ▲
        │
UI components ◄── filters read from / written to the URL
```

**Key decisions**

- **One door to RAWG:** `lib/rawg.ts` is marked `server-only`, so importing it in a Client Component fails the build instead of leaking the key.
- **Proxy with a whitelist:** the route handlers only forward the params the UI actually uses (`page`, `page_size`, `genres`, `parent_platforms`, `ordering`, `search`), and the key and Metacritic filter are applied after the user's params so they can't be overridden. `page_size` is capped.
- **URL as the source of truth for filters:** a single `useQueryFilters` hook reads and writes the query string, and the filters become part of the TanStack Query key, so changing a filter refetches from page 1 automatically.
- **Search UX:** the input updates instantly, the suggestions query runs only after a short debounce, and the results list is memoized so typing doesn't re-render it.
- **Server Components where possible:** the details page fetches on the server and exports `generateMetadata`; Client Components are limited to interactive parts.

## Project structure (simplified)

```
app/
├─ (with-sidebar)/games/        # games list page + sidebar layout
├─ (no-sidebar)/games/[slug]/   # game details page
├─ api/                         # games, genres, platforms route handlers
├─ layout.tsx · error.tsx · not-found.tsx
components/                     # layout (navbar, sidebar), shared UI, shadcn/ui
features/
├─ games/                       # api, hooks, components, 
├─ genres/
└─ platforms/
lib/                            # rawg.ts (server-only), utils
providers/                      # React Query + theme providers
types/                          # shared TypeScript types
```

## Getting started

**Requirements:** Node.js 20+ and [pnpm](https://pnpm.io/)

```bash
# 1. Clone
git clone https://github.com/emanmohamedsr/gamehub
cd gamehub

# 2. Install
pnpm install

# 3. Environment variables
cp .env.example .env.local
# then fill in your values (see below)

# 4. Run
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

| Variable | Description |
|---|---|
| `RAWG_API_KEY` | Your free key from [rawg.io/apidocs](https://rawg.io/apidocs) (server only) |
| `SITE_URL` | Public URL of the site, used for canonical links and Open Graph (`http://localhost:3000` in dev) |

### Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Start the dev server |
| `pnpm build` | Production build |
| `pnpm start` | Run the production build |
| `pnpm lint` | Run ESLint |

## Possible next steps

- Favorites / wishlist
- Authentication and saved lists
- Multi-select filters
- Unit and end-to-end tests

## 👩‍💻 Author

Built by **Eman**

[Email]([Email](mailto:eman.soliman.dev@gmail.com)) · [GitHub](https://github.com/emanmohamedsr) · [LinkedIn](https://www.linkedin.com/in/eman-soliman-33a550329/) · [Portfolio](https://eman-soliman.vercel.app/)
