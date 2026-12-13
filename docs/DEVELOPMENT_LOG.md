# PABI® Cinematic Portfolio — Development Log

## Phase 0 — Reconnaissance & Planning

**Date:** 2026-12-12  
**Workspace:** `/home/sbtpab001/development/personal/web/pabi-portfolio` (Ubuntu WSL2)

### 1. Environment Report

| Component | Observed Value / Status |
| --- | --- |
| OS / Shell | Ubuntu on WSL2 (`bash`) |
| Project Directory | `/home/sbtpab001/development/personal/web/pabi-portfolio` (initialized clean; Git `main` branch created) |
| Node.js (nvm active) | `v26.13.1` (`/home/sbtpab001/.nvm/versions/node/v26.13.1/bin/node`) |
| System Node.js | `v22.22.1` (`/usr/bin/node` — ensure `nvm` / Node 26 PATH is active in scripts/shells) |
| npm | `11.20.0` |
| Git | `2.53.0` (`user.name=Droneslicer`, `user.email=sebetlep@gmail.com`) |
| GitHub SSH | Authenticated as `Droneslicer` (`ssh -T git@github.com` succeeded) |
| Package Compatibility | `next@16.5.1`, `react@19.3.1`, `gsap@3.15.1`, `@supabase/supabase-js@2.120.0`, `@supabase/ssr@0.12.7`, `cloudinary@2.11.0`, `next-cloudinary@7.1.1` (supports Next 16 & React 19), `zod@4.6.7` |
| Global CLI Tools | `python3`, `curl`, `jq`, `rg` available; `vercel` / `supabase` / `gh` not globally installed (use `npx` or project-local scripts as needed) |

### 2. Project Conventions

- **Runtime:** Node.js `v26.13.1`, TypeScript strict mode, Next.js App Router (`src/` directory).
- **Architecture:** Strict separation between presentation (`src/app`, `src/components`), domain/validation (`src/lib/validation`, `src/lib/domain`), data access (`src/lib/data`, `src/lib/supabase`), and media infrastructure (`src/lib/cloudinary`).
- **Rendering:** Server Components by default; Client Components (`"use client"`) strictly scoped to interactive islands (GSAP motion, custom cursor, filtering transitions, video player controls, admin drag-and-drop/uploaders).
- **Content & Fallbacks:** No hardcoded production data in presentation components; centralized seed/fallback manifest used cleanly when Supabase/Cloudinary credentials are not yet configured in local dev, with explicit boundary checks so admin write operations require real backend configuration or clearly surface configuration requirements.
- **Security:** Never expose `SUPABASE_SERVICE_ROLE_KEY` or `CLOUDINARY_API_SECRET` in client code. Enforce server-side auth + Supabase RLS on all admin routes and API endpoints.

### 3. Planned Initial Project Structure

```text
pabi-portfolio/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── DEPLOYMENT.md
│   └── DEVELOPMENT_LOG.md
├── supabase/
│   ├── migrations/
│   └── seed.sql
├── src/
│   ├── app/
│   │   ├── (public)/            # Public exhibition routes (/, /work, /work/[slug], /films, /archive, /about, /contact)
│   │   ├── admin/               # Protected administration routes (/admin/login, /admin, /admin/projects, /admin/media, /admin/settings)
│   │   ├── api/                 # Route handlers (contact, admin signed upload, media, projects, settings, health)
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/              # Navigation, Footer, CustomCursor, PageTransition, GrainOverlay
│   │   ├── motion/              # GSAP ScrollTrigger & entrance primitives (prefers-reduced-motion aware)
│   │   ├── media/               # Responsive Cloudinary/fallback image & cinematic video players
│   │   ├── public/              # Public route sections & interactive galleries
│   │   └── admin/               # Admin shell, project editor, drag-and-drop media uploader & library
│   ├── lib/
│   │   ├── auth/                # Server-side admin session & authorization guards
│   │   ├── cloudinary/          # Server signing, URL transformations, upload helpers
│   │   ├── data/                # Repositories & public/admin data queries (with clean fallback boundary)
│   │   ├── seed/                # Centralized development exhibition manifest (images/videos/copy)
│   │   ├── security/            # Rate limiting, input sanitization, file validation
│   │   ├── supabase/            # SSR browser/server/admin Supabase clients
│   │   └── validation/          # Zod schemas for projects, media, settings, contact
│   └── types/                   # Shared TypeScript domain types
├── tests/                       # Unit, integration, and Playwright E2E/visual verification tests
├── .env.example
├── next.config.ts
├── tsconfig.json
└── README.md
```

### 4. Implementation Checklist

- [x] **Phase 0 — Reconnaissance:** Environment verified, Git initialized, docs & implementation checklist created.
- [ ] **Phase 1 — Application Foundation:** Next.js 16 + TypeScript + Tailwind + ESLint/Prettier + typography + design tokens + shared layout (Nav, Footer, Cursor, Grain) + build verification.
- [ ] **Phase 2 — Cinematic Frontend:** All 7 public routes (`/`, `/work`, `/work/[slug]`, `/films`, `/archive`, `/about`, `/contact`), GSAP choreography, `prefers-reduced-motion`, centralized seed manifest.
- [ ] **Phase 3 — Backend:** Version-controlled SQL migrations (`profiles`, `projects`, `media`, `site_settings`, production credits, archive/films support), RLS policies, Supabase Auth, server-side repository layer, seed SQL.
- [ ] **Phase 4 — Media System:** Server-signed Cloudinary uploads, file type/size validation, chunked/resumable support for large video, orphan-asset failure recovery, responsive image & video delivery transformations.
- [ ] **Phase 5 — Admin Dashboard:** `/admin/login`, `/admin`, `/admin/projects`, `/admin/projects/new`, `/admin/projects/[id]`, `/admin/media`, `/admin/settings` with full CRUD, drag-and-drop upload, ordering, publishing, credits, and site settings.
- [ ] **Phase 6 — Integration:** Wire public routes & contact endpoint to Supabase + Cloudinary data layer with clean unconfigured-env fallback handling.
- [ ] **Phase 7 — Quality Assurance:** Automated unit/API tests, Playwright browser & responsive visual inspection (desktop, laptop, tablet, mobile portrait/landscape), keyboard & reduced-motion checks, security audit, fix all defects.
- [ ] **Phase 8 — Deployment:** Vercel configuration, `.env.example`, `docs/DEPLOYMENT.md`, production build & verification checklist.
