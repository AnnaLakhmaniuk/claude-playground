# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

TV show catalog: a single page that shows cards (image + name) of TV shows from the TVmaze API (https://www.tvmaze.com/api).

Stack: React 19, TypeScript, Vite 8, Tailwind CSS 4 (`@tailwindcss/vite`), React Router 8, TanStack Query 5, oxlint.

## Commands

Node 22 is required (`.nvmrc`). The default Node on this machine is 18, so run `nvm use` first.

- `npm run dev` — dev server on http://localhost:5173
- `npm run build` — type check (`tsc -b`) and production build
- `npm run lint` — oxlint

There are no tests yet.

## Architecture

- `src/api/tvmaze.ts` — `Show` type and `fetchShows()` (`GET /shows?page=N`, first 20 items).
- `src/hooks/useShows.ts` — TanStack Query hook around `fetchShows`.
- `src/components/` — `ShowCard`, `Spinner`.
- `src/pages/CatalogPage.tsx` — loading / error / grid states.
- `src/pages/NotFoundPage.tsx` — `*` route; `src/pages/ErrorPage.tsx` — router `errorElement` (404 → NotFoundPage, else a generic error).
- `src/main.tsx` — `QueryClientProvider` and the router (`/`, `*`, shared `errorElement` on a pathless parent route).

UI text is in Ukrainian.
