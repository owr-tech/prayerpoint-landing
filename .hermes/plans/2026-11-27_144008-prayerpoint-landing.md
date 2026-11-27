# Implementation plan — PrayerPoint landing page + waitlist

## Goal

Build a lightweight, self-contained landing page whose visible copy lives in an editable Markdown file, with a waitlist form that accepts either an email address or a WhatsApp number and stores validated signups locally.

## Current context / assumptions

- Workspace: `/home/samowr/projects/prayerpoint-landing`. It is **not** a git repository and contains only an empty `specs/` directory. No app description was supplied, so the app name "PrayerPoint" and all copy below are placeholders — the implementer must put them in `content/app-info.md`, which the user can edit later.
- Toolchain observed: Node `v20.19.2`, npm `11.20.0`, git `2.47.3`, TypeScript not yet installed. `pnpm` is broken (corepack points at a missing module) — **use npm only**. Global git identity is unset, so the bootstrap task sets a local identity.
- Versions below are pinned from the npm registry and are Node-20-compatible. Newer releases of Vitest (5.x), jsdom (31.x), jest-dom (6.10) and concurrently (10.x) require Node 22+ and **must not** be substituted.
- The app's purpose is unspecified; no auth, payments, analytics, i18n, or deploy pipeline is assumed.
- Signups must go somewhere. Default chosen: append to `data/waitlist.jsonl` on the local machine. No external service or credentials are required.

## Architecture / proposed approach

Vite 7 + React 19 + TypeScript 5.9 SPA with Vitest 4 + Testing Library for TDD; the page reads `content/app-info.md?raw` and parses a tiny frontmatter/section format with a tested pure function. A ~100-line `node:http` handler (`src/server/waitlist.ts`) validates, de-duplicates and appends signups to a JSONL file; the same handler is mounted as Vite dev middleware and by a small production static server, so dev and prod hit the identical API. No backend framework, database, or third-party form service.

### Design contract (exact strings and behavior)

- Page sections in order: hero (`h1` title, `p` tagline, waitlist form), features (`ul` of bullets from `## Features`), about (`h2 About` + paragraphs from `## About`).
- Form: two toggle buttons with accessible names `Email` and `WhatsApp`; default mode `Email`; placeholder `you@example.com` / `+237 612 345 678`; submit button shows `ctaLabel` from Markdown (default `Join the waitlist`), changes to `Joining…` while pending and is disabled.
- Validation/messages (exact): `Enter a valid email address`, `Enter a valid WhatsApp number (8-15 digits, optional +)`, `Choose email or WhatsApp`, `Enter an email address or WhatsApp number`. Errors render in `<p role="alert">`.
- Email normalization: trim + lowercase + `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`. WhatsApp normalization: strip spaces/parens/hyphens, convert leading `00` to `+`, keep digits only, require 8–15 digits, emit `+<digits>`.
- API: `POST /api/waitlist` with JSON `{type,value}` → `201 {"ok":true}`; repeat of an existing normalized value → `200 {"ok":true,"duplicate":true}`; invalid input → `400 {"error":"..."}`; unexpected failure → `500 {"error":"Please try again later."}`. `GET /api/health` → `200 {"ok":true}`. Other methods on `/api/waitlist` → `405`; unknown `/api/*` → `404`.
- Success message: `You're on the list — we'll be in touch.` in `<p role="status">`, input cleared.

### Out of scope

Admin UI, email/SMS sending, auth, analytics, deployment config, i18n, fancy animations, and editing Markdown through the UI. `data/waitlist.jsonl` is intentionally gitignored.

## Step-by-step tasks

Every code task follows RED → GREEN → commit. Run commands from `/home/samowr/projects/prayerpoint-landing`.

### Task 0 — Bootstrap toolchain and repo (no unit tests; scaffolding)

Create `package.json`:

```json
{
  "name": "prayerpoint-landing",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1",
    "build": "tsc --noEmit && vite build",
    "preview": "vite preview --host 127.0.0.1",
    "start": "tsx server/index.ts",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "19.3.1",
    "react-dom": "19.3.1"
  },
  "devDependencies": {
    "@testing-library/dom": "10.4.2",
    "@testing-library/jest-dom": "6.9.1",
    "@testing-library/react": "16.3.3",
    "@testing-library/user-event": "14.6.13",
    "@types/node": "20.19.43",
    "@types/react": "19.3.3",
    "@types/react-dom": "19.3.0",
    "@vitejs/plugin-react": "5.2.0",
    "jsdom": "26.1.0",
    "tsx": "4.23.15",
    "typescript": "5.9.3",
    "vite": "7.3.8",
    "vitest": "4.1.12"
  }
}
```

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "types": ["vite/client", "vitest/globals", "node"]
  },
  "include": ["src", "server", "vite.config.ts"]
}
```

Create `vite.config.ts` (the API plugin is added in Task 3, once its import target exists):

```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
```

Create `src/test/setup.ts`:

```ts
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
```

Create `index.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>PrayerPoint — Coming soon</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

Create `.gitignore`:

```gitignore
node_modules/
dist/
data/waitlist.jsonl
.env
*.local
```

Create `README.md`:

```md
# PrayerPoint landing page

- `npm run dev` — local site + API at http://127.0.0.1:5173
- `npm test` — Vitest suite
- `npm run build` — production bundle in `dist/`
- `npm start` — serve `dist/` + API at http://127.0.0.1:4173

Edit `content/app-info.md` to change the headline, tagline, CTA label, features, and About text. Waitlist signups are appended to `data/waitlist.jsonl` (gitignored); set `WAITLIST_FILE` to change the path.
```

Commands:

```bash
git init
git config user.name "PrayerPoint Dev"
git config user.email "dev@localhost"
npm install
npx vitest --version
git add -A && git commit -m "chore: bootstrap Vite + React + Vitest toolchain"
```

Expected: `npm install` exits 0 with no `npm ERR!`; `npx vitest --version` prints `4.1.12`; `git commit` exits 0 and `git status --short` prints nothing afterwards. (No unit test exists yet — this task is verified by install success, version, and clean git status.)

### Task 1 — Pure validation helpers (TDD, 6 tests)

RED. Create `src/lib/validation.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { normalizeEmail, normalizeWhatsApp, validateWaitlistEntry } from './validation';

describe('normalizeEmail', () => {
  it('trims and lowercases a valid address', () => {
    expect(normalizeEmail('  User@Example.COM ')).toBe('user@example.com');
  });

  it('returns null for a malformed address', () => {
    expect(normalizeEmail('not-an-email')).toBeNull();
  });
});

describe('normalizeWhatsApp', () => {
  it('strips formatting and keeps the country code', () => {
    expect(normalizeWhatsApp('+237 612 345 678')).toBe('+237612345678');
  });

  it('returns null for fewer than 8 digits', () => {
    expect(normalizeWhatsApp('12345')).toBeNull();
  });
});

describe('validateWaitlistEntry', () => {
  it('accepts an email entry', () => {
    expect(validateWaitlistEntry({ type: 'email', value: ' User@Example.com ' })).toEqual({
      ok: true,
      type: 'email',
      value: 'user@example.com',
    });
  });

  it('rejects an unknown type', () => {
    expect(validateWaitlistEntry({ type: 'sms', value: '123' })).toEqual({
      ok: false,
      error: 'Choose email or WhatsApp',
    });
  });
});
```

Run `npm test -- src/lib/validation.test.ts` → expected failure: `Failed to resolve import "./validation"` (module missing).

GREEN. Create `src/lib/validation.ts`:

```ts
export type WaitlistType = 'email' | 'whatsapp';

export type WaitlistEntryResult =
  | { ok: true; type: WaitlistType; value: string }
  | { ok: false; error: string };

const EMAIL_ERROR = 'Enter a valid email address';
const WHATSAPP_ERROR = 'Enter a valid WhatsApp number (8-15 digits, optional +)';

export function normalizeEmail(input: string): string | null {
  const value = input.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : null;
}

export function normalizeWhatsApp(input: string): string | null {
  let value = input.trim().replace(/[\s()-]/g, '');
  if (value.startsWith('00')) value = `+${value.slice(2)}`;
  const digits = value.replace(/\D/g, '');
  if (value.replace(/\+/g, '').length !== digits.length) return null;
  if (digits.length < 8 || digits.length > 15) return null;
  return `+${digits}`;
}

export function validateWaitlistEntry(body: unknown): WaitlistEntryResult {
  if (typeof body !== 'object' || body === null) {
    return { ok: false, error: 'Enter an email address or WhatsApp number' };
  }
  const { type, value } = body as { type?: unknown; value?: unknown };
  if (type !== 'email' && type !== 'whatsapp') {
    return { ok: false, error: 'Choose email or WhatsApp' };
  }
  const error = type === 'email' ? EMAIL_ERROR : WHATSAPP_ERROR;
  if (typeof value !== 'string') return { ok: false, error };
  const normalized = type === 'email' ? normalizeEmail(value) : normalizeWhatsApp(value);
  return normalized === null ? { ok: false, error } : { ok: true, type, value: normalized };
}
```

Run `npm test -- src/lib/validation.test.ts` → expected `Test Files  1 passed (1)` and `Tests  6 passed (6)`. Then `npm test` → expected 1 file / 6 tests passed. Commit: `git add -A && git commit -m "feat: add validated email and WhatsApp normalization"`.

### Task 2 — Editable Markdown content + parser (TDD, 3 tests)

RED. Create `src/lib/appInfo.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { parseAppInfo } from './appInfo';

const RAW = `---
title: PrayerPoint
tagline: A calmer way to pray.
ctaLabel: Join the waitlist
---

## Features
- Daily reminders
- Private prayer wall

## About
We are building a quieter place to pray.
`;

describe('parseAppInfo', () => {
  it('reads frontmatter scalars', () => {
    expect(parseAppInfo(RAW)).toMatchObject({
      title: 'PrayerPoint',
      tagline: 'A calmer way to pray.',
      ctaLabel: 'Join the waitlist',
    });
  });

  it('collects feature bullets under ## Features', () => {
    expect(parseAppInfo(RAW).features).toEqual(['Daily reminders', 'Private prayer wall']);
  });

  it('falls back to defaults for missing values', () => {
    const info = parseAppInfo('');
    expect(info.title).toBe('PrayerPoint');
    expect(info.tagline).toBe('A calmer way to pray every day.');
    expect(info.features).toEqual([]);
    expect(info.about).toEqual([]);
  });
});
```

Run `npm test -- src/lib/appInfo.test.ts` → expected failure: `Failed to resolve import "./appInfo"`.

GREEN. Create `src/lib/appInfo.ts`:

```ts
export interface AppInfo {
  title: string;
  tagline: string;
  ctaLabel: string;
  features: string[];
  about: string[];
}

const DEFAULTS = {
  title: 'PrayerPoint',
  tagline: 'A calmer way to pray every day.',
  ctaLabel: 'Join the waitlist',
};

export function parseAppInfo(raw: string): AppInfo {
  const result: AppInfo = { ...DEFAULTS, features: [], about: [] };
  let inFrontmatter = false;
  let seenFrontmatter = false;
  let section: 'features' | 'about' | null = null;

  for (const line of raw.replace(/\r\n/g, '\n').split('\n')) {
    const trimmed = line.trim();
    if (trimmed === '---') {
      if (!seenFrontmatter && !inFrontmatter) {
        seenFrontmatter = true;
        inFrontmatter = true;
      } else if (inFrontmatter) {
        inFrontmatter = false;
      }
      continue;
    }
    if (inFrontmatter) {
      const match = /^(\w+)\s*:\s*(.+)$/.exec(trimmed);
      if (match && (match[1] === 'title' || match[1] === 'tagline' || match[1] === 'ctaLabel')) {
        result[match[1]] = match[2].trim();
      }
      continue;
    }
    if (trimmed.startsWith('## ')) {
      const heading = trimmed.slice(3).trim().toLowerCase();
      section = heading === 'features' ? 'features' : heading === 'about' ? 'about' : null;
      continue;
    }
    if (!trimmed || section === null) continue;
    if (section === 'features' && trimmed.startsWith('- ')) {
      result.features.push(trimmed.slice(2).trim());
    } else if (section === 'about') {
      result.about.push(trimmed);
    }
  }
  return result;
}
```

Create `content/app-info.md` (the file the user edits; placeholders are intentional):

```md
---
title: PrayerPoint
tagline: A calmer way to pray every day.
ctaLabel: Join the waitlist
---

## Features
- Gentle daily reminders that fit your routine
- A private place to keep your prayer intentions
- Simple, focused, and free of distractions

## About
PrayerPoint is in early development. Leave your email or WhatsApp number and we will reach out when it is ready.
```

Run `npm test -- src/lib/appInfo.test.ts` → expected `Test Files  1 passed (1)`, `Tests  3 passed (3)`. Then `npm test` → expected 2 files / 9 tests passed. Commit: `git add -A && git commit -m "feat: add editable Markdown content source and parser"`.

### Task 3 — Waitlist API with JSONL persistence (TDD, 4 tests)

RED. Create `src/server/waitlist.test.ts`:

```ts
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
```

Run `npm test -- src/server/waitlist.test.ts` → expected failure: `Failed to resolve import "./waitlist"`.

GREEN. Create `src/server/waitlist.ts`:

```ts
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
```

Patch `vite.config.ts` to mount the same handler in dev:

```ts
import { defineConfig, type Plugin } from 'vitest/config';
import react from '@vitejs/plugin-react';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleApi } from './src/server/waitlist';

function waitlistApi(): Plugin {
  return {
    name: 'waitlist-api',
    configureServer(server) {
      server.middlewares.use((req: IncomingMessage, res: ServerResponse, next: () => void) => {
        if (!req.url?.startsWith('/api/')) return next();
        void handleApi(req, res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), waitlistApi()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
```

(Note: `type Plugin` is exported by `vite`; `vitest/config` re-exports Vite's public API, so this import works. If TypeScript complains, import `Plugin` from `'vite'` instead — behavior is identical.)

Run `npm test -- src/server/waitlist.test.ts` → expected `Test Files  1 passed (1)`, `Tests  4 passed (4)`. Then `npm test` → expected 3 files / 13 tests passed. Also verify the dev API (start `npm run dev` in a separate terminal, then run these; stop the server afterwards):

```bash
curl -s http://127.0.0.1:5173/api/health
# expected: {"ok":true}
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:5173/api/health
# expected: 200
```

Commit: `git add -A && git commit -m "feat: add validated waitlist API with JSONL storage"`.

### Task 4 — Landing page UI (TDD, 4 tests)

RED. Create `src/components/WaitlistForm.test.tsx`:

```tsx
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WaitlistForm } from './WaitlistForm';

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
  vi.stubGlobal('fetch', fetchMock);
});

describe('WaitlistForm', () => {
  it('renders the email input by default', () => {
    render(<WaitlistForm ctaLabel="Join the waitlist" />);
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Join the waitlist' })).toBeEnabled();
  });

  it('switching to WhatsApp validates a phone number before submitting', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm ctaLabel="Join the waitlist" />);
    await user.click(screen.getByRole('button', { name: 'WhatsApp' }));
    expect(screen.getByPlaceholderText('+237 612 345 678')).toBeInTheDocument();
    await user.type(screen.getByPlaceholderText('+237 612 345 678'), '123');
    await user.click(screen.getByRole('button', { name: 'Join the waitlist' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Enter a valid WhatsApp number (8-15 digits, optional +)',
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('submitting a valid email shows the success message', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm ctaLabel="Join the waitlist" />);
    await user.type(screen.getByPlaceholderText('you@example.com'), 'user@example.com');
    await user.click(screen.getByRole('button', { name: 'Join the waitlist' }));
    expect(await screen.findByRole('status')).toHaveTextContent(
      "You're on the list — we'll be in touch.",
    );
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/waitlist',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ type: 'email', value: 'user@example.com' }),
      }),
    );
  });

  it('shows the server error message when the API rejects the entry', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      json: async () => ({ error: 'Please try again later.' }),
    });
    const user = userEvent.setup();
    render(<WaitlistForm ctaLabel="Join the waitlist" />);
    await user.type(screen.getByPlaceholderText('you@example.com'), 'user@example.com');
    await user.click(screen.getByRole('button', { name: 'Join the waitlist' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Please try again later.');
  });
});
```

Run `npm test -- src/components/WaitlistForm.test.tsx` → expected failure: `Failed to resolve import "./WaitlistForm"`.

GREEN. Create `src/components/WaitlistForm.tsx`:

```tsx
import { useState, type FormEvent } from 'react';
import { validateWaitlistEntry, type WaitlistType } from '../lib/validation';

type Status =
  | { kind: 'idle' }
  | { kind: 'pending' }
  | { kind: 'success' }
  | { kind: 'error'; message: string };

export function WaitlistForm({ ctaLabel }: { ctaLabel: string }) {
  const [type, setType] = useState<WaitlistType>('email');
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateWaitlistEntry({ type, value });
    if (!result.ok) {
      setStatus({ kind: 'error', message: result.error });
      return;
    }
    setStatus({ kind: 'pending' });
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ type: result.type, value: result.value }),
      });
      if (!response.ok) {
        const payload = (await response.json().catch(() => ({}))) as { error?: string };
        setStatus({ kind: 'error', message: payload.error ?? 'Please try again later.' });
        return;
      }
      setValue('');
      setStatus({ kind: 'success' });
    } catch {
      setStatus({ kind: 'error', message: 'Something went wrong. Please try again.' });
    }
  }

  function switchMode(next: WaitlistType) {
    setType(next);
    setValue('');
    setStatus({ kind: 'idle' });
  }

  return (
    <form className="waitlist" onSubmit={handleSubmit} noValidate>
      <div className="mode-switch" role="group" aria-label="Contact method">
        <button type="button" aria-pressed={type === 'email'} onClick={() => switchMode('email')}>
          Email
        </button>
        <button type="button" aria-pressed={type === 'whatsapp'} onClick={() => switchMode('whatsapp')}>
          WhatsApp
        </button>
      </div>
      <label className="sr-only" htmlFor="waitlist-value">
        {type === 'email' ? 'Email address' : 'WhatsApp number'}
      </label>
      <input
        id="waitlist-value"
        type={type === 'email' ? 'email' : 'tel'}
        inputMode={type === 'email' ? 'email' : 'tel'}
        placeholder={type === 'email' ? 'you@example.com' : '+237 612 345 678'}
        aria-label={type === 'email' ? 'Email address' : 'WhatsApp number'}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit" disabled={status.kind === 'pending'}>
        {status.kind === 'pending' ? 'Joining…' : ctaLabel}
      </button>
      {status.kind === 'error' && <p role="alert">{status.message}</p>}
      {status.kind === 'success' && <p role="status">You're on the list — we'll be in touch.</p>}
    </form>
  );
}
```

Create `src/vite-env.d.ts`:

```ts
/// <reference types="vite/client" />
```

Create `src/App.tsx`:

```tsx
import raw from '../content/app-info.md?raw';
import { parseAppInfo } from './lib/appInfo';
import { WaitlistForm } from './components/WaitlistForm';
import './App.css';

const info = parseAppInfo(raw);

export default function App() {
  return (
    <main className="page">
      <section className="hero">
        <h1>{info.title}</h1>
        <p className="tagline">{info.tagline}</p>
        <WaitlistForm ctaLabel={info.ctaLabel} />
      </section>
      {info.features.length > 0 && (
        <section className="features" aria-label="Features">
          <h2>What to expect</h2>
          <ul>
            {info.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </section>
      )}
      {info.about.length > 0 && (
        <section className="about" aria-label="About">
          <h2>About</h2>
          {info.about.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </section>
      )}
    </main>
  );
}
```

Create `src/main.tsx`:

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

Create `src/index.css`:

```css
:root {
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  color: #1b2430;
  background: #f7f8fb;
}

* { box-sizing: border-box; }

body { margin: 0; }
```

Create `src/App.css`:

```css
.page { max-width: 44rem; margin: 0 auto; padding: 3rem 1.25rem 4rem; }
.hero { text-align: center; padding: 3rem 0; }
.hero h1 { font-size: clamp(2rem, 6vw, 3.25rem); margin: 0 0 0.75rem; }
.tagline { font-size: 1.15rem; color: #53637a; margin: 0 0 2rem; }

.waitlist { display: grid; gap: 0.75rem; max-width: 26rem; margin: 0 auto; text-align: left; }
.mode-switch { display: flex; gap: 0.5rem; }
.mode-switch button {
  flex: 1; padding: 0.6rem; border: 1px solid #cbd5e1; border-radius: 0.5rem;
  background: #fff; cursor: pointer; font: inherit;
}
.mode-switch button[aria-pressed="true"] { background: #1b2430; color: #fff; border-color: #1b2430; }
.waitlist input {
  width: 100%; padding: 0.75rem; border: 1px solid #cbd5e1; border-radius: 0.5rem;
  font: inherit;
}
.waitlist button[type="submit"] {
  padding: 0.75rem; border: 0; border-radius: 0.5rem; background: #2f6df6;
  color: #fff; font: inherit; cursor: pointer;
}
.waitlist button:disabled { opacity: 0.6; cursor: wait; }
.waitlist [role="alert"] { color: #b42318; margin: 0; }
.waitlist [role="status"] { color: #067647; margin: 0; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }

.features, .about { margin-top: 3rem; }
.features h2, .about h2 { font-size: 1.25rem; }
.features ul { line-height: 1.9; color: #344054; }
.about p { line-height: 1.7; color: #344054; }
```

Run `npm test -- src/components/WaitlistForm.test.tsx` → expected `Test Files  1 passed (1)`, `Tests  4 passed (4)`. Then `npm test` → expected `Test Files  4 passed (4)`, `Tests  17 passed (17)`. Commit: `git add -A && git commit -m "feat: build landing page with waitlist form"`.

### Task 5 — Production server and end-to-end smoke checks (no new unit tests)

Create `server/index.ts`:

```ts
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { handleApi } from '../src/server/waitlist';

const DIST = join(process.cwd(), 'dist');
const PORT = Number(process.env.PORT ?? 4173);
const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
};

createServer(async (req, res) => {
  const pathname = new URL(req.url ?? '/', 'http://localhost').pathname;
  if (pathname.startsWith('/api/')) {
    await handleApi(req, res);
    return;
  }
  if (pathname.includes('..')) {
    res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Bad request');
    return;
  }
  try {
    let file = join(DIST, pathname === '/' ? 'index.html' : pathname);
    try {
      if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    } catch {
      file = join(DIST, 'index.html');
    }
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': MIME[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
}).listen(PORT, '127.0.0.1', () => {
  console.log(`PrayerPoint landing on http://127.0.0.1:${PORT}`);
});
```

Commands and expected output:

```bash
npm test
# expected: Test Files  4 passed (4) | Tests  17 passed (17)

npm run build
# expected: "vite v7.3.8 building for production..." then "✓ built in ..." and exit 0

npm start
# separate terminal:
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:4173/
# expected: 200
curl -s http://127.0.0.1:4173/api/health
# expected: {"ok":true}
curl -s -X POST http://127.0.0.1:4173/api/waitlist \
  -H 'content-type: application/json' \
  -d '{"type":"whatsapp","value":"+237 612 345 678"}'
# expected: {"ok":true}
```

Commit: `git add -A && git commit -m "feat: add production static server for landing page + API"`.

## Tests / validation summary

- 4 test files, 17 tests total: `src/lib/validation.test.ts` (6), `src/lib/appInfo.test.ts` (3), `src/server/waitlist.test.ts` (4), `src/components/WaitlistForm.test.tsx` (4).
- `npm test` — expected `Test Files  4 passed (4)` / `Tests  17 passed (17)`.
- `npm run build` — expected exit 0 with Vite success marker.
- Runtime: `/api/health` → `200 {"ok":true}`; POST → `{"ok":true}`; page → `200`.
- Every code task's RED command is run before its GREEN implementation and its output is recorded; no task is committed while red.

## Risks, tradeoffs, and open questions

- **App identity/copy unknown.** Default: use "PrayerPoint" and the placeholder Markdown in `content/app-info.md`; user edits it later. Cost: may need a copy pass. No implementation dependency — every string is data, not hard-coded JSX.
- **Where signups go.** Default: `data/waitlist.jsonl` in the app process's filesystem. Cost: lost if the machine/disk is lost, and not suitable for multi-instance hosting. Swap point is `waitlistFilePath()` / `addEntry()` in `src/server/waitlist.ts`; UI needs no change. If the user later gives a form-service URL, replace the API handler rather than the form.
- **"Lightweight" interpretation.** React + Vite compiles to a small bundle but is not a single HTML file. Chosen for maintainability and testability. If zero-build static is required, drop React and the parser and ship plain HTML — but that invalidates the TDD structure above.
- **Markdown as content source vs documentation.** Default: it drives the visible copy. If the user only wanted a notes file, skip Task 2's parser and hard-code the copy in `src/App.tsx` (not recommended — editing copy would require a rebuild).
- **Node 20 version ceiling.** Do not upgrade Vitest/jsdom/jest-dom to latest; they require Node 22+ and would break `npm test` on this machine.
- **JSONL concurrency.** Single-process appends are safe in practice; two concurrent server processes writing the same file could interleave. Out of scope for a waitlist prototype; use SQLite if it becomes a problem.
- **Bot spam.** No CAPTCHA or rate limiting. Add before public launch if needed.
