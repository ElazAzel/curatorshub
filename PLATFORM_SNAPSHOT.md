# CuratorsHub Platform Snapshot

CuratorsHub is a Russian-first, light-theme curator operations workspace for an online machine learning program with 4 cohorts and about 4,000 participants. It is intentionally not an LMS and not a heavy CRM.

## Current Implementation Stage

- Greenfield Next.js App Router scaffold.
- Typed mock data is the operational source for the first milestone.
- Repository interfaces isolate UI and services from the future Google Sheets adapter.
- Supabase is reserved for authentication, profiles, realtime chat, and notifications.
- Google Sheets is reserved for MVP operational data through server-only repositories.

## Architectural Boundaries

- `src/domain` contains models, validation schemas, permissions, and metric formulas.
- `src/server/repositories` contains storage contracts and mock/sheets implementations.
- `src/server/services` contains application use cases and dashboard aggregation.
- `src/app` loads data through services and composes route screens.
- `src/components` contains reusable UI and screen components; it must not call Sheets or Supabase operational APIs directly.

## UX Principles

- Russian-first product copy.
- Mobile-first layouts.
- Calm, light, spacious operations UI.
- One screen equals one operational decision center.
- Supervisor visibility without analytics overload.
- Curator speed: common daily work should be reachable in one or two clicks.
