# Database Design — PABI® Cinematic Portfolio

Backend: **Supabase PostgreSQL** with **Supabase Auth** and **Row Level Security (RLS)**.

## Tables (Planned Schema)

1. **`profiles`**
   - `id` (`uuid`, PK, references `auth.users.id`)
   - `email` (`text`, unique, not null)
   - `role` (`text`, check `role in ('admin', 'viewer')`, default `'viewer'`)
   - `created_at` (`timestamptz`)

2. **`projects`**
   - `id` (`uuid`, PK, `gen_random_uuid()`)
   - `title` (`text`, not null)
   - `slug` (`text`, unique, not null)
   - `description` (`text`)
   - `category` (`text`, check `category in ('photography', 'cinematography', 'film', 'directing', 'experiments')`)
   - `year` (`integer`)
   - `cover_media_id` (`uuid`, nullable FK to `media.id` `on delete set null`)
   - `credits` (`jsonb`, structured production credits: `director`, `cinematographer`, `editor`, `agency`, `additional[]`)
   - `featured` (`boolean`, default `false`)
   - `published` (`boolean`, default `false`)
   - `sort_order` (`integer`, default `0`)
   - `created_at`, `updated_at` (`timestamptz`)

3. **`media`**
   - `id` (`uuid`, PK, `gen_random_uuid()`)
   - `project_id` (`uuid`, nullable FK to `projects.id` `on delete set null`)
   - `collection` (`text`, default `'project'`, supports `'project' | 'archive' | 'hero' | 'profile'`)
   - `public_id` (`text`, unique, not null)
   - `resource_type` (`text`, check `resource_type in ('image', 'video')`)
   - `format` (`text`)
   - `secure_url` (`text`, not null)
   - `thumbnail_url` (`text`)
   - `width` (`integer`), `height` (`integer`), `duration` (`numeric`)
   - `alt_text` (`text`), `caption` (`text`)
   - `sort_order` (`integer`, default `0`)
   - `created_at` (`timestamptz`)

4. **`site_settings`**
   - `id` (`uuid`, PK, `gen_random_uuid()`)
   - `key` (`text`, unique, not null)
   - `value` (`jsonb`, not null)
   - `updated_at` (`timestamptz`)

5. **`contact_enquiries`** (optional audit persistence for `/contact` submissions)
   - `id` (`uuid`, PK, `gen_random_uuid()`)
   - `name`, `email`, `subject`, `message` (`text`, not null)
   - `created_at` (`timestamptz`)

## Security & RLS Model

- RLS enabled on all tables.
- Public (`anon` / unauthenticated) access:
  - `projects`: `SELECT` only where `published = true`.
  - `media`: `SELECT` only where `project_id` belongs to a published project OR `collection in ('hero', 'profile', 'archive')`.
  - `site_settings`: `SELECT` only on public-safe keys (e.g. `hero`, `about`, `contact`, `seo`).
  - `profiles` and `contact_enquiries`: no public read access.
- Admin access (`is_admin()` helper verifying `profiles.id = auth.uid()` and `profiles.role = 'admin'`):
  - Full read/write access across `projects`, `media`, `site_settings`, and `contact_enquiries`.
- Deleting a project sets `media.project_id = NULL` (`ON DELETE SET NULL`) so shared or unlinked assets are preserved safely.
