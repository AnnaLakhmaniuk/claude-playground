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

- `src/api/tvmaze.ts` — `Show` type, `fetchShows()` (`GET /shows?page=N`, first 20 items) and `searchShows()` (`GET /search/shows?q=`).
- `src/hooks/useShows.ts`, `useSearchShows.ts` — TanStack Query hooks around `fetchShows` / `searchShows`.
- `src/hooks/useDebouncedValue.ts` — debounce for the search input (300 ms).
- `src/hooks/useTheme.ts` — light/dark theme state; toggles the `dark` class and `color-scheme` on `<html>` and saves the choice to `localStorage.theme`.
- `src/components/` — `ShowCard` (button; opens the details modal), `ShowModal` (native `<dialog>` with show details; hides empty fields; closes by button, Esc, backdrop click), `Spinner`, `SearchInput`, `ThemeToggle` (icon button next to the catalog heading).
- `CatalogPage` keeps the selected show in local state (not in the URL); the modal uses data from the list, no extra request.
- Theme: `src/index.css` defines a class-based `dark:` variant (`.dark` on `<html>`); an inline script in `index.html` applies the saved theme before React renders (default: light).
- `src/pages/CatalogPage.tsx` — search input; catalog (loading / error / grid) when the query is empty, else search results (loading / error / «Нічого не знайдено» / grid).
- `src/pages/NotFoundPage.tsx` — `*` route; `src/pages/ErrorPage.tsx` — router `errorElement` (404 → NotFoundPage, else a generic error).
- `src/main.tsx` — `QueryClientProvider` and the router (`/`, `*`, shared `errorElement` on a pathless parent route).

UI text is in Ukrainian.
