# Deployment Guide — PABI® Cinematic Portfolio

## Target Stack

- **Hosting:** Vercel (Next.js App Router)
- **Source Control & CI:** GitHub (`Droneslicer`)
- **Database & Auth:** Supabase
- **Media CDN & Signed Uploads:** Cloudinary

## Environment Variables

All required environment variables will be documented in `.env.example` without secrets:

- `NEXT_PUBLIC_SITE_URL` — Canonical deployment URL (`https://...`)
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase public anonymous key
- `SUPABASE_SERVICE_ROLE_KEY` — Server-only Supabase service role key (never exposed to browser)
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` — Cloudinary cloud name for delivery URLs
- `CLOUDINARY_API_KEY` — Server-side Cloudinary API key
- `CLOUDINARY_API_SECRET` — Server-side Cloudinary API secret (never exposed to browser)
- `CLOUDINARY_UPLOAD_FOLDER` — Base folder in Cloudinary (e.g. `pabi-portfolio`)
- `CONTACT_WEBHOOK_URL` / `RESEND_API_KEY` (optional) — Enquiry forwarding integration

Detailed preview vs production configuration steps, Supabase migration commands, and Vercel deployment checklists will be finalized in Phase 8.
