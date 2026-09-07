# Grand Theft Auto: San Andreas — Mission & Weapons Compendium

A responsive, interactive reference app for GTA: San Andreas missions, weapons, maps, lore, and police scanner content. The site combines a GTA-inspired interface with long-form mission guides, a searchable mission database, persistent progress tracking, and an interactive Three.js armory.

## Requirements

- Node.js 18 or newer
- npm 9 or newer
- A Supabase PostgreSQL database for cross-device progress persistence

## Configure the database securely

Copy `.env.example` to `.env` and set `DATABASE_URL` to the Supabase PostgreSQL connection string. The value is server-only: do not prefix it with `VITE_`, do not place it in frontend code, and never commit `.env`.

Apply `schema.sql` to the Supabase SQL editor or with a PostgreSQL migration tool. It creates the `public.player_progress` table and enables row-level security. The Express API uses the server-side connection string and never exposes database credentials to the browser.

## Run locally

Install dependencies, start the API in one terminal, and start Vite in another:

```bash
npm install
npm run api
npm run dev
```

The frontend runs on `http://localhost:3000` and proxies `/api` requests to the API on port `4000`.

## Production

Build the frontend and start the single production server:

```bash
npm run lint
npm run build
npm start
```

Set `NODE_ENV=production`, `DATABASE_URL`, and optionally `PORT` in the hosting environment. The production Express server serves the compiled Vite app and exposes the health endpoint at `/api/health`.

## Project structure

- `src/data` contains the mission and weapon reference data.
- `src/components` contains the responsive GTA-themed interface components.
- `src/utils` contains browser-side utilities such as UI sound effects.
- `src/App.tsx` coordinates navigation, mission completion state, and server synchronization.
- `server.js` provides the secure PostgreSQL-backed progress API and production static hosting.
- `schema.sql` contains the database table and security setup.

The app keeps an immediate local fallback for offline use and synchronizes mission completion and wanted-level state with Supabase when the API is configured. If a hosting provider cannot reach Supabase's direct database hostname, use the Session Pooler connection string from Supabase's Connect panel as `DATABASE_URL` instead.
