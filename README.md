# 2Net - Premium Streaming Platform

A production-grade Netflix clone built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion. Features a cinematic UI, smooth animations, and a complete streaming experience.

## Features

- **Landing Page** — Netflix-style hero, feature sections, pricing tiers, and FAQ
- **Authentication** — Login and signup with password strength validation
- **Profile Management** — Multiple user profiles with color/avatar selection
- **Browse** — Hero banner rotation, categorized movie rows, hover previews
- **Movie Details** — Full detail pages with cast, ratings, and related movies
- **Search** — Real-time search with genre filters, voice search, grid/list views
- **My List** — Watchlist management with persistence
- **Admin Dashboard** — Overview, user management, analytics, content management
- **Account Settings** — Profile editing, membership, security, notifications, devices

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion |
| State | Zustand (persisted) |
| Data Fetching | TanStack React Query |
| Auth | Firebase (configurable) |
| Icons | Lucide React |
| API | TMDB |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone https://github.com/your-username/2net.git
cd 2net
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase API key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase app ID |
| `NEXT_PUBLIC_TMDB_API_KEY` | TMDB API key |

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
  app/                # App Router pages and layouts
    account/          # Account settings
    admin/            # Admin dashboard
    browse/           # Browse catalog + movie details
    login/            # Login page
    my-list/          # User watchlist
    profiles/         # Profile selection
    search/           # Search with filters
    signup/           # Registration
  components/
    auth/             # Auth form components
    browse/           # HeroBanner, MovieCard, MovieRow
    landing/          # Hero, FAQ, Pricing (landing page)
    layout/           # Navbar, Footer
    search/           # Search page content
    shared/           # Providers, Skeleton, FormInput
  data/               # Mock data (movies)
  hooks/              # useScrollDirection, useDebounce
  lib/                # utils, constants, firebase, tmdb
  store/              # Zustand stores (auth, movie, UI)
  types/              # TypeScript interfaces
```

## Deployment

### Vercel

```bash
npm install -g vercel
vercel
```

Follow the prompts to deploy. Add your environment variables in the Vercel dashboard.

## License

MIT