-- Portable SQLite / Cloudflare D1 schema.
-- Timestamps are UTC ISO-8601 strings produced by new Date().toISOString().
CREATE TABLE IF NOT EXISTS waitlist_entries (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  type       TEXT    NOT NULL CHECK (type IN ('email', 'whatsapp')),
  value      TEXT    NOT NULL,
  created_at TEXT    NOT NULL,
  UNIQUE (value)
);

CREATE INDEX IF NOT EXISTS idx_waitlist_created_at ON waitlist_entries (created_at);
