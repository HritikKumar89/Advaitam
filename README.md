# Advaitam — Luxury Real Estate Landing Page

A full-stack recreation of a luxury real estate brand site: Next.js + Tailwind CSS frontend, Node.js + Express + MongoDB backend powering projects, destinations, and lead capture (site visit / brochure requests).

## Features

- **Pixel-matched design**: dark hero with nature/luxury photography, serif+gold accent typography, cream/charcoal alternating sections, project carousel, lifestyle gallery, destination video section
- **Dynamic content** — Projects and Destinations are stored in MongoDB and fetched server-side (Next.js Server Components), not hardcoded
- **Lead capture** — "Book a Site Visit" and "Download Brochure" both open a modal that posts to a real backend API and stores leads in MongoDB
- **Fully responsive** — mobile menu, responsive grids, works down to small screens
- **Shared modal state** via React Context — Navbar and the bottom CTA bar both trigger the same site-visit modal

## Tech Stack

| Layer      | Technology                              |
|------------|-------------------------------------------|
| Frontend   | Next.js 14 (App Router), Tailwind CSS, React Context |
| Backend    | Node.js, Express.js                       |
| Database   | MongoDB (Mongoose)                        |
| Fonts      | Playfair Display (display) + Inter (body), via next/font |

## Project Structure

```
advaitam/
├── backend/
│   ├── config/db.js
│   ├── models/          # Project, Destination, Lead
│   ├── controllers/
│   ├── routes/          # /api/projects, /api/destinations, /api/leads
│   ├── seed.js          # loads sample projects + Jim Corbett destination
│   └── server.js
└── frontend/
    ├── app/
    │   ├── layout.js     # fonts + metadata
    │   ├── page.js        # composes all sections, fetches data server-side
    │   └── globals.css
    ├── components/        # Navbar, Hero, Philosophy, ProjectsCarousel,
    │                       # Lifestyle, DestinationSection, CTABar, Footer, SiteVisitModal
    ├── context/            # SiteVisitContext — shared modal state
    └── lib/api.js          # fetch helpers
```

## Local Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env    # fill in your MongoDB URI
npm run dev              # http://localhost:5000
node seed.js              # loads the 3 sample projects + Jim Corbett destination
```

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev               # http://localhost:3000
```

Open `http://localhost:3000` — projects and the destination section will load live from your MongoDB via the backend API. If the backend isn't running, the page still renders using built-in fallback content, so it never breaks.

## Environment Variables

**backend/.env**
```
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:3000
```

**frontend/.env**
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## API Endpoints

| Method | Route              | Description                          |
|--------|---------------------|----------------------------------------|
| GET    | /api/projects          | List all projects                     |
| GET    | /api/projects/:slug      | Get single project                    |
| GET    | /api/destinations          | List all destinations                 |
| POST   | /api/leads                    | Submit a site-visit or brochure lead  |

## Customizing Content

All project and destination content lives in MongoDB. Edit `backend/seed.js` and re-run `node seed.js` to change copy, images, or add new projects — no frontend code changes needed.

## Deployment

1. **MongoDB Atlas** — free cluster, whitelist all IPs, put connection string in `MONGO_URI`
2. **Backend on Render** — root `backend`, build `npm install`, start `npm start`
3. **Frontend on Vercel** — root `frontend`, framework Next.js, set `NEXT_PUBLIC_API_URL` to your Render URL
