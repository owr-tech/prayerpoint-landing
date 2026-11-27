import { describe, expect, it, vi } from 'vitest';
import {
  createD1WaitlistStore,
  handleApiRequest,
  type D1DatabaseLike,
  type D1StatementLike,
  type WaitlistStore,
} from './waitlist-api';

function fakeStatement(changes: number) {
  const statement: D1StatementLike & { bound: unknown[] } = {
    bound: [],
    bind(...values: unknown[]) {
      statement.bound = values;
      return statement;
    },
    async run() {
      return { success: true, meta: { changes } };
    },
  };
  return statement;
}

function fakeDb(changes: number): { db: D1DatabaseLike; last: () => { sql: string; values: unknown[] } } {
  const state = { sql: '', values: [] as unknown[] };
  const db: D1DatabaseLike = {
    prepare(sql: string) {
      state.sql = sql;
      const statement = fakeStatement(changes);
      return {
        bind(...values: unknown[]) {
          state.values = values;
          return statement;
        },
        run: () => statement.run(),
      };
    },
  };
  return { db, last: () => state };
}

function fakeStore(inserted: boolean): WaitlistStore & { calls: Array<[string, string, string]> } {
  const calls: Array<[string, string, string]> = [];
  return {
    calls,
    async insert(type, value, createdAt) {
      calls.push([type, value, createdAt]);
      return inserted;
    },
  };
}

const FIXED_NOW = new Date('2026-11-27T12:34:56.789Z');

function post(body: unknown, store: WaitlistStore = fakeStore(true), path = '/api/waitlist') {
  return handleApiRequest(
    new Request(`https://example.workers.dev${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
    store,
    () => FIXED_NOW,
  );
}

describe('worker waitlist API (D1-backed)', () => {
  it('stores a normalized email with a UTC ISO timestamp and returns 201', async () => {
    const { db, last } = fakeDb(1);
    const response = await post(
      { type: 'email', value: '  User@Example.COM ' },
      createD1WaitlistStore(db),
    );
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ ok: true });
    expect(last().sql).toMatch(/INSERT INTO waitlist_entries/);
    expect(last().sql).toMatch(/ON CONFLICT\(value\) DO NOTHING/);
    expect(last().values).toEqual(['email', 'user@example.com', '2026-11-27T12:34:56.789Z']);
  });

  it('returns the duplicate contract when the unique insert affects no row', async () => {
    const response = await post(
      { type: 'whatsapp', value: '+237 612 345 678' },
      fakeStore(false),
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true, duplicate: true });
  });

  it('keeps the D1 store duplicate signal based on meta.changes', async () => {
    const store = createD1WaitlistStore(fakeDb(0).db);
    expect(await store.insert('email', 'user@example.com', FIXED_NOW.toISOString())).toBe(false);
    expect(await createD1WaitlistStore(fakeDb(1).db).insert('email', 'a@b.co', FIXED_NOW.toISOString())).toBe(true);
  });

  it('returns 400 with the validation error for an unsupported type', async () => {
    const response = await post({ type: 'sms', value: '123' });
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: 'Choose email or WhatsApp' });
  });

  it('returns 400 for an invalid email', async () => {
    const response = await post({ type: 'email', value: 'not-an-email' });
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: 'Enter a valid email address' });
  });

  it('returns 400 for malformed JSON without logging the body', async () => {
    const log = vi.spyOn(console, 'log');
    const response = await handleApiRequest(
      new Request('https://example.workers.dev/api/waitlist', {
        method: 'POST',
        body: '{"type":',
      }),
      fakeStore(true),
      () => FIXED_NOW,
    );
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: 'Invalid JSON' });
    expect(log).not.toHaveBeenCalled();
    log.mockRestore();
  });

  it('rejects oversized bodies without touching the store', async () => {
    const store = fakeStore(true);
    const response = await handleApiRequest(
      new Request('https://example.workers.dev/api/waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ type: 'email', value: `${'a'.repeat(9000)}@example.com` }),
      }),
      store,
      () => FIXED_NOW,
    );
    expect(response.status).toBe(400);
    expect(store.calls).toHaveLength(0);
  });

  it('keeps /api/health and method/path behavior intact', async () => {
    const health = await handleApiRequest(
      new Request('https://example.workers.dev/api/health'),
      fakeStore(true),
      () => FIXED_NOW,
    );
    expect(health.status).toBe(200);
    expect(await health.json()).toEqual({ ok: true });

    const get = await handleApiRequest(
      new Request('https://example.workers.dev/api/waitlist'),
      fakeStore(true),
      () => FIXED_NOW,
    );
    expect(get.status).toBe(405);
    expect(await get.json()).toEqual({ error: 'Method not allowed' });

    const missing = await post({ type: 'email', value: 'a@b.co' }, fakeStore(true), '/api/export');
    expect(missing.status).toBe(404);
  });

  it('returns a generic 500 if the D1 write fails, without leaking details', async () => {
    const failing: WaitlistStore = {
      async insert() {
        throw new Error('secret database detail');
      },
    };
    const response = await post({ type: 'email', value: 'user@example.com' }, failing);
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: 'Please try again later.' });
  });
});
