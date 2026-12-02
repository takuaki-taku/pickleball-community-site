# Pickleball Community Site

A full-stack website for a regional pickleball community, bringing club information, event schedules, and announcements together in one place. The demo is themed around the fictional **Sakura City Pickleball Association** (桜市ピックルボール協会).

> **Note:** This is a portfolio project. I originally built it with a regional pickleball association in Japan in mind, but it was not adopted. The organization shown in the demo is fictional, and the project is not affiliated with or endorsed by any real organization.

**Live demo:** [pickleball-community-site.vercel.app](https://pickleball-community-site.vercel.app) (the user interface is in Japanese)

The live demo is **read-only**: you can explore the admin panel, but the server rejects any changes to data and image uploads.

## Features

- **Club directory:** browse local clubs, with details and photo galleries
- **Schedules:** list view and monthly calendar with filtering by club
- **Announcements:** publish and read community news
- **Admin panel:** create, edit, and delete clubs, schedules, and announcements
- **Image uploads:** stored in Vercel Blob
- **Responsive layout:** designed for desktop and mobile

## Tech Stack

| Area | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript |
| Styling / UI | Tailwind CSS, shadcn/ui (Radix UI) |
| API | Next.js Route Handlers |
| Database | PostgreSQL with Prisma ORM |
| File storage | Vercel Blob |
| Hosting | Vercel |

## Data Model

- **Club:** profile, activity details, contact information, and images
- **Schedule:** date, time, and location, linked to a club
- **Announcement:** title, summary, content, and publication status

## Getting Started

### Prerequisites

- Node.js 24.x
- A PostgreSQL database
- A Vercel Blob store (required for image uploads)

### Installation

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/takuaki-taku/pickleball-community-site.git
   cd pickleball-community-site
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE"
   BLOB_READ_WRITE_TOKEN="your-vercel-blob-token"
   # Local development only: enables create, edit, delete, upload, and seeding
   ALLOW_WRITES="true"
   ```

3. Apply the database migrations:

   ```bash
   npx prisma migrate dev
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
├── prisma/             # Schema and migrations
├── public/             # Static assets
└── src/
    ├── app/            # Pages and API routes (App Router)
    │   ├── admin/      # Admin panel
    │   └── api/        # Route Handlers
    ├── components/     # React components
    ├── hooks/          # Custom hooks
    └── lib/            # Database access and utilities
```

## Planned Improvements

- Add production-grade authentication and authorization before enabling writes on a public deployment

## License

MIT License
