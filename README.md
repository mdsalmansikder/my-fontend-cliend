# Kindora — Together We Make a Difference

A modern, community-driven Social Development Events Platform where people can create, discover, join, and manage local volunteering and social impact activities.

- **Live Website URL:** [https://kindora-community.vercel.app](https://kindora-community.vercel.app)

## Project Overview

Kindora connects volunteers, organizers, and neighborhoods to turn small local actions into lasting community change. Whether organizing a lakeside cleanup, a tree plantation drive, a winter clothing distribution, or a neighborhood food drive, Kindora provides a clean, accessible, and responsive experience from discovery to participation.

## Main Features

- **Authentication & Session Persistence:** Email/password and Google OAuth authentication powered by Better Auth with MongoDB persistence, protected private routes, and automatic intended-destination redirects.
- **Upcoming Events Discovery:** Browse upcoming community service events with real-time title search, category filtering (`Cleanup`, `Plantation`, `Donation`, `Education`, `Healthcare`, `Community`, `Food Drive`, `Disaster Relief`), and date sorting.
- **Event Details & One-Click Joining:** View full event banners, organizer details, and volunteer lists, and join upcoming events with duplicate-join prevention and live participant updates.
- **Create & Manage Events:** Protected organizer dashboard to publish new events with future-date validation, edit existing event details in-place, and safely delete events with confirmation dialogs.
- **Joined Events & Profile Management:** Track all registered volunteer activities sorted by event date, update display name and profile photo, and view personal participation statistics.
- **Global Light & Dark Theme:** Persistent theme switching without hydration flash, designed with accessible contrast in deep forest green and emerald accents.

## Technology Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Authentication:** Better Auth + MongoDB Adapter + HMAC-signed JWT backend bridge
- **Forms & Validation:** React Hook Form + Zod
- **HTTP Client:** Axios
- **Animations & Icons:** Framer Motion + Lucide React
- **Notifications & Theming:** Sonner + `next-themes`

## Installation Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd my-fontent-client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Environment Variables

| Variable | Description | Example |
| --- | --- | --- |
| `BETTER_AUTH_URL` | Base URL of the Next.js frontend | `http://localhost:3000` |
| `NEXT_PUBLIC_APP_URL` | Public frontend URL for auth client | `http://localhost:3000` |
| `NEXT_PUBLIC_API_URL` | Backend REST API base URL | `https://my-backend-server-lilac.vercel.app` |
| `BETTER_AUTH_SECRET` | Shared secret for Better Auth & backend HMAC token exchange | `32+ char secret` |
| `MONGODB_URI` | MongoDB connection string for Better Auth | `mongodb+srv://...` |
| `DB_NAME` | MongoDB database name | `kindora_db` |
| `GOOGLE_CLIENT_ID` | Google OAuth Client ID (optional) | `...apps.googleusercontent.com` |
| `GOOGLE_CLIENT_SECRET` | Google OAuth Client Secret (optional) | `...` |

For local development, the frontend defaults to the backend at
`http://localhost:5000` when `NEXT_PUBLIC_API_URL` (or the server-only
`API_URL` for the token bridge) is not set. Set `NEXT_PUBLIC_API_URL` to the
deployed backend origin for production; configure `API_URL` to the same origin
if the server-side token bridge should use a different backend URL.

## Screenshots

- **Home Page (Hero, Stats, Recent Events & Community Gallery):** `/images/screenshots/home.png`
- **Upcoming Events & Filters:** `/images/screenshots/events.png`
- **Event Details & Volunteer Roster:** `/images/screenshots/event-details.png`
- **Organizer Manage Events Dashboard:** `/images/screenshots/manage-events.png`
