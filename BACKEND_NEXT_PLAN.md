# Backend Build Plan (Next Phase)

## 1) Current Config Review

The portfolio is currently a frontend-only Next.js application with static section data embedded directly inside React components.

- **Framework/runtime:** `next@16.2.0`, React 19, TypeScript.  
- **Styling/UX:** Tailwind CSS, custom global styles, Framer Motion animations.  
- **State/data model:** no backend API integration yet; section content is hardcoded in files under `components/sections/*`.  
- **Infra/config files already present:** `next.config.mjs`, `postcss.config.mjs`, `components.json`, `tsconfig.json`, and package scripts in `package.json`.

## 2) Backend Goals

1. Move portfolio content (projects, capabilities, education, experience, contact metadata) from hardcoded arrays to a managed data source.
2. Enable admin-style content updates without code edits.
3. Keep deployment simple and low-cost while retaining future extensibility.

## 3) Recommended Initial Architecture

- **API layer:** Next.js Route Handlers (`app/api/*`) for first iteration.
- **Database:** PostgreSQL (via Supabase/Neon) with Prisma ORM.
- **Validation:** Zod schemas for payload validation and shared typing.
- **Auth (phase 2):** NextAuth/Clerk for protected content-management actions.
- **Hosting:** Vercel app + managed Postgres provider.

## 4) Data Model (MVP)

- `projects`
- `experiences`
- `education`
- `capabilities`
- `contact_links`
- `site_settings` (hero text, CTA copy, social URLs)

Each table should include:
- `id`
- `created_at`
- `updated_at`
- `sort_order`
- `is_published`

## 5) Implementation Sequence

### Phase 1: Foundation
1. Add Prisma + database connection.
2. Create initial schema and migrations.
3. Seed database with current portfolio content.

### Phase 2: Read APIs
1. Build public GET endpoints for each section.
2. Add response caching strategy (`revalidate` / ISR).
3. Refactor frontend sections to fetch server data.

### Phase 3: Admin Content Management
1. Add authenticated CRUD endpoints.
2. Build a minimal admin UI for editing sections.
3. Add optimistic updates + audit-friendly timestamps.

### Phase 4: Production Hardening
1. Add request rate-limiting and input sanitization.
2. Add monitoring/logging (Sentry + platform logs).
3. Add backup/recovery and migration rollback checklist.

## 6) Immediate Next Tasks

1. Decide database provider (Supabase vs Neon).
2. Scaffold Prisma schema for `education`, `experience`, and `projects` first.
3. Create `/api/education` endpoint and switch the new Education section to dynamic data as a pilot.
