import type { IncomingMessage, ServerResponse } from 'node:http';
import { appendFile, mkdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { validateWaitlistEntry } from '../lib/validation';

export interface WaitlistRecord {
  type: 'email' | 'whatsapp';
  value: string;
  createdAt: string;
}

export function waitlistFilePath(): string {
  return process.env.WAITLIST_FILE ?? join(process.cwd(), 'data', 'waitlist.jsonl');
}

export async function readEntries(file = waitlistFilePath()): Promise<WaitlistRecord[]> {
  try {
    const text = await readFile(file, 'utf8');
    return text.split('\n').filter(Boolean).map((line) => JSON.parse(line) as WaitlistRecord);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
}

function json(res: ServerResponse, status: number, payload: unknown): void {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

async function addEntry(body: unknown): Promise<{ status: number; payload: unknown }> {
  const result = validateWaitlistEntry(body);
  if (!result.ok) return { status: 400, payload: { error: result.error } };

  const file = waitlistFilePath();
  const entries = await readEntries(file);
  if (entries.some((entry) => entry.value === result.value)) {
    return { status: 200, payload: { ok: true, duplicate: true } };
  }
  const record: WaitlistRecord = {
    type: result.type,
    value: result.value,
    createdAt: new Date().toISOString(),
  };
  await mkdir(dirname(file), { recursive: true });
  await appendFile(file, `${JSON.stringify(record)}\n`, 'utf8');
  return { status: 201, payload: { ok: true } };
}

export async function handleApi(req: IncomingMessage, res: ServerResponse): Promise<void> {
  try {
    const pathname = new URL(req.url ?? '/', 'http://localhost').pathname;
    if (pathname === '/api/health') {
      json(res, 200, { ok: true });
      return;
    }
    if (pathname !== '/api/waitlist') {
      json(res, 404, { error: 'Not found' });
      return;
    }
    if (req.method !== 'POST') {
      json(res, 405, { error: 'Method not allowed' });
      return;
    }
    let raw = '';
    for await (const chunk of req) raw += chunk.toString();
    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      json(res, 400, { error: 'Invalid JSON' });
      return;
    }
    const outcome = await addEntry(body);
    json(res, outcome.status, outcome.payload);
  } catch {
    json(res, 500, { error: 'Please try again later.' });
  }
}
