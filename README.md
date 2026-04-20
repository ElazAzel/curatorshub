# CuratorsHub

CuratorsHub is a Russian-first, lightweight operations workspace for curators and supervisors managing an online machine learning program.

The MVP is intentionally not an LMS and not a heavy CRM. It focuses on daily curator work, supervisor visibility, participant risk, assignment review, weekly reports, and internal collaboration.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn-style UI primitives
- Zod validation
- Typed mock repositories for the first milestone
- Future-ready server-only adapters for Google Sheets and Supabase

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000/dashboard`.

If port `3000` is busy:

```bash
npm run dev -- --port 3001
```

## Validation

```bash
npm run typecheck
npm run build
```

## Architecture

- `src/domain` contains typed models, labels, permissions, metrics, and validation schemas.
- `src/server/repositories` contains repository contracts and mock implementations.
- `src/server/services` contains application use cases and dashboard aggregation.
- `src/server/actions` contains server-side validated mutations.
- `src/components` contains reusable UI and feature screens.
- `src/app` contains App Router pages and layouts.

See `PLATFORM_SNAPSHOT.md` for the current platform snapshot.
