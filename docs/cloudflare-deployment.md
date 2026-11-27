# Cloudflare deployment (Workers + D1)

Deployed 2026-11-27 with Wrangler 4.164.0 (Node 26.12.1) on account
`5db78876e16f179e2132cef45a513d63` (OAuth login `revivaltent91@gmail.com`).

- **URL:** https://prayerpoint-landing.revivaltent91.workers.dev
- **Worker:** `prayerpoint-landing`, version `cfd99e94-7856-44fe-8b4e-7feca4efc251` (redeployed after the concurrent i18n client edits; earlier version `3eedcb59-b8d7-4085-a99b-0a96f221f2a0`)
- **D1 database:** `prayerpoint-waitlist`, id `260e3143-4d83-4b34-84b2-e7923b698e21`, region WEUR
- **Binding:** `DB` (D1), `ASSETS` (static assets)

## Architecture

One Worker serves the Vite-built `dist/` directory and the waitlist API. There is no
second Worker, no Pages project and no server container.

- `wrangler.jsonc` sets `assets.directory = ./dist`, `assets.binding = ASSETS`,
  `assets.not_found_handling = "single-page-application"` (client-side routes fall back
  to `index.html`) and `assets.run_worker_first = ["/api/*"]` so API requests always
  reach the Worker rather than the asset worker.
- `main = worker/index.ts` routes `/api/*` to `handleApiRequest()` and forwards
  everything else to `env.ASSETS.fetch(request)`.
- `src/server/waitlist-api.ts` is runtime-agnostic: it validates with the existing
  `validateWaitlistEntry()` and uses a thin `WaitlistStore` adapter around D1. The
  local Node/Vite JSONL implementation in `src/server/waitlist.ts` is untouched, so
  `npm run dev` and `npm start` behave exactly as before and keep writing
  `data/waitlist.jsonl`.
- Migration: `worker/migrations/0001_create_waitlist.sql`, wired through the D1
  binding's `migrations_dir` field (verified against the installed Wrangler config
  schema, not guessed).

Schema is portable SQLite/D1: `CHECK (type IN ('email','whatsapp'))`, `UNIQUE (value)`
and an index on `created_at`. Writes use
`INSERT INTO waitlist_entries (type, value, created_at) VALUES (?, ?, ?) ON CONFLICT(value) DO NOTHING`;
`meta.changes === 0` is the duplicate signal. `created_at` is `new Date().toISOString()`
(UTC ISO-8601 with milliseconds). No IP, user-agent, cookie, request-body logging,
GET export or admin endpoint exists. Error responses never include internal details.

Client contract is unchanged: `POST /api/waitlist` with `{type:'email'|'whatsapp', value}`
returns `201 {ok:true}`, `200 {ok:true,duplicate:true}` for an existing normalized
value, `400 {error}` for invalid input or malformed/oversized (>8 KiB) JSON, `405`
for other methods on that path, `404` for unknown `/api/*` paths, and
`200 {ok:true}` at `/api/health`.

## Reproduce

Use the Wrangler version installed in this environment (Node >= 22.12 required):

```sh
export PATH=/home/samowr/.hermes/tools/node-26.12.1-linux-x64/bin:/home/samowr/.local/bin:$PATH
npm test                       # includes src/server/waitlist-api.test.ts
npm run build                  # typechecks root + worker/tsconfig.json, then Vite build
wrangler deploy --dry-run
wrangler d1 migrations apply prayerpoint-waitlist --remote
wrangler deploy
```

To create the database from scratch: `wrangler d1 create prayerpoint-waitlist`, then
copy the returned `database_id` into `wrangler.jsonc` before deploying.
`wrangler types` was not used: the Worker uses minimal structural binding types in
`src/server/waitlist-api.ts`, so no generated root declaration file or new dependency
is needed.

## Verification (real requests against the deployed URL)

```
GET /                                 -> 200, text/html, <title>Prayerpoint — Coming soon</title>
POST /api/waitlist {email, first}     -> 201 {"ok":true}
POST /api/waitlist {same email}       -> 200 {"ok":true,"duplicate":true}
POST /api/waitlist {type:"sms"}       -> 400 {"error":"Choose email or WhatsApp"}
POST /api/waitlist {invalid email}    -> 400 {"error":"Enter a valid email address"}
GET  /api/waitlist                    -> 405 {"error":"Method not allowed"} (no public GET)
GET  /api/health                      -> 200 {"ok":true}
```

`npm test` (new worker API suite + existing suites) and `npm run build` pass;
`wrangler deploy --dry-run` listed the `DB` (D1) and `ASSETS` bindings and exited 0.
A local `npm run dev` smoke test on an explicit port returned 200 for `/` and the
unchanged 201/200 duplicate contract for `/api/waitlist`.

Analytics stays a no-op: no PostHog token exists yet, and no token was invented or
configured in the Worker.

References used for configuration:
<https://developers.cloudflare.com/workers/static-assets/binding/> (`run_worker_first`,
`binding`, `not_found_handling`), <https://developers.cloudflare.com/workers/wrangler/configuration/>,
<https://developers.cloudflare.com/d1/worker-api/>, and the installed
`wrangler --help` / `wrangler d1 migrations apply --help` / config-schema.json.
