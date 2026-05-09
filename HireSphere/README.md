# AceFoundation (HireSphere) — Supabase Setup

This is a **Create React App** project that uses **Supabase** for:

- **Database** tables: `jobs`, `applications`, `users`, `tokens`, `feedback`
- **Storage** bucket: `resumes` (uploads for applicant requirements)
- **Realtime**: live updates for `jobs` and `applications` via `postgres_changes`

## Prerequisites

- Node.js + npm
- A Supabase project ([Supabase Dashboard](https://supabase.com/dashboard))

## Run locally

```bash
npm install
npm start
```

## Supabase configuration

### 1) Create `.env`

This app reads Supabase config from environment variables in:
`src/components/Services/supabaseClient.js`

Create a `.env` file at the project root:

```bash
REACT_APP_SUPABASE_URL=your-supabase-project-url
REACT_APP_SUPABASE_ANON_KEY=your-supabase-anon-key
```

Get these from **Supabase Dashboard → Project Settings → API**:

- **Project URL** → `REACT_APP_SUPABASE_URL`
- **anon public key** → `REACT_APP_SUPABASE_ANON_KEY`

#### Important security note (service role key)

If you see `REACT_APP_SUPABASE_SERVICE_ROLE_KEY` anywhere: **do not use it in the browser**.

- CRA variables starting with `REACT_APP_` are bundled into the frontend.
- Supabase **service_role** keys are secrets and must only be used on a server (API / Edge Function).

If your repo currently has a `.env` committed, rotate the keys in Supabase and remove it from git history.

### 2) Create required tables / columns

This code expects at least these tables and columns to exist.

#### `jobs`

Used by public job listings and the admin interface.

- `id` (int or uuid; must match your inserts/filters)
- `title` (text)
- `company` (text)
- `description` (text)
- `location` (text)
- `salary_range` (text)
- `job_type` (text)
- `posted_date` (date or text date)
- `slots_available` (int)
- `is_active` (boolean)

#### `applications`

- `id`
- `user_id` (nullable)
- `job_id` (nullable)
- `applicant_name` (text/nullable)
- `email` (text, **NOT NULL recommended**)
- `tel` (text/nullable)
- `requirement_file_url` (text/nullable)
- `unique_id` (text/nullable but recommended)
- `decision` (text; e.g. `pending|accepted|rejected`)
- `notes` (text/nullable)
- `created_at` (timestamp; Supabase default is fine)
- `deleted_at` (timestamp/nullable) — used for “Trash Bin” (soft delete)

To add `deleted_at` and feedback table + policy, run:

- `supabase_migration.sql`

#### `users` + `tokens` (custom auth)

This app does **not** use Supabase Auth; it stores user credentials in a `users` table and password reset tokens in `tokens`.
See `src/services/staticDataService.js` for the exact columns it reads/writes.

### 3) Storage bucket: `resumes`

Uploads use:

- bucket name: **`resumes`**
- path: `resumes/<timestamp>_<filename>`

Create it in **Supabase Dashboard → Storage → New bucket**:

- Name: `resumes`
- Public access: depends on your needs  
  - If you want resume links to open directly from the UI, you’ll typically need a **public** bucket or signed URLs logic.

### 4) Enable Realtime (optional but used by UI)

The UI subscribes to changes for:

- `jobs` (public and admin pages)
- `applications` (admin pages)

Run the SQL in `supabase_realtime_setup.sql` inside:
**Supabase Dashboard → SQL Editor**.

## Row Level Security (RLS) guidance

This app calls Supabase directly from the browser with the **anon** key.
That means **your RLS policies are your main security layer**.

- If RLS is disabled (or permissive) on `jobs` / `applications`, any user can potentially write/delete data.
- The current code uses `supabaseAdmin` but it is still created with the **anon key** (not service role).

At minimum, consider:

- **Public**: allow `SELECT` on `jobs` where `is_active = true`
- **Public**: allow `INSERT` on `applications` (submitting applications)
- **Admin** actions (create/update/delete jobs, update decisions, trash actions): should be done via a **server-side API** (recommended), or via strict RLS tied to Supabase Auth roles (requires refactor to use Supabase Auth).

## Repo update notes (recommended)

- Add `.env` to `.gitignore` (already present in this repo) and commit only a `.env.example`.
- Rotate any leaked keys in Supabase if they were ever committed.

## Key files

- `src/components/Services/supabaseClient.js`: Supabase client initialization
- `src/services/staticDataService.js`: all database + storage operations
- `supabase_migration.sql`: adds `deleted_at` + creates `feedback` table and policy
- `supabase_realtime_setup.sql`: enables realtime publication on tables

