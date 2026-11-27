import { validateWaitlistEntry, type WaitlistType } from '../lib/validation';

/**
 * Minimal structural types for the Cloudflare bindings used by this API.
 * Keeping them local avoids adding a runtime dependency just for type declarations.
 */
export interface D1ResultLike {
  success: boolean;
  meta: { changes: number };
}

export interface D1StatementLike {
  bind(...values: unknown[]): D1StatementLike;
  run(): Promise<D1ResultLike>;
}

export interface D1DatabaseLike {
  prepare(query: string): D1StatementLike;
}

export interface AssetFetcher {
  fetch(request: Request): Promise<Response>;
}

export interface WorkerEnvLike {
  DB: D1DatabaseLike;
  ASSETS: AssetFetcher;
}

export interface WaitlistStore {
  /** Returns true when a new row was inserted, false when the value already existed. */
  insert(type: WaitlistType, value: string, createdAt: string): Promise<boolean>;
}

const INSERT_SQL =
  "INSERT INTO waitlist_entries (type, value, created_at) VALUES (?, ?, ?) ON CONFLICT(value) DO NOTHING";
const MAX_BODY_BYTES = 8192;

export function jsonResponse(status: number, payload: unknown): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  });
}

export function createD1WaitlistStore(db: D1DatabaseLike): WaitlistStore {
  return {
    async insert(type, value, createdAt) {
      const result = await db.prepare(INSERT_SQL).bind(type, value, createdAt).run();
      if (!result.success) throw new Error('D1 write failed');
      return result.meta.changes > 0;
    },
  };
}

/**
 * Storage-agnostic HTTP handler shared by the Worker (D1) and testable without
 * any Cloudflare runtime. Never logs request bodies or stored values.
 */
export async function handleApiRequest(
  request: Request,
  store: WaitlistStore,
  now: () => Date = () => new Date(),
): Promise<Response> {
  try {
    const pathname = new URL(request.url).pathname;
    if (pathname === '/api/health') {
      return jsonResponse(200, { ok: true });
    }
    if (pathname !== '/api/waitlist') {
      return jsonResponse(404, { error: 'Not found' });
    }
    if (request.method !== 'POST') {
      return jsonResponse(405, { error: 'Method not allowed' });
    }

    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
      return jsonResponse(400, { error: 'Request too large' });
    }

    let body: unknown;
    try {
      body = JSON.parse(raw) as unknown;
    } catch {
      return jsonResponse(400, { error: 'Invalid JSON' });
    }

    const result = validateWaitlistEntry(body);
    if (!result.ok) return jsonResponse(400, { error: result.error });

    const inserted = await store.insert(result.type, result.value, now().toISOString());
    return inserted
      ? jsonResponse(201, { ok: true })
      : jsonResponse(200, { ok: true, duplicate: true });
  } catch {
    // No error details are returned or logged: they could contain personal data.
    return jsonResponse(500, { error: 'Please try again later.' });
  }
}
