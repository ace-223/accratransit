# AccraTransit — Frontend
 
AccraTransit turns Accra's trotro and bus network into a train-style transit guide: color-coded lines, exact boarding spots, mate hand-signal guides, crowd-verified fares and live traffic detection. It is built for daily commuters who need to know where to board, what to pay and which corridors are gridlocked.
 
**Live site:** https://…
**Backend repo:** https://github.com/DCIT323-MULTIMEDIA-AND-WEB-DESIGN-26-27/dcit323-project-g77-backend
**Backend API (live):** https://…
 
## Team
 
| Name | Student ID | What I worked on |
|---|---|---|
| Emefa Deotormenyo Amoaku | 22370629 ||
| Member 2 — _name_ | _ID_ ||
| Member 3 — _name_ | _ID_ ||
| Member 4 — _name_ | _ID_ ||
| Member 5 — _name_ | _ID_ ||
 
## Tech stack
 
- React 19 with TypeScript, built with Vite
- Tailwind CSS
- React Router
- Axios (with a request interceptor that attaches the login token)

## Getting started
 
```bash
git clone <this repo>
cd <this repo>
npm install
cp .env.example .env   # PowerShell: Copy-Item .env.example .env
npm run dev
```

 
### Environment variables
 
Keep secrets out of the repo: `.env.example` holds names only, and your real `.env` is never committed.
 
| Variable | What it's for | Example |
|---|---|---|
| `VITE_API_URL` | URL of the backend API (no trailing slash, no `/api`) | `http://localhost:5000` |
 
## Project structure
 
The code is grouped by feature, so each member owns whole folders.
 
```
src/
├── app/                  # App.tsx (all routes), Layout.tsx, Navbar.tsx
├── api/                  # Axios client plus one file per resource
├── types/                # One TypeScript interface file per model
├── features/
│   ├── auth/             # Login, Register, Profile, AuthContext, ProtectedRoute
│   ├── planner/          # Route planner
│   ├── stations/         # Station directory and platform detail
│   ├── trip/             # Active trip tracker bar
│   ├── lines/            # Line map, lines list, line builder
│   ├── traffic/          # Traffic feed and report modal
│   ├── fares/            # Fare lookup and verification
│   └── commutes/         # My Commutes dashboard
├── components/common/    # Shared UI: Modal, Button, Spinner, LineBadge
└── main.tsx
```

 
## Features
 
- Sign up, log in and log out, with a contributor rank and reputation points on the profile page
- Train-style vertical line maps with colored tracks and station nodes
- Station platform guides: exact boarding spot, mate hand-signal guide and a live queue status (Clear, Moderate, Long)
- Route planner for direct routes and one-transfer routes
- Live traffic feed with crowd reports that expire after 60 minutes unless confirmed
- Active trip tracker: tap "Start Trip" and "Arrived" and slow segments are flagged automatically
- Crowd-verified fares with "Confirm Price" and "Report Price Change"
- My Commutes dashboard with live line status and current fares for saved routes
- Responsive layout for phone, tablet and desktop

## Screenshots
 
_Add a few screenshots of the main pages, on desktop and on a phone._
 
## Deployment


## How we work
 
Your commits are how your contribution is measured.
 
- Commit your own work, from your own GitHub account, often and with clear messages.
- Spread your work over several days.
- Commits that only change this README, merge commits and empty commits are not counted.
- Use branches and pull requests. Don't push straight to `main`.
  1. Create a branch named `feat/<feature>-<your-name>`, e.g. `feat/station-directory-ama`.
  2. Commit your work on it and push.
  3. Open a pull request into `main` that says what you did.
  4. A teammate reviews it and merges it. Don't merge your own pull requests.
- Never commit secrets. `.env` files, API keys and database passwords stay out of the repo.
 