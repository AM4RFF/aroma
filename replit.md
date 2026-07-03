# Aroma School Website

A full redesign of the Aroma English Secondary School website (aromaschool.edu.np) with a modern look and a full admin panel.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/aroma-school run dev` — run the frontend (port 18966)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string, `SESSION_SECRET` — session signing secret

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + TailwindCSS + shadcn/ui + framer-motion
- API: Express 5 + express-session + bcryptjs
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Admin Panel

Access at `/admin` (no link on the public site — manual URL entry only).

**Head admin credentials:**
- Username: `admin`
- Password: `admin@aroma2024`

**Teacher credentials (default):**
- Password: `teacher@aroma`
- Usernames: `rpassal`, `sshrestha`, `bthapa`

**Admin roles:**
- `head` — can create/delete/edit teacher accounts, manage everything
- `teacher` — can view admissions, contacts, gallery, programs (read + status updates)

## Where things live

- `lib/api-spec/openapi.yaml` — OpenAPI source of truth
- `lib/db/src/schema/` — Drizzle table schemas (teachers, admissions, contacts, gallery, programs)
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/aroma-school/src/` — React frontend (pages/, components/)
- `artifacts/aroma-school/src/pages/admin/` — Admin panel pages
- `attached_assets/images_1783081562551.jpg` — Aroma School logo

## Architecture decisions

- Session-based auth (express-session) — simpler than JWT for a school admin panel
- CORS restricted to Replit domains + localhost — prevents credential theft
- `/gallery` and `/programs` are public (no auth required for GET)
- `/admissions` and `/contacts` POST are public (allow public form submission)
- All admin routes require auth; head-only actions (teacher CRUD) check role === "head"

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
