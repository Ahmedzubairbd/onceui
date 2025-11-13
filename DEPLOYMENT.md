# Vercel Deployment Guide

This repository hosts five independent Next.js apps that share the same Once UI design system and are wired together through the Admin Dashboard CMS workflow.

| App | Directory | Purpose | Suggested Domain |
| --- | --------- | ------- | ---------------- |
| Admin Dashboard | `admin-dashboard` | Authenticated CMS that edits content for all satellite projects. | `panel.nextlab.info` |
| Magic Portfolio | `magic-portfolio` | Marketing site / main product landing. | `nextlab.info` |
| Magic Docs | `magic-docs` | Public documentation site. | `doc.nextlab.info` |
| Magic Bio | `magic-bio` | Link-in-bio microsite. | `bio.nextlab.info` |
| Once UI Starter | `nextjs-starter` | Playground / additional starter experience. | `app.nextlab.info` (placeholder) |

You can change the domains to match your final DNS plan; the environment contract below lets every deployment inject its own URL without touching source files.

## 1. Create Vercel projects (monorepo)

1. Push this repo to GitHub/GitLab.
2. In Vercel, create **one project per app** and choose the corresponding directory as the **Root Directory**.
3. Vercel auto-detects Next.js and sets `npm install` + `npm run build`. Leave those defaults (each app has `prebuild` scripts that run `npm run cms:pull` before the build).
4. After the first build succeeds, assign the custom domain/subdomain listed above to the project.
5. Repeat for the remaining apps.

## 2. Environment variables

Set the following variables in the **Production** and **Preview** environments of each Vercel project. Run `vercel env pull .env.local` locally if you want to sync the same values for development.

### Admin Dashboard (`admin-dashboard`)

- `ADMIN_EMAIL`, `ADMIN_PASSWORD`: operator credentials for `/login`.
- `ADMIN_SESSION_TOKEN`: randomly generated string used for the session cookie _and_ for API auth from the satellite apps. Rotate periodically.
- `SITE_URL`, `NEXT_PUBLIC_SITE_URL`: full URL of the dashboard, e.g., `https://panel.nextlab.info`. Both should match so metadata renders correctly on the client and server.
- `DATABASE_URL`: connection string for Vercel Postgres (see §4). Add this now so the value is ready once persistence is wired up.

### Shared CMS contract (`magic-portfolio`, `magic-docs`, `magic-bio`, `nextjs-starter`)

Each satellite app now relies on the same three variables:

- `NEXT_PUBLIC_SITE_URL`: the public domain for that project (examples above). This feeds SEO metadata, sitemap generation and OG images through the updated `once-ui.config` files.
- `ONCE_ADMIN_API_URL`: the Admin API location, e.g., `https://panel.nextlab.info/api`.
- `ONCE_ADMIN_TOKEN`: must match the dashboard’s `ADMIN_SESSION_TOKEN`.

Populate these variables per project in Vercel as well as in your local `.env` files for `dev` workflows. The repo `.env.example` files document the expected values.

## 3. Magic Docs CMS file path

The CMS now points to `magic-docs/src/content/meta.json` (the location used by the app itself). If you previously synced `src/resources/meta.json`, remove it to avoid confusion. Both the dashboard metadata (`admin-dashboard/data/projects.json`) and `magic-docs/cms.config.json` were updated accordingly.

## 4. Postgres & Vercel limitations

The Admin Dashboard originally wrote changes straight to the monorepo via the local filesystem. That works on your laptop but **will not work on Vercel** because serverless runtimes are read-only. Since you plan to use Vercel’s free Postgres tier, the next step is to move content storage there so the dashboard can run inside Vercel.

Recommended migration plan:

1. Create a database: `vercel postgres create nextlab-admin`.
2. Add `DATABASE_URL`, `DIRECT_URL` (if needed) and `POSTGRES_PRISMA_URL` secrets to the dashboard project.
3. Introduce a persistence layer in `admin-dashboard` (e.g., with `@vercel/postgres` or `drizzle-orm`). Suggested schema:
   - `project_files` table with columns `project_slug`, `file_id`, `path`, `language`, `content`, `updated_at`.
4. Update `src/lib/projects.ts` so that `readProjectFile`/`writeProjectFile` read & write from Postgres instead of the workspace filesystem (keep `data/projects.json` as static metadata only).
5. Expose the stored `content` through the existing API routes (`/api/projects/:slug/files/:fileId`). The satellite `cms:pull` scripts continue to fetch from the API, so no changes are required in those repos.
6. Provide a one-off bootstrap script to seed Postgres with the current file contents (run locally before deploying the new dashboard build).

Until that migration is finished, keep running the Admin Dashboard locally when you need to edit content, then commit the generated changes to Git. The other apps are ready to deploy to Vercel today because their content is fetched at build time via `cms:pull`.

## 5. Verification checklist

- [ ] Each project builds locally with `npm run build`.
- [ ] `NEXT_PUBLIC_SITE_URL` matches the assigned domain/subdomain in Vercel.
- [ ] `ONCE_ADMIN_TOKEN` equals `ADMIN_SESSION_TOKEN`.
- [ ] `vercel env` contains the same values for Preview & Production.
- [ ] (After Postgres migration) Database tables exist and contain the latest file versions.

Following this checklist keeps the multi-app setup consistent across environments while paving the way for a Postgres-backed dashboard that can live entirely on Vercel.
