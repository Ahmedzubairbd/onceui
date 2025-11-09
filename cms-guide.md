# Once UI Admin CMS Guide

This guide explains how to configure the Once UI admin dashboard and sync content across the Magic projects (Portfolio, Bio, Docs, and the Next.js starter).

## 1. Admin Dashboard

**Directory**: `admin-dashboard`

1. Copy `.env.example` to `.env.local` and replace the placeholders:
   - `ADMIN_EMAIL`: operator email address for logging in.
   - `ADMIN_PASSWORD`: strong password stored outside the repo (1Password or Doppler).
   - `ADMIN_SESSION_TOKEN`: random string used for cookie + API auth. Share this with the satellites via `ONCE_ADMIN_TOKEN`.
   - `SITE_URL`: deployed URL, e.g., `https://admin.once-ui.com`. For local dev the dashboard listens on `http://localhost:3333`.
2. Install deps and start the app:
   ```bash
   cd admin-dashboard
   npm install
   npm run dev
   ```
3. Sign in at `/login`. The dashboard lists all projects, environment contracts, and editable files. Use the built-in editor to update the files; changes are written directly to each project’s repo.

## 2. Satellite Projects

Every Once UI project now shares the same workflow:

| Project           | Directory         | CMS Files                                                                 | Commands                                      |
|-------------------|-------------------|---------------------------------------------------------------------------|-----------------------------------------------|
| Magic Portfolio    | `magic-portfolio` | `src/resources/content.tsx`, `src/resources/once-ui.config.ts`           | `npm run cms:pull`, `npm run dev`             |
| Magic Bio          | `magic-bio`       | `src/resources/content.js`                                                | `npm run cms:pull`, `npm run dev`             |
| Magic Docs         | `magic-docs`      | `src/resources/once-ui.config.js`, `src/resources/meta.json`              | `npm run cms:pull`, `npm run dev`             |
| Once UI Starter    | `nextjs-starter`  | `src/resources/once-ui.config.js`, `src/resources/custom.css`             | `npm run cms:pull`, `npm run dev`             |

Each project includes:

- `.env.example` – add `ONCE_ADMIN_API_URL` (e.g., `https://admin.once-ui.com/api`) + `ONCE_ADMIN_TOKEN` (matches the Admin session token).
- `cms.config.json` – declares the project slug and the files managed via CMS.
- `scripts/pull-cms.mjs` – fetches the latest file contents from the dashboard.
- `package.json` scripts – `cms:pull` plus `predev` / `prebuild` hooks to sync automatically before local dev or builds.

### Setup per project

1. `cp .env.example .env.local` and fill the two variables mentioned above (default local setup points to `http://localhost:3333/api`).
2. Run `npm install` if not already done.
3. Fetch the latest content:
   ```bash
   npm run cms:pull
   ```
4. Start the dev server as usual (`npm run dev`). The pre-script keeps files aligned with the admin edits.

## 3. API Contract

- `GET /api/projects` – list of projects and metadata.
- `GET /api/projects/:slug/files/:fileId` – returns `{ file, content }` for the given target. Requires `x-once-admin-token` header.
- `PUT /api/projects/:slug` – write file content (used internally by the dashboard editor).

If you want to sync other repos, copy any `cms.config.json` + `scripts/pull-cms.mjs` pair and update the slug + file list.

## 4. Tips

- Keep the admin token secret. Rotate both the token and password periodically.
- `npm run cms:pull` can run in CI before builds. Example Vercel/Netlify hook: `ONCE_ADMIN_API_URL=https://admin.once-ui.com/api ONCE_ADMIN_TOKEN=**** npm run cms:pull`.
- Add tests/linters as needed; the admin and satellites already run `next lint`.

With this flow, the admin dashboard is the single source of truth for content/config files across the Once UI ecosystem while the projects continue to deploy as static Next.js apps.
