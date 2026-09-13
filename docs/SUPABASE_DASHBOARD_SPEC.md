# Supabase Admin Dashboard — Spec

Status: **planned, not started**. No Supabase project created yet.

## Scope

A single admin dashboard to manage content for 5 sections: Projects, Media & Events,
Research & Publications, Career Vacancies, Programs & Engagement.

Auth model: **single admin role**. Any logged-in admin can edit all 5 sections — no
per-section permission table.

## Auth

- Supabase Auth, email/password.
- `profiles (id uuid pk → auth.users, is_admin boolean default false)`.
- No self-signup/invite flow — `is_admin` is flipped manually in the Supabase table
  editor for the handful of admin accounts.
- `/admin` route group: server-side session + `is_admin` check in `layout.tsx`
  (reads Supabase cookies). No `middleware.ts` — a layout check is enough for one
  protected subtree, and the app has no middleware today.

## Schema

Shared shape on every content table: `id uuid pk`, `slug text unique`,
`published boolean default false`, `created_at`, `updated_at`. Public queries always
filter `published = true`; admin queries don't.

- **projects** — mirrors the existing `Project` type in `lib/projects.ts`:
  `title, client, location, status, summary, description, theme, districts text[]`.
  Child table `project_images(project_id fk, storage_path, alt, sort_order)`.
- **media_events** — `title, kind (press|news|video|report), body, source_url, event_date`.
- **publications** — `title, authors, abstract, category, file_path (storage), published_at`.
- **career_vacancies** — `title, department, location, employment_type, deadline, description, requirements`.
- **career_applications** — `vacancy_id fk, name, email, phone, resume_path, cover_letter, submitted_at`.
  Replaces the current `mailto:` career form.
- **programs_engagement** — `title, category, summary, body, event_date, image_path`.

Indexes: unique `slug` per table, btree on `published`, GIN on `districts` (array
containment for the impact map).

RLS: enabled on every table, two policies each —
- `select where published = true` for `anon`/`authenticated`
- `all` where `auth.uid()` maps to a `profiles` row with `is_admin = true`

Enforced at the DB layer, not just in app code.

Storage buckets: `project-images`, `media-assets`, `publications` (public-read),
`resumes` (private, signed URLs only, admin-read).

## Performance — keeping the public site static

The site is 100% statically generated today (`generateStaticParams` everywhere, no
route handlers). Swapping the `lib/*.ts` static arrays for live Supabase queries must
not turn every page view into a DB round-trip.

1. Public pages read from Supabase only at **build time / revalidation time**, not
   per-request — same `generateStaticParams` pattern, backed by a query instead of a
   literal array.
2. On save in the admin dashboard, a **Supabase Database Webhook → one Next.js route
   handler → `revalidatePath()`** fires for the affected route. That's the only thing
   that triggers a fresh DB read on the public site; visitors always hit the
   static/ISR cache.
3. Queries `select` explicit columns (never `select *`) and filter on `published` so
   the planner uses the index.
4. The admin dashboard's own queries are irrelevant to public site perf — separate,
   low-traffic, authenticated surface.

## Rollout order

1. `supabase` CLI local project + migration files for the schema above.
2. `lib/supabase/{client,server}.ts` (browser + server clients).
3. `/admin` login + layout guard.
4. Per-section CRUD forms (5 sections, one shared pattern).
5. Swap `lib/projects.ts` etc. reads to Supabase queries, keeping the same exported
   TS types so component code doesn't change.
6. Webhook → revalidate route.
7. Career application form → real insert + resume upload, replacing `mailto:`.

## Explicitly out of scope (for now)

- Per-section admin permissions / roles table.
- Self-signup or invite flow for admins.
- Any caching layer beyond Next's built-in ISR.

Add these only if traffic or admin headcount actually demands it.
