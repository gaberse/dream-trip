# Dream Trip — Mallorca 2026 🏝️

A collaborative trip planner built for a group of friends heading to Mallorca. Everyone votes on activities, adds their own ideas, and the app generates a shared week schedule — no spreadsheets needed.

## What it does

- **Welcome → Name → Voting → Results** flow: each person goes through on their own device
- Vote on curated activities with preference levels (love it / fine / skip)
- Add custom activity ideas (with emoji, link, and category)
- Real-time vote sync via Firestore when Firebase is configured
- Auto-generated week schedule based on group preferences
- `/admin?key=mallorca2026` — admin view with full rankings and schedule editor

## Stack

- React 19 + TypeScript + Vite
- Firebase Firestore (real-time sync) — falls back to localStorage without it
- Deployed on Vercel (SPA routing via `vercel.json`)

## Local setup

```bash
pnpm install
cp .env.example .env.local   # fill in Firebase credentials (optional)
pnpm dev
```

Without Firebase env vars the app runs fully on localStorage — useful for local testing.

## Environment variables

| Variable | Description |
|---|---|
| `VITE_FIREBASE_API_KEY` | Firebase project API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Firestore project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase app ID |

## Deploy

```bash
vercel deploy --prod
```

SPA routing is handled by `vercel.json` — all paths rewrite to `index.html`.
