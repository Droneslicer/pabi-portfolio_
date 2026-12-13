# Architecture — PABI® Cinematic Portfolio

## 1. Architectural Principles

PABI® is built as a modular Next.js App Router application separating:

1. **Presentation Layer (`src/app`, `src/components`)**
   - Server Components render pages, fetch published portfolio content, and pass serialized view models to minimal Client Components.
   - Client Components handle only interactive experiences: GSAP entrance/scroll choreography, custom desktop cursor, category filter transitions, custom video playback controls, contact form submission, and the admin dashboard's interactive editors and uploaders.
2. **Domain & Validation Layer (`src/types`, `src/lib/validation`, `src/lib/security`)**
   - Shared TypeScript interfaces and Zod schemas validate all inputs server-side (project CRUD, media metadata, site settings, contact enquiries, upload signature requests, file type/size bounds).
3. **Data Access Layer (`src/lib/data`, `src/lib/supabase`, `src/lib/auth`)**
   - Encapsulates all Supabase queries and authentication/authorization checks.
   - Enforces single-owner administrator verification (`profiles.role = 'admin'`) server-side before any privileged mutation or admin page render.
   - Provides a clean, explicit read-only fallback boundary using `src/lib/seed` when Supabase environment variables are not configured during local frontend development.
4. **Media Infrastructure Layer (`src/lib/cloudinary`)**
   - Generates server-side HMAC-SHA1/SHA256 Cloudinary upload signatures exclusively for authenticated administrators.
   - Enforces file type/size limits, constructs responsive image (`f_auto,q_auto,w_*`) and video (`f_auto,q_auto`, poster frames, adaptive preview clips) delivery URLs, and handles cleanup/recovery if metadata persistence fails after a Cloudinary upload.

## 2. Routing Architecture

### Public Exhibition Routes (`src/app/(public)`)
- `/` — Full-viewport cinematic hero (configurable video with poster & mobile image fallback), brand treatment, featured projects, creative introduction, contact invitation.
- `/work` — Editorial portfolio gallery filtered by category (`All`, `Photography`, `Cinematography`, `Film`, `Directing`, `Experiments`).
- `/work/[slug]` — Dynamic project showcase with credits (`director`, `cinematographer`, `editor`, custom credits), image & video sequences, captions, and previous/next/related project navigation.
- `/films` — Moving-image archive with cinematic thumbnails, preview playback, dedicated player modal/theater view, and related films.
- `/archive` — Experimental visual archive (contact-sheet / asynchronous editorial rhythm for behind-the-scenes, unreleased frames, visual studies, experimental footage).
- `/about` — Editable profile, biography, creative disciplines, philosophy, equipment/capabilities, collaborators, and portrait photography sourced from `site_settings`.
- `/contact` — Validated enquiry form with rate limiting, honeypot/spam defense, and server-side processing.

### Private Administration Routes (`src/app/admin`)
- `/admin/login` — Administrator sign-in via Supabase Auth.
- `/admin` — Overview metrics (published/draft counts, total media assets, recent projects, quick actions).
- `/admin/projects`, `/admin/projects/new`, `/admin/projects/[id]` — Project lifecycle, slug management, ordering, featuring, publishing, and credits.
- `/admin/media` — Drag-and-drop multi-file uploader (signed direct-to-Cloudinary + chunked large video support), asset library search/filter, project assignment, reordering, caption/alt-text editing, replacement, and deletion.
- `/admin/settings` — Hero media configuration, About page content, and site-wide metadata/contact settings.

## 3. Motion & Performance Strategy

- **GSAP + ScrollTrigger** registered inside a dedicated motion context (`gsap.context()`), automatically cleaned up on unmount.
- Respects `window.matchMedia('(prefers-reduced-motion: reduce)')`: skips parallax/reveal displacements and settles elements cleanly into their visible state.
- Custom cursor runs only on fine-pointer desktop devices (`(hover: hover) and (pointer: fine)`) and never blocks native focus, keyboard navigation, or pointer events (`pointer-events-none`).
- Above-the-fold hero imagery/poster is prioritized; below-the-fold images lazy-load with reserved aspect dimensions; videos load metadata/posters lazily and never autoplay audio.
