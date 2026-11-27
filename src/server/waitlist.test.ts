import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createServer, type Server } from 'node:http';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { handleApi, readEntries } from './waitlist';

let server: Server;
let base: string;
let dir: string;

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'prayerpoint-waitlist-'));
  process.env.WAITLIST_FILE = join(dir, 'waitlist.jsonl');
  server = createServer((req, res) => { void handleApi(req, res); });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('no TCP port allocated');
  base = `http://127.0.0.1:${address.port}`;
});

afterEach(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  delete process.env.WAITLIST_FILE;
  await rm(dir, { recursive: true, force: true });
});

async function post(body: unknown) {
  return fetch(`${base}/api/waitlist`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('waitlist API', () => {
  it('POST /api/waitlist stores a normalized email and returns 201', async () => {
    const response = await post({ type: 'email', value: '  User@Example.COM ' });
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ ok: true });
    const entries = await readEntries();
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({ type: 'email', value: 'user@example.com' });
  });

  it('POST /api/waitlist returns duplicate result for the same value', async () => {
    await post({ type: 'whatsapp', value: '+237 612 345 678' });
    const response = await post({ type: 'whatsapp', value: '+237612345678' });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true, duplicate: true });
    expect(await readEntries()).toHaveLength(1);
  });

  it('POST /api/waitlist returns 400 with the validation error', async () => {
    const response = await post({ type: 'sms', value: '123' });
    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ error: 'Choose email or WhatsApp' });
  });

  it('GET /api/health returns 200', async () => {
    const response = await fetch(`${base}/api/health`);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
  });
});
