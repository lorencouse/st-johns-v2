# AGENTS.md

## What This Is

A Next.js web app that converts YouTube video libraries into blog-ready content for any CMS. Workspace-based multi-tenant architecture with role-based access, review workflows, and versioned content.

## Running the App

```bash
bun install
bun run db:generate   # Generate Drizzle migrations
bun run db:migrate    # Run migrations — against PRODUCTION, see below
bun dev               # Opens the SSH tunnel, then serves localhost:3000
```

Requires: Redis, Google OAuth credentials, OpenAI API key.

**There is one database, and it is production.** `DATABASE_URL` points at the
Coolify Postgres through the SSH tunnel `scripts/tunnel.sh` opens on
`localhost:15432`; `bun dev` opens it first. There is no local copy to fall
back on, so:

- The `db:push` script has been removed from `package.json`, and must not be
  added back: drizzle-kit push diffs the schema against the live database and
  drops columns with no migration file. Use `db:generate` then `db:migrate`.
- `backfill-live-status`, `ingest-missing`, `repair-ingest-status` and
  `prune-empty-transcripts` write live data only with `--apply`; run them
  without it first to see a dry run.
- `ingest-channel.ts`, `generate-drafts.ts` (which also spends OpenAI money)
  and `grant-access.ts` have no dry run and write to production as soon as
  they run. Never run them without the captain's say-so.
  `generate-drafts --redo` keeps posts under review, approved, or edited in
  the studio, and legacy drafts with no `generatedTitle`; `--force` replaces
  those too and needs the captain's say-so.
- Run `./scripts/tunnel.sh` by hand before scripts, when the dev server is not up.

## Architecture

**Tech Stack:** Next.js 16 (App Router) + Tailwind CSS 4 + Drizzle ORM + PostgreSQL + BullMQ + Auth.js v5 + Tiptap + OpenAI

**Key directories:**

- `src/app/` — Next.js App Router pages and API routes
- `src/server/db/` — Drizzle schema and database client
- `src/server/auth/` — Auth.js configuration
- `src/server/jobs/` — BullMQ job queue and workers
- `src/server/youtube/` — YouTube API integration
- `src/server/ai/` — OpenAI prompts and processing
- `src/server/export/` — HTML/Markdown rendering
- `src/components/` — React components organized by domain
- `src/lib/` — Shared utilities
- `drizzle/` — SQL migration files

**Data model:** Workspace -> Channel -> Video -> Transcript Revision -> Content Project -> Draft Version -> Export Artifact

**Processing:** BullMQ workers started via `instrumentation.ts`. Queues: channel-sync, video-ingest, draft-generate, export-render.

**Auth:** Google OAuth with YouTube scopes via Auth.js v5. Workspace membership with roles: owner, admin, editor, reviewer, viewer.

**Routing:** Workspace-scoped: `/w/:workspaceSlug/library|services/:videoId|projects/:projectId|settings`

## UI formatting rules

- Buttons, tabs, chips and pills are one line of text, never wrapped: shorten the label or use an icon, ellipsis only as a last resort. `<button>` gets this from the base layer in `src/app/globals.css`; links and pills styled as buttons need `whitespace-nowrap`.
- No horizontal page scroll at 320-430px widths; long words, URLs and numbers wrap or truncate inside their container, and wide tables scroll inside their own box.
- Tap targets are at least 44x44px on touch layouts.
- Text inputs use at least 16px font on mobile, so iOS does not zoom on focus.
- Headings use `text-wrap: balance`, body copy `text-wrap: pretty`.
- Truncated text shows an ellipsis, never clips or overflows its box; single-line labels inside flex or grid get `min-w-0`.
- Numbers that change or align (prices, counts, stats) use `tabular-nums`.
- Body text line length stays at about 70 characters or less.
- Labels and buttons are in sentence case; no em-dashes in UI copy.
- Use the existing Tailwind spacing, radius and color scales; no one-off magic values.

## Public pages

St John's excerpt only, with a link to the church's page. No social profiles, no credit link (2026-12-25). Use the Impeccable skill for any screen.

## Package Manager

Use `bun`, not npm or pnpm.

Bun runs the app; Node only runs `next build` in the Dockerfile builder stage. Node is pinned to one exact LTS version in the Dockerfile `node:` tag, `.nvmrc` and `package.json` `engines`; change all three together.

## Environment Variables

```
DATABASE_URL=postgresql://...
AUTH_SECRET=...
AUTH_GOOGLE_ID=...
AUTH_GOOGLE_SECRET=...
REDIS_URL=redis://...
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
NEXT_PUBLIC_APP_URL=http://localhost:3000
YOUTUBE_API_KEY=...
R2_ACCOUNT_ID=...
R2_ACCESS_KEY_ID=...
R2_SECRET_ACCESS_KEY=...
R2_BUCKET=...
WHISPER_MODEL_PATH=models/ggml-large-v3-turbo.bin
WHISPER_TMP_DIR=.tmp
```
