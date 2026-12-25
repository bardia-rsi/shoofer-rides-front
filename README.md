# Shoofer Rides — Frontend

Mobile-first (max-width `640px`, RTL Persian) frontend for the Shoofer ride request assessment, built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **pnpm**.

## Prerequisites

- **Node.js** >= 20
- **pnpm** >= 10
- Running **Shoofer Rides Backend** (default OpenAPI docs at `http://localhost:8000/docs`)

## Installation

```bash
pnpm install
```

## Environment Variables

Copy `.env.example` to `.env.local` and set your backend URL:

```bash
cp .env.example .env.local
```

| Variable | Description | Example |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | Base URL of the Shoofer Rides API (required — no hardcoded default) | `http://localhost:8000` |

## Running the App

```bash
# Development server
pnpm dev

# Type-check
pnpm tsc --noEmit

# Production build & start
pnpm build
pnpm start

# Lint
pnpm lint
```

By default, Next.js runs on `http://localhost:3000`.

## Pages & Features

- **`/` (Home & Create Ride):** Mobile-only `100dvh` screen with Shoofer branding, a link to `/rides`, and a bottom-pinned **"درخواست سفر"** button that opens a draggable `BottomSheet` form (`مبدأ`, `مقصد`, `نوع سرویس`, `روش پرداخت`) with Zod validation, Uber-style 3D WebP illustrations, and full `Idempotency-Key` lifecycle.
- **`/rides` (Rides List):** Combined `status` and `serviceType` filter chips, `Pagination`, Jalali/Persian dates (`YYYY/MM/DD - HH:mm`), distinct loading (`Skeleton`), error + retry, and empty (`EmptyState`) states.
- **`/rides/[id]` (Ride Details):** Full ride summary with vehicle & payment illustrations, origin → destination route card, status badge, UUID, and timestamps. Handles loading, `404 Not Found`, and network error + retry states.

## Known Limitations

- Idempotency keys are stored in memory per bottom-sheet session; a full browser reload clears the in-flight key.
- Designed strictly as a mobile-only shell (`max-w-[640px]`).
