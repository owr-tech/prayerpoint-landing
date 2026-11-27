# Waiting-list database decision

Agent brief produced 2026-11-27. Decision only — no code changed.

## Recommendation

SQLite, file-backed: `better-sqlite3` on the current Node 20 runtime, with portable SQL so the same schema also works on `node:sqlite` (Node >= 22.5) or Cloudflare D1 if launch hosting lands on Workers/Pages.

Do not add Postgres/Supabase or a hosted forms/email service yet: no deployment target or DB credentials exist, and this is a launch-announcement-only list.

## Decision matrix

| Option | Cost | Credentials / ops | Duplicate prevention | Migration from JSONL | Fit |
|---|---|---|---|---|---|
| Keep JSONL, harden only | $0 | none | O(n) scan, racy read-then-append | none | Rejected: no atomicity, no indexes, concurrent writes can duplicate |
| **SQLite via better-sqlite3** | $0 | none, one local file | UNIQUE + atomic upsert | one-time idempotent script | **Recommended** |
| SQLite via node:sqlite | $0 | none, built into Node | same | same | Best long-term, but not available on current Node 20.19.2 |
| Postgres (Neon/Supabase) | free tier then $ | DB user, network, TLS, backups | UNIQUE | script, different driver | Overkill: one writer, launch-only, PII with third party |
| Cloudflare D1 | generous free tier | Cloudflare account + binding/deploy | same SQL | script via wrangler | Strong #2; use if hosting is Workers/Pages |
| Cloudflare KV | free tier | account + deploy | no uniqueness, eventual consistency | custom | Rejected: cannot guarantee dedupe |
| Hosted form/ESP | free tier then $ | vendor account | provider-side | manual CSV import | Rejected: WhatsApp numbers don't fit email tools, adds vendor + consent complexity |

## Schema

```sql
-- migrations/001_create_waitlist.sql (SQLite 3.35+; also valid on Cloudflare D1)
PRAGMA journal_mode = WAL;        -- omit on D1 (managed)
PRAGMA busy_timeout = 5000;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS waitlist_entries (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  type            TEXT    NOT NULL CHECK (type IN ('email', 'whatsapp')),
  value           TEXT    NOT NULL CHECK (length(value) BETWEEN 3 AND 320),
  created_at      TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  consent_version TEXT    NOT NULL DEFAULT 'launch-notice-v1',
  consent_at      TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  source          TEXT    NOT NULL DEFAULT 'landing-page',
  deleted_at      TEXT,
  CHECK (deleted_at IS NULL OR deleted_at >= created_at)
);

CREATE UNIQUE INDEX IF NOT EXISTS uq_waitlist_value ON waitlist_entries (value);
CREATE INDEX IF NOT EXISTS idx_waitlist_created_at ON waitlist_entries (created_at);
CREATE INDEX IF NOT EXISTS idx_waitlist_deleted_created ON waitlist_entries (deleted_at, created_at);

INSERT INTO waitlist_entries (type, value, consent_version, source)
VALUES (?, ?, 'launch-notice-v1', 'landing-page')
ON CONFLICT(value) DO NOTHING;   -- changes === 0 => duplicate
```

`value` stores the existing normalized output: lowercase email, or `+digits` WhatsApp. Timestamps are UTC ISO-8601 with milliseconds, matching `new Date().toISOString()` and the current JSONL `createdAt` values. No IP, user-agent, cookie or analytics column — data minimization.

## Migration plan

1. Add `better-sqlite3` + `@types/better-sqlite3`; gitignore `data/*.sqlite*`; add `WAITLIST_DB_FILE` (default `data/waitlist.sqlite`), keep `WAITLIST_FILE` as migration input.
2. Add `src/server/db.ts` with `openDb()/initDb()/closeDb()`, one module-level connection, PRAGMAs and idempotent DDL at startup.
3. Add `scripts/migrate-jsonl.ts`: read existing JSONL, validate each row with `validateWaitlistEntry`, quarantine invalid lines with a count, preserve valid `createdAt`, insert with `INSERT OR IGNORE` inside one transaction, print inserted/duplicate/invalid counts. Re-running is safe.
4. Verify: live row count equals distinct normalized values in JSONL; spot-check `created_at` strings unchanged.
5. Cut over `src/server/waitlist.ts` to prepared statements; optional `WAITLIST_BACKEND=jsonl|sqlite` rollback switch for one release.
6. Keep the original JSONL read-only as a backup until after launch and verification.

## API changes

Client contract unchanged: `{type, value}` POST, 201/200 duplicate/400/404/405/500 responses, `/api/health`. Server-only changes: new `src/server/db.ts`; `src/server/waitlist.ts` swaps file IO for prepared statements and uses `run().changes === 0` for the duplicate 200; add an 8KB request-body cap; `vite.config.ts` and `server/index.ts` only need `initDb()` at startup. No public GET/admin endpoints — export/count/delete stay local CLI commands so PII never goes over HTTP. Production must terminate TLS at a reverse proxy.

## Privacy and security

- Server records `consent_version` and `consent_at` itself; no pre-ticked boxes if explicit opt-in is later required.
- Single purpose: launch announcement. No marketing, enrichment, tracking, IP/UA logging, or request-body logging.
- Explicit retention window (proposed 12 months after announcement) enforced by a documented CLI command; `deleted_at` supports soft delete, hard DELETE supports erasure; hash-only tombstone if re-submission after erasure must be blocked.
- DB file chmod 0600 under `data/`, outside `dist/`; encrypted backups; CLI access only for named operators.
- DSAR runbook: `export <value>` and `delete <value>`; confirm in writing.
- Parameterized statements only, CHECK on `type`, 8KB body cap, reverse-proxy rate limiting. Duplicate responses stay indistinguishable from success.
- Gitignore `data/*.sqlite`, `*.sqlite-wal`, `*.sqlite-shm`; never commit a DB or real-number fixtures. Treat +228 numbers as personal data.

## Tests

Keep existing pure/client tests unchanged. Keep the four HTTP tests in `src/server/waitlist.test.ts` byte-for-byte; only swap the fixture from temp JSONL to temp SQLite via `WAITLIST_DB_FILE`, with `initDb()/closeDb()` in hooks. New RED→GREEN cases: case-insensitive email duplicate, two concurrent POSTs yielding one row (atomic upsert), DB CHECK rejecting `type='sms'`, migration idempotency with invalid-line quarantine, ISO-millisecond `created_at`, oversized body 400/413, soft-deleted value cannot be re-inserted. Gate: `npm test` and `npm run build`.

## Open questions

1. Hosting at launch? If Workers/Pages, use Cloudflare D1 instead of a local file (schema compatible) — decide before writing the driver.
2. Stay on Node 20 (`better-sqlite3`, native build) or upgrade to Node >= 22.5 and use zero-dependency `node:sqlite`?
3. Is the launch-only notice sufficient consent, or is an explicit opt-in checkbox plus a privacy-policy link required? Which jurisdictions apply (Togo, France/EU, both), and who is the data controller?
4. Retention period after announcement (proposed 12 months) and who is authorized to export/delete rows or hold backups?
5. Will the launch message be sent from this system (needing an email/WhatsApp provider) or from an exported list in an existing tool?
6. Expected signup volume and launch-day spike — is one SQLite file enough, or is multi-instance serving anticipated?
7. Should one person be allowed to join once by email and once by WhatsApp? Current value-based dedupe allows both.
8. Keep the JSONL as encrypted archive, delete after verified migration, or keep read-only indefinitely?
