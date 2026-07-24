# Universal Business Desk

A fully local-first, offline-capable small business operating app. Data lives completely on the device using IndexedDB (no servers, no logins).

## Features
- **Zero Login:** Open the app and start recording sales immediately.
- **Local First Architecture:** 100% offline functionality. Uses Dexie.js (IndexedDB) as the primary store.
- **Multi-Business Types:** Designed for shops, services, memberships, or mixed models.
- **Action-Oriented Desk:** A centralized operational dashboard (the Desk Module) bringing alerts, recent activity, and quick actions into one place.
- **PWA Ready:** Installable as a Progressive Web App out of the box, with offline caching.
- **Mobile Ready:** Designed for mobile-first workflows and can be wrapped into an Android APK via Capacitor.

## Getting Started Locally
`npm install`
`npm run dev` (run in background if needed)

## Production Deployment (Web / Vercel)
`npm run build`
Upload the generated `dist` folder to Vercel (or any static hosting). Vercel requires zero configuration because the app is completely client-side. The provided `vercel.json` ensures SPA fallback routing works correctly.

## Android APK Build (Capacitor)
`npm run build`
`npx cap sync android`
`npx cap open android`
*In Android Studio, click `Build` -> `Build Bundle(s) / APK(s)` -> `Build APK(s)`.*

## Architecture Notes
The application features a modular architecture, specifically isolating the `Desk` module (`src/modules/desk`) from standalone CRUD pages. The Desk aggregates data from the shared repository (`src/db/repository.ts`) using specialized selectors (`deskSelectors.ts`) to form a coherent daily operations view.

## Data Warning
**All business data lives ONLY on the device.** There are no background server syncs. Uninstalling the app or clearing browser data without exporting a backup will permanently delete all data. Use the Settings page to export/import JSON backups.
