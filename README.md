# AccraTransit — Train-Style Commuter Route Guide & Live Traffic Tracker
 
AccraTransit treats Accra's informal trotro and bus network like a structured metro rail system: color-coded lines, fixed stop sequences, exact boarding spots, crowd-verified fares, and live congestion detection, with **no paid APIs**.
 
## The Problem
 
Public transport in Accra lacks structured route maps, clear boarding instructions, accurate fare schedules, and real-time congestion visibility. Commuters are left guessing where to board, what to pay, and which corridors are gridlocked.
 
## Core Features
 
- **Color-coded transit lines** with fixed stop sequences and headway frequencies (every 5–10 mins at peak, 15 mins off-peak)
- **Platform Guides** for every station: exact boarding spot, mate hand-signal and callout guide, live queue status (Clear / Moderate / Long)
- **Route planner** that finds direct lines and 1-transfer connections between two stations
- **Two-layer traffic detection**
  - *Layer 1 — Crowd reports:* riders report gridlock, long queues, accidents, roadblocks or flooding. Reports auto-expire after 60 minutes unless another commuter confirms them.
  - *Layer 2 — Trip-speed detection:* riders tap "Start Trip" and "Arrived". If actual time greatly exceeds the segment's baseline (e.g. a 10-minute hop takes 22+ minutes), the segment is automatically flagged heavy.
- **Crowd-verified fares** with upvotes and price-change reports
- **Saved commutes** dashboard showing live line status and current fares
- **Reputation points** for verifying fares and reporting traffic
## Transit Lines
 
| Line | Color | Route |
|---|---|---|
| Red | `#DC2626` | Adenta Barrier → Madina Zongo Junction → Legon / Okponglo → Shiashie → 37 Station → Kwame Nkrumah Circle |
| Blue | `#2563EB` | Achimota Station → Dome → Haatso → Atomic Junction → Legon → Madina |
| Gold | `#D97706` | 37 Station → Airport → Accra Mall (Tetteh Quarshie) → Spintex → Nungua Barrier → Tema Community 1 |
| Green | `#16A34A` | Kwame Nkrumah Circle → Kaneshie Station → Odorkor → Mallam → Weija → Kasoa |
 
## Tech Stack
 
| Layer | Technology |
|---|---|
| Frontend | React, Vite, TypeScript, React Router, Axios, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB Atlas with Mongoose |
| Auth | JWT stored in an httpOnly cookie |
 
---
 
## Getting Started
 
### Prerequisites
 
- Node.js 20 or newer
- Git
- A MongoDB Atlas connection string (ask the team lead)
### Clone and run the frontend
 
```bash
git clone https://github.com/<org-or-username>/<repo-name>.git
cd <repo-name>
git checkout develop
cd client
npm install
npm run dev
```
 
The app runs at `http://localhost:5173`. Vite proxies `/api` requests to `http://localhost:5000`.
 
### Run the backend
 
```bash
cd server
npm install
cp .env.example .env     # then fill in the values
npm run dev
```
 
Required `.env` values:
 
```
PORT=5000
MONGODB_URI=<your Atlas connection string>
JWT_SECRET=<long random string>
CLIENT_ORIGIN=http://localhost:5173
```
 
### Seed the database
 
```bash
cd server
npm run seed
```
 
The seed script (owned by Member 3) loads the canonical stations, all four lines and baseline travel times.
 
### One-time setup (team lead / Member 1 only)
 
Only **one** person scaffolds the client. Everyone else clones it. If two people run `npm create vite`, the projects will conflict.
 
```bash
git clone https://github.com/<org-or-username>/<repo-name>.git
cd <repo-name>
npm create vite@latest client -- --template react-ts
cd client
npm install
npm install react-router-dom axios
npm install -D tailwindcss @tailwindcss/vite
```
 
Configure `client/vite.config.ts`:
 
```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
 
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { proxy: { '/api': 'http://localhost:5000' } },
})
```
 
And `client/src/index.css`:
 
```css
@import "tailwindcss";
 
@theme {
  --color-line-red: #DC2626;
  --color-line-blue: #2563EB;
  --color-line-gold: #D97706;
  --color-line-green: #16A34A;
}
```
 
Root `.gitignore`:
 
```
node_modules
dist
.env
```
 
Then create `develop`, push it, and protect it on GitHub (Settings → Branches → require a pull request before merging).
 
---
 
## Project Structure
 
### Frontend: `client/src/`
 
Organized by **feature**, so each member owns whole folders.
 
```
client/src/
├── app/                      # App shell
│   ├── App.tsx               # All routes declared up front
│   ├── Layout.tsx            # Navbar + <Outlet/> + ActiveTripBar mount point
│   └── Navbar.tsx
├── api/
│   ├── client.ts             # Axios instance (baseURL '/api', withCredentials)
│   ├── auth.ts               # M1
│   ├── planner.ts            # M1
│   ├── stations.ts           # M2
│   ├── trips.ts              # M2
│   ├── lines.ts              # M3
│   ├── traffic.ts            # M4
│   ├── fares.ts              # M5
│   └── commutes.ts           # M5
├── types/                    # One file per model
│   ├── user.ts  station.ts  line.ts  traffic.ts  fare.ts  commute.ts
├── features/
│   ├── auth/                 # M1: LoginPage, RegisterPage, AuthContext, ProtectedRoute, ProfilePage
│   ├── planner/              # M1: RoutePlannerPage, RouteResultCard
│   ├── stations/             # M2: StationDirectoryPage, StationDetailPage, StationFormModal, QueueSelector
│   ├── trip/                 # M2: ActiveTripBar, StartTripModal, useActiveTrip
│   ├── lines/                # M3: LinesPage, LineMap, LineBuilderPage, StationNode
│   ├── traffic/              # M4: TrafficFeedPage, ReportModal, AlertCard
│   ├── fares/                # M5: FareLookupPage, FareCard
│   └── commutes/             # M5: MyCommutesPage, CommuteCard
├── components/common/        # Modal, Button, Spinner, LineBadge (shared; keep PRs small)
└── main.tsx
```
 
### Backend: `server/src/`
 
```
server/src/
├── config/                   # db connection, env loading
├── models/                   # User, Station, TransitLine, FareSchedule, TrafficAlert, SavedCommute, ActiveTrip
├── routes/                   # auth, stations, lines, traffic, trips, fares, commutes
├── controllers/              # one per route file
├── middleware/               # auth (JWT cookie), error handler, validation
├── services/                 # planner.ts (M1), tripDetection.ts (M4), reputation.ts (M1)
├── seed/                     # seed.ts (M3)
└── index.ts
```
 
---
 
## Work Division
 
Every member owns **one frontend slice and one backend slice**.
 
### Member 1 — Auth, Profiles & Route Planner
**Name:** `<fill in>`
 
| Frontend | Backend |
|---|---|
| App shell: `App.tsx`, `Layout.tsx`, `Navbar.tsx` (first PR) | `User` model |
| Login and Register pages | `POST /api/auth/register`, `/login`, `/logout`, `GET /api/auth/me` |
| `AuthContext` with persistence | JWT httpOnly-cookie middleware |
| `ProtectedRoute` wrapper | Reputation increment helper |
| Profile page (contributor rank and points) | `GET /api/lines/plan?from=&to=` (direct + 1-transfer) |
| Route Planner UI | |
 
### Member 2 — Stations, Platform Guides & Trip Tracker
**Name:** `<fill in>`
 
| Frontend | Backend |
|---|---|
| Searchable Station Directory | `Station` model |
| Station Platform Detail page (boarding spot, hand-signal guide, queue selector) | Full CRUD: `/api/stations` |
| Create/Edit Station modal | `PATCH /api/stations/:id/queue` |
| Active Trip Tracker bar (sticky, mounted in `Layout`) | `ActiveTrip` model and `POST /api/trips/start` |
 
### Member 3 — Transit Lines & Seed Data
**Name:** `<fill in>`
 
| Frontend | Backend |
|---|---|
| Train-style vertical Line Map (colored track, station nodes) | `TransitLine` model |
| Lines list page | Full CRUD: `/api/lines` |
| Add/Edit Line builder | Seed script with canonical stations, all four lines, baseline times |
 
### Member 4 — Traffic Alerts & Trip-Speed Detection
**Name:** `<fill in>`
 
| Frontend | Backend |
|---|---|
| Live Corridor Traffic Feed | `TrafficAlert` model with 60-minute TTL index |
| "Report Traffic / Queue" modal | Alert CRUD: `/api/traffic` |
| Alert confirm button and expiry display | `POST /api/traffic/:id/confirm` (extends expiry) |
| | `POST /api/trips/end` and slow-segment detection |
 
### Member 5 — Fares & Saved Commutes
**Name:** `<fill in>`
 
| Frontend | Backend |
|---|---|
| Fare Lookup page and Fare cards | `FareSchedule` and `SavedCommute` models |
| "Confirm Price" and "Report Price Change" buttons | Full CRUD: `/api/fares`, `/api/commutes` |
| My Commutes dashboard (live line status and current fares) | `POST /api/fares/:id/verify` with anti-abuse guards |
 
### Folder ownership (frontend)
 
| Member | Owns |
|---|---|
| 1 | `app/`, `features/auth`, `features/planner`, `api/auth.ts`, `api/planner.ts` |
| 2 | `features/stations`, `features/trip`, `api/stations.ts`, `api/trips.ts` |
| 3 | `features/lines`, `api/lines.ts` |
| 4 | `features/traffic`, `api/traffic.ts` |
| 5 | `features/fares`, `features/commutes`, `api/fares.ts`, `api/commutes.ts` |
 
---
 
## Database Schema
 
Seven MongoDB collections (six core plus `ActiveTrip`).
 
| Model | Key fields |
|---|---|
| **User** | `fullName`, `email` (unique), `passwordHash`, `role` (commuter/admin), `homeStationId?`, `reputationPoints` |
| **Station** | `name`, `area`, `landmark`, `boardingTip`, `coordinates {lat,lng}`, `queueStatus` (clear/moderate/long_queue) |
| **TransitLine** | `code`, `name`, `colorHex`, `vehicleType` (Trotro/Metro Mass/Ayalolo), `peakFrequencyMins`, `offPeakFrequencyMins`, `stops[] {stationId, stopOrder, baselineMinsFromPrev, trafficStatus}` |
| **FareSchedule** | `lineId`, `originStationId`, `destinationStationId`, `fareGHS`, `upvotes[]`, `lastVerifiedAt` |
| **TrafficAlert** | `lineId`, `stationId?`, `alertType` (gridlock/long_queue/accident/flooding/auto_slowdown), `severity`, `note`, `isAutoDetected`, `confirmedBy[]`, `expiresAt` |
| **SavedCommute** | `userId`, `title`, `originStationId`, `destinationStationId`, `lineId` |
| **ActiveTrip** | `userId`, `lineId`, `startStopOrder`, `startedAt` |
 
## API Overview
 
| Area | Endpoints |
|---|---|
| Auth | `POST /api/auth/register`, `POST /login`, `POST /logout`, `GET /me` |
| Stations | `GET/POST /api/stations`, `GET/PUT/DELETE /api/stations/:id`, `PATCH /api/stations/:id/queue` |
| Lines | `GET/POST /api/lines`, `GET/PUT/DELETE /api/lines/:id`, `GET /api/lines/plan?from=&to=` |
| Traffic | `GET/POST /api/traffic`, `PUT/DELETE /api/traffic/:id`, `POST /api/traffic/:id/confirm` |
| Trips | `POST /api/trips/start`, `POST /api/trips/end` |
| Fares | `GET/POST /api/fares`, `PUT/DELETE /api/fares/:id`, `POST /api/fares/:id/verify` |
| Commutes | `GET/POST /api/commutes`, `PUT/DELETE /api/commutes/:id` |
 
Request and response shapes live in `docs/api-contract.md` (to be written on day one).
 
---
 
## Design Decisions to Follow
 
These prevent bugs the team would otherwise hit later.
 
1. **One canonical Station per physical place.** "Legon" and "Legon / Okponglo" must be the same document, or transfer search will never find connections. The seed script reuses station IDs across lines.
2. **TTL index:** use `expireAfterSeconds: 0` on `expiresAt`. MongoDB's cleanup runs about once a minute, so alerts may linger briefly. Confirming an alert adds the user to `confirmedBy` and pushes `expiresAt` forward 60 minutes.
3. **Trip telemetry is server-side.** `POST /api/trips/start` creates an `ActiveTrip`; `POST /api/trips/end` computes duration on the server, so clients can't fake timestamps.
4. **Smart detection needs consensus.** Require 2–3 trips on the same segment within 30 minutes, use the median duration, and discard impossibly short or long trips. Auto-detected alerts use the same TTL so status resets itself.
5. **Only Member 4's service writes `trafficStatus`.** Use `$set` on `stops.$.trafficStatus`, never save the whole line document.
6. **Fare guards:** unique index on `(lineId, originStationId, destinationStationId)`, use `$addToSet` for upvotes, and block self-verification so reputation can't be farmed.
7. **Logout works only with cookies.** Store the JWT in an httpOnly cookie so the server can clear it.
---
 
## Git Workflow & Grading Rules
 
### Branches
 
- `main`: stable, presentation-ready only
- `develop`: integration branch, protected, PR required
- Feature branches: `feat/<feature>-<yourname>` (e.g. `feat/station-directory-cycy`)
### Requirements per member
 
- At least **8 real commits**, with at least **3 frontend** and **3 backend**
- At least **2 pull requests** opened from `feat/<feature>-<yourname>`
- At least **1 teammate PR reviewed and merged**
### Commit messages
 
```
feat(stations): add station directory search
fix(auth): clear cookie on logout
chore: update dependencies
```
 
### Pull request checklist
 
- [ ] Branch name follows `feat/<feature>-<yourname>`
- [ ] Targets `develop`, not `main`
- [ ] App runs with `npm run dev` and no console errors
- [ ] Only touches files in your owned folders (or discussed shared changes)
- [ ] Types match `client/src/types/`
- [ ] A teammate has reviewed it
### Day-one checklist
 
- [ ] Member 1 commits the app shell with all routes pointing to placeholder pages
- [ ] Member 1 or 2 commits the type files
- [ ] Member 3 commits the seed script and canonical stations
- [ ] Everyone is added as a GitHub collaborator
- [ ] `docs/api-contract.md` agreed
- [ ] Auth middleware mocked so no one is blocked waiting on Member 1
- [ ] `LineBadge` shared component built early (Members 3, 4 and 5 all use it)
---
 
## Timeline
 
Weeks 11 and 12 are presentation weeks. Aim to have the following done before then:
 
1. Skeleton, auth, stations, and seeded lines working end to end
2. Planner, fares and traffic alerts working
3. Trip-speed detection and saved commutes working
4. Polish, demo data, and presentation rehearsal
## Team
 
| Member | Name | GitHub |
|---|---|---|
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
 