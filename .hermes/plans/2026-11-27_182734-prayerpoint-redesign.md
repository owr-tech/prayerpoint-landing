# Plan — Redesign Prayerpoint landing page from the design screens, Enjoy-style

## Goal

Replace the current minimal landing page with a French, red/white/yellow, Enjoy-inspired page built from the two design screens in `inspiration/`, with one waitlist field that accepts either an email address or a WhatsApp number.

## Current context / assumptions

- Workspace: `/home/samowr/projects/prayerpoint-landing`, git repo on `master`, clean at planning time. Stack: Vite 7.3.8 + React 19.3.1 + TypeScript 5.9.3 + Vitest 4.1.12 + Testing Library; Node v20.19.2; npm only (`pnpm` is broken here).
- Current files: `src/App.tsx` (hero + features + about), `src/components/WaitlistForm.tsx` (two-mode Email/WhatsApp toggle), `src/lib/appInfo.ts` (frontmatter parser for `title`, `tagline`, `ctaLabel`, `## Features` bullets, `## About` paragraphs), `src/lib/validation.ts` (`normalizeEmail`, `normalizeWhatsApp`, `validateWaitlistEntry`), `src/server/waitlist.ts` (JSONL API), `content/app-info.md` (English copy), `src/App.css`, `src/index.css`.
- Answers given in the clarification round:
  - Visual base: **both** screens — onboarding colours/artwork + prayer-points screen as product proof.
  - Language: **French**.
  - Waitlist: **one single form** asking for either a WhatsApp number or an email address (no mode toggle).
  - The exact-words question and the Enjoy-concepts question were **skipped**. Non-blocking defaults are recorded below under "Copy contract" and "Open questions"; the implementer must not invent other strings.
- Design tokens read verbatim from `inspiration/C-Onboarding.dc.html` and `inspiration/A-Core-Points.dc.html`: red `#D62828`, yellow `#FFD103`, cream `#FFF7F0`, border `#EADFD3`, ink `#1A1A1A`, muted `#6B6B6B`, white `#FFFFFF`, pill radius `24px`/`26px`, fonts Poppins (headings/buttons) and Inter (body). Logo: letter P inside a heart (SVG already in both files).
- Enjoy reference (https://enjoy.aquidev.com/): oversized one-colour hero with one accented word, small pill eyebrow, short CTA, and a three-fact strip in the shape `0 € / 0 / 3`. Default chosen: borrow the hero and the three-fact strip only, briefly — no scroll animations, no quiz flow, no form steps.
- Strings taken verbatim from the design screens for the phone mockup and onboarding cards must not be paraphrased.

## Architecture / proposed approach

Keep Vite/React/Vitest and the existing `/api/waitlist` JSONL backend untouched. Make every visible string data-driven from `content/app-info.md` by extending the existing tiny parser to accept arbitrary frontmatter keys plus a `## Valeurs` bullet list; replace the mode toggle with one auto-detecting field using a new tested `detectWaitlistType()` helper. Compose the page from `BrandMark`, `PhonePreview`, the restyled `WaitlistForm`, and CSS tokens copied from the design exports.

### Copy contract (provisional — user skipped the word list)

All user-facing words live in `content/app-info.md`. The values below are grounded in the two design screens and the Enjoy page, and are **provisional**: if the user later supplies their own list, only this file changes. No other file may contain new visible copy except the exact product strings in `src/components/PhonePreview.tsx` and the three onboarding cards in `content/app-info.md`.

| Key | Value used now | Source |
| --- | --- | --- |
| `title` | `Prayerpoint` | onboarding logo/design brief |
| `tagline` | `Prier, Évangéliser, Créer` | design brief line 32 |
| `ctaLabel` | `Rejoindre la liste` | adaptation of Enjoy CTA |
| `topbarNote` | `BIENTÔT SUR ANDROID ET iOS` | Enjoy "BIENTÔT SUR IPHONE ET ANDROID" |
| `eyebrow` | `LISTE D'ATTENTE` | Enjoy "LISTE D'ATTENTE" |
| `headline` / `headlineAccent` | `Viens, prie` / `ensemble.` | Enjoy "Viens, on court / ensemble." |
| `intro` | `Trouve un point de prière près de chez toi : un lieu, une heure, une communauté. C'est gratuit.` | Enjoy intro shape + app brief |
| `formPlaceholder` | `ton email ou ton numéro WhatsApp` | user's answer #5 |
| `invalidMessage` | `Saisis un email ou un numéro WhatsApp valide.` | new French validation copy |
| `successMessage` | `Tu es sur la liste — on te prévient bientôt.` | new French success copy |
| `previewTitle` | `Un point de prière près de chez toi.` | points screen |
| `footerNote` | `Prier. Évangéliser. Créer.` | design brief tagline |

### Out of scope

No Figma work, no new screens beyond the landing page, no auth/OTP, no Map API, no analytics, no deploy pipeline, no changes to the API contract or JSONL storage. The phone mockup is static HTML/SVG, not a screenshot or iframe of the design exports.

## Step-by-step tasks

Run all commands from `/home/samowr/projects/prayerpoint-landing`. Every code task is RED → GREEN → commit.

### Task 0 — Record the copy and design base (data only, no unit test)

Replace `content/app-info.md` with this exact content. It is the single place to edit words later; keep the ` :: ` separator in `## Valeurs` and the ` — ` separator in `## Features`.

```md
---
title: Prayerpoint
tagline: Prier, Évangéliser, Créer
ctaLabel: Rejoindre la liste
topbarNote: BIENTÔT SUR ANDROID ET iOS
eyebrow: LISTE D'ATTENTE
headline: Viens, prie
headlineAccent: ensemble.
intro: Trouve un point de prière près de chez toi : un lieu, une heure, une communauté. C'est gratuit.
formPlaceholder: ton email ou ton numéro WhatsApp
invalidMessage: Saisis un email ou un numéro WhatsApp valide.
successMessage: Tu es sur la liste — on te prévient bientôt.
previewTitle: Un point de prière près de chez toi.
footerNote: Prier. Évangéliser. Créer.
---

## Features
- 0 € — Pour prier et rejoindre un point, c'est gratuit.
- 0 — Ni classement ni pression : on prie ensemble.
- 3 — Un lieu, une heure, une communauté pour commencer.

## Valeurs
- Maintenir la flamme de la prière et de la Parole :: Reste fidèle chaque jour : prie, lis la Parole et garde ton feu allumé avec d'autres croyants.
- Témoigner de Christ dans ton entourage :: Laisse l'amour de Dieu couler à travers toi, auprès de ta famille, de tes amis et de ton quartier.
- Créer en recevant ensemble des idées divines :: Partage des révélations, des idées et des projets inspirés, et fais-les grandir en communauté.

## About
Prayerpoint est une application chrétienne en cours de développement. Non-dénominationnelle, elle est ouverte à tous, y compris à ceux qui découvrent la foi.

Trouve un point de prière près de chez toi, rejoins une communauté et partage tes requêtes, anonymement si tu le souhaites. Chaque requête peut être accompagnée de versets bibliques.
```

Also patch `index.html` line 3 from `<html lang="en">` to `<html lang="fr">`. Data-only task: no test file. Verification after Task 1's parser work: `npm test -- src/lib/appInfo.test.ts` must pass with the new keys. Commit together with Task 1.

### Task 1 — Extend the Markdown parser for arbitrary copy keys and values (TDD, 5 tests)

RED. Replace `src/lib/appInfo.test.ts` with:

```ts
import { describe, expect, it } from 'vitest';
import { parseAppInfo } from './appInfo';

const RAW = `---
title: Prayerpoint
tagline: Prier, Évangéliser, Créer
ctaLabel: Rejoindre la liste
eyebrow: LISTE D'ATTENTE
headlineAccent: ensemble.
---

## Features
- 0 € — C'est gratuit.
- 3 — Un lieu, une heure, une communauté.

## Valeurs
- Maintenir la flamme :: Reste fidèle chaque jour.
- Témoigner de Christ :: Laisse l'amour couler.

## About
Prayerpoint est en cours de développement.
`;

describe('parseAppInfo', () => {
  it('reads the known frontmatter scalars', () => {
    expect(parseAppInfo(RAW)).toMatchObject({
      title: 'Prayerpoint',
      tagline: 'Prier, Évangéliser, Créer',
      ctaLabel: 'Rejoindre la liste',
    });
  });

  it('keeps arbitrary frontmatter keys in copy', () => {
    expect(parseAppInfo(RAW).copy).toMatchObject({
      eyebrow: "LISTE D'ATTENTE",
      headlineAccent: 'ensemble.',
    });
  });

  it('collects feature bullets under ## Features', () => {
    expect(parseAppInfo(RAW).features).toEqual(['0 € — C\'est gratuit.', '3 — Un lieu, une heure, une communauté.']);
  });

  it('splits ## Valeurs bullets on the double colon separator', () => {
    expect(parseAppInfo(RAW).values).toEqual([
      { title: 'Maintenir la flamme', body: 'Reste fidèle chaque jour.' },
      { title: 'Témoigner de Christ', body: "Laisse l'amour couler." },
    ]);
  });

  it('falls back to French defaults for missing values', () => {
    const info = parseAppInfo('');
    expect(info.title).toBe('Prayerpoint');
    expect(info.tagline).toBe('Prier, Évangéliser, Créer');
    expect(info.values).toEqual([]);
    expect(info.features).toEqual([]);
    expect(info.copy).toEqual({});
  });
});
```

Run `npm test -- src/lib/appInfo.test.ts` → expected failure: `FAIL` with `AssertionError` (old parser has no `copy`/`values`, old default title is `PrayerPoint`, tagline is English).

GREEN. Replace `src/lib/appInfo.ts` with:

```ts
export interface AppInfo {
  title: string;
  tagline: string;
  ctaLabel: string;
  copy: Record<string, string>;
  features: string[];
  about: string[];
  values: Array<{ title: string; body: string }>;
}

const DEFAULTS = {
  title: 'Prayerpoint',
  tagline: 'Prier, Évangéliser, Créer',
  ctaLabel: 'Rejoindre la liste',
};

export function parseAppInfo(raw: string): AppInfo {
  const result: AppInfo = { ...DEFAULTS, copy: {}, features: [], about: [], values: [] };
  let inFrontmatter = false;
  let seenFrontmatter = false;
  let section: 'features' | 'about' | 'values' | null = null;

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
      const match = /^([A-Za-z][\w-]*)\s*:\s*(.+)$/.exec(trimmed);
      if (match) {
        const key = match[1];
        const value = match[2].trim();
        result.copy[key] = value;
        if (key === 'title') result.title = value;
        if (key === 'tagline') result.tagline = value;
        if (key === 'ctaLabel') result.ctaLabel = value;
      }
      continue;
    }
    if (trimmed.startsWith('## ')) {
      const heading = trimmed.slice(3).trim().toLowerCase();
      section = heading === 'features' ? 'features'
        : heading === 'about' ? 'about'
        : heading === 'valeurs' || heading === 'values' ? 'values'
        : null;
      continue;
    }
    if (!trimmed || section === null) continue;
    if (section === 'features' && trimmed.startsWith('- ')) {
      result.features.push(trimmed.slice(2).trim());
    } else if (section === 'about') {
      result.about.push(trimmed);
    } else if (section === 'values' && trimmed.startsWith('- ')) {
      const item = trimmed.slice(2).trim();
      const separator = item.indexOf(' :: ');
      if (separator > 0) {
        result.values.push({
          title: item.slice(0, separator).trim(),
          body: item.slice(separator + 4).trim(),
        });
      }
    }
  }
  return result;
}
```

Run `npm test -- src/lib/appInfo.test.ts` → expected `Test Files  1 passed (1)` / `Tests  5 passed (5)`. Then `npm test` → expected 4 files / 19 tests passed (6 validation + 5 parser + 4 API + 4 form). Commit Task 0 + 1: `git add -A && git commit -m "feat: make all landing copy data-driven in French"`.

### Task 2 — Auto-detect email vs WhatsApp in one field (TDD, 3 new tests)

RED. Append to `src/lib/validation.test.ts`:

```ts
import { detectWaitlistType } from './validation';
```
(add `detectWaitlistType` to the existing import line instead of a second import statement) and add:

```ts
describe('detectWaitlistType', () => {
  it('detects an email address', () => {
    expect(detectWaitlistType(' User@Example.COM ')).toBe('email');
  });

  it('detects a formatted WhatsApp number', () => {
    expect(detectWaitlistType('+237 612 345 678')).toBe('whatsapp');
  });

  it('returns null for input that is neither', () => {
    expect(detectWaitlistType('hello world')).toBeNull();
  });
});
```

Run `npm test -- src/lib/validation.test.ts` → expected failure: `SyntaxError: The requested module './validation' does not provide an export named 'detectWaitlistType'` (or equivalent transform error).

GREEN. Append to `src/lib/validation.ts`:

```ts
export function detectWaitlistType(value: string): WaitlistType | null {
  if (normalizeEmail(value) !== null) return 'email';
  if (normalizeWhatsApp(value) !== null) return 'whatsapp';
  return null;
}
```

Run `npm test -- src/lib/validation.test.ts` → expected `Tests  9 passed (9)`. Then `npm test` → expected 4 files / 22 tests passed. Commit: `git add -A && git commit -m "feat: detect email or WhatsApp from a single input"`.

### Task 3 — Replace the mode toggle with one input (TDD, 4 tests)

RED. Replace `src/components/WaitlistForm.test.tsx` with:

```tsx
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WaitlistForm } from './WaitlistForm';

const props = {
  ctaLabel: 'Rejoindre la liste',
  placeholder: 'ton email ou ton numéro WhatsApp',
  invalidMessage: 'Saisis un email ou un numéro WhatsApp valide.',
  successMessage: 'Tu es sur la liste — on te prévient bientôt.',
};

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
  vi.stubGlobal('fetch', fetchMock);
});

describe('WaitlistForm', () => {
  it('renders a single dual-purpose field and no mode buttons', () => {
    render(<WaitlistForm {...props} />);
    expect(screen.getByRole('textbox', { name: 'Email ou WhatsApp' })).toHaveAttribute(
      'placeholder',
      'ton email ou ton numéro WhatsApp',
    );
    expect(screen.queryByRole('button', { name: 'WhatsApp' })).not.toBeInTheDocument();
  });

  it('shows the French error and skips the request for invalid input', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm {...props} />);
    await user.type(screen.getByRole('textbox', { name: 'Email ou WhatsApp' }), 'hello world');
    await user.click(screen.getByRole('button', { name: 'Rejoindre la liste' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(props.invalidMessage);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('posts a detected email and shows the success message', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm {...props} />);
    await user.type(screen.getByRole('textbox', { name: 'Email ou WhatsApp' }), 'User@Example.com');
    await user.click(screen.getByRole('button', { name: 'Rejoindre la liste' }));
    expect(await screen.findByRole('status')).toHaveTextContent(props.successMessage);
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/waitlist',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ type: 'email', value: 'user@example.com' }),
      }),
    );
  });

  it('posts a detected WhatsApp number', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm {...props} />);
    await user.type(screen.getByRole('textbox', { name: 'Email ou WhatsApp' }), '+237 612 345 678');
    await user.click(screen.getByRole('button', { name: 'Rejoindre la liste' }));
    expect(await screen.findByRole('status')).toHaveTextContent(props.successMessage);
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/waitlist',
      expect.objectContaining({
        body: JSON.stringify({ type: 'whatsapp', value: '+237612345678' }),
      }),
    );
  });
});
```

Run `npm test -- src/components/WaitlistForm.test.tsx` → expected failure: `FAIL` with `Unable to find role="textbox"` / missing `Email ou WhatsApp` (old form has mode buttons and type-specific inputs).

GREEN. Replace `src/components/WaitlistForm.tsx` with:

```tsx
import { useState, type FormEvent } from 'react';
import { detectWaitlistType, validateWaitlistEntry } from '../lib/validation';

type Status =
  | { kind: 'idle' }
  | { kind: 'pending' }
  | { kind: 'success' }
  | { kind: 'error'; message: string };

interface WaitlistFormProps {
  ctaLabel: string;
  placeholder: string;
  invalidMessage: string;
  successMessage: string;
}

export function WaitlistForm({
  ctaLabel,
  placeholder,
  invalidMessage,
  successMessage,
}: WaitlistFormProps) {
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const type = detectWaitlistType(value);
    if (type === null) {
      setStatus({ kind: 'error', message: invalidMessage });
      return;
    }
    const result = validateWaitlistEntry({ type, value });
    if (!result.ok) {
      setStatus({ kind: 'error', message: invalidMessage });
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
        setStatus({ kind: 'error', message: invalidMessage });
        return;
      }
      setValue('');
      setStatus({ kind: 'success' });
    } catch {
      setStatus({ kind: 'error', message: invalidMessage });
    }
  }

  return (
    <form className="waitlist" onSubmit={handleSubmit} noValidate>
      <label className="sr-only" htmlFor="waitlist-value">Email ou WhatsApp</label>
      <input
        id="waitlist-value"
        type="text"
        inputMode="text"
        autoComplete="email"
        placeholder={placeholder}
        aria-label="Email ou WhatsApp"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit" disabled={status.kind === 'pending'}>
        {status.kind === 'pending' ? '…' : ctaLabel}
      </button>
      {status.kind === 'error' && <p role="alert">{status.message}</p>}
      {status.kind === 'success' && <p role="status">{successMessage}</p>}
    </form>
  );
}
```

Run `npm test -- src/components/WaitlistForm.test.tsx` → expected `Tests  4 passed (4)`. Then `npm test` → expected 4 files / 22 tests passed. Commit: `git add -A && git commit -m "refactor: single email-or-WhatsApp waitlist field"`.

### Task 4 — BrandMark and phone mockup with product-proof strings (TDD, 2 tests)

RED. Create `src/components/PhonePreview.test.tsx`:

```tsx
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PhonePreview } from './PhonePreview';

describe('PhonePreview', () => {
  it('shows the points list from the design screen', () => {
    render(<PhonePreview />);
    expect(screen.getByText('Point de Tokoin')).toBeInTheDocument();
    expect(screen.getByText('800 m · 24 membres')).toBeInTheDocument();
    expect(screen.getByText('Point de Bè-Kpota')).toBeInTheDocument();
  });

  it('shows the daily request and bottom navigation verbatim', () => {
    render(<PhonePreview />);
    expect(screen.getByText('Requête du jour · Matthieu 6:33')).toBeInTheDocument();
    expect(screen.getByText('Que ma famille cherche d\'abord le royaume de Dieu.')).toBeInTheDocument();
    expect(screen.getByText('Communautés')).toBeInTheDocument();
  });
});
```

Run `npm test -- src/components/PhonePreview.test.tsx` → expected failure: `Failed to resolve import "./PhonePreview"`.

GREEN. Create `src/components/BrandMark.tsx`:

```tsx
export function BrandMark({ light = false }: { light?: boolean }) {
  const color = light ? '#FFFFFF' : '#D62828';
  return (
    <svg width="28" height="28" viewBox="0 0 48 48" role="img" aria-label="Prayerpoint">
      <path
        d="M24 42C8 31 4 22 8 14C12 7 21 8 24 15C27 8 36 7 40 14C44 22 40 31 24 42Z"
        fill="none"
        stroke={color}
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <text
        x="24"
        y="29"
        textAnchor="middle"
        fontFamily="Poppins, sans-serif"
        fontWeight="700"
        fontSize="16"
        fill={color}
      >
        P
      </text>
    </svg>
  );
}
```

Create `src/components/PhonePreview.tsx`:

```tsx
function Pin() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 22C12 22 5 14.5 5 9.5A7 7 0 0 1 19 9.5C19 14.5 12 22 12 22Z"
        fill="#D62828"
      />
      <circle cx="12" cy="9.5" r="2.5" fill="#FFFFFF" />
    </svg>
  );
}

export function PhonePreview() {
  return (
    <div className="phone" aria-label="Aperçu de l'application">
      <div className="phone-header">
        <h3>Points</h3>
        <span className="phone-add" aria-hidden="true">+</span>
      </div>
      <div className="phone-search">Quartier ou ville</div>
      <div className="phone-filters"><span className="active">Carte</span><span>Liste</span><span>15 km</span></div>
      <div className="phone-map">
        <span className="phone-pin pin-one"><Pin /></span>
        <span className="phone-pin pin-two"><Pin /></span>
        <span className="phone-pin pin-three"><Pin /></span>
      </div>
      <div className="phone-daily">
        <div className="phone-daily-label">Requête du jour · Matthieu 6:33</div>
        <div>Que ma famille cherche d'abord le royaume de Dieu.</div>
        <button type="button">Je prie</button>
      </div>
      <div className="phone-point">
        <Pin />
        <div className="phone-point-text">
          <strong>Point de Tokoin</strong>
          <span>800 m · 24 membres</span>
        </div>
        <button type="button" className="phone-join">Rejoindre</button>
      </div>
      <div className="phone-point">
        <Pin />
        <div className="phone-point-text">
          <strong>Point de Bè-Kpota</strong>
          <span>2,4 km · 31 membres</span>
        </div>
        <span className="phone-member">Membre</span>
      </div>
      <nav className="phone-nav" aria-label="Navigation de l'application">
        <span className="active">Points</span><span>Communautés</span><span>Requêtes</span>
        <span>Prédications</span><span>Profil</span>
      </nav>
    </div>
  );
}
```

Run `npm test -- src/components/PhonePreview.test.tsx` → expected `Tests  2 passed (2)`. Commit: `git add -A && git commit -m "feat: add static phone preview from the design screen"`.

### Task 5 — Compose the new page (TDD, 4 tests)

RED. Create `src/App.test.tsx`:

```tsx
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('landing page', () => {
  it('renders the French hero with the accented word and single form', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Viens, prie ensemble.');
    expect(screen.getByText('LISTE D\'ATTENTE')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Email ou WhatsApp' })).toHaveAttribute(
      'placeholder',
      'ton email ou ton numéro WhatsApp',
    );
  });

  it('renders the three numbered facts from the Markdown file', () => {
    render(<App />);
    expect(document.querySelectorAll('.fact')).toHaveLength(3);
    expect(screen.getByText('0 €')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('renders the phone preview product proof', () => {
    render(<App />);
    expect(screen.getByText('Point de Tokoin')).toBeInTheDocument();
    expect(screen.getByText('Requête du jour · Matthieu 6:33')).toBeInTheDocument();
  });

  it('renders the three onboarding values verbatim', () => {
    render(<App />);
    expect(screen.getByText('Maintenir la flamme de la prière et de la Parole')).toBeInTheDocument();
    expect(screen.getByText('Témoigner de Christ dans ton entourage')).toBeInTheDocument();
    expect(screen.getByText('Créer en recevant ensemble des idées divines')).toBeInTheDocument();
  });
});
```

Run `npm test -- src/App.test.tsx` → expected failure: `FAIL` — current App has English `h1` "Prayerpoint", no `.fact` elements, no phone preview, no values.

GREEN. Replace `src/App.tsx` with:

```tsx
import raw from '../content/app-info.md?raw';
import { parseAppInfo } from './lib/appInfo';
import { BrandMark } from './components/BrandMark';
import { PhonePreview } from './components/PhonePreview';
import { WaitlistForm } from './components/WaitlistForm';
import './App.css';

const info = parseAppInfo(raw);
const copy = (key: string, fallback: string) => info.copy[key] ?? fallback;

export default function App() {
  return (
    <main className="page">
      <header className="topbar">
        <span className="brand"><BrandMark /> Prayerpoint</span>
        <span className="topbar-note">{copy('topbarNote', 'BIENTÔT SUR ANDROID ET iOS')}</span>
      </header>

      <section className="hero">
        <p className="eyebrow">{copy('eyebrow', "LISTE D'ATTENTE")}</p>
        <h1>
          {copy('headline', 'Viens, prie')} <span>{copy('headlineAccent', 'ensemble.')}</span>
        </h1>
        <p className="intro">{copy('intro', info.tagline)}</p>
        <WaitlistForm
          ctaLabel={info.ctaLabel}
          placeholder={copy('formPlaceholder', 'ton email ou ton numéro WhatsApp')}
          invalidMessage={copy('invalidMessage', 'Saisis un email ou un numéro WhatsApp valide.')}
          successMessage={copy('successMessage', 'Tu es sur la liste — on te prévient bientôt.')}
        />
      </section>

      <section className="facts" aria-label="En bref">
        {info.features.map((fact, index) => {
          const [value, ...rest] = fact.split(' — ');
          return (
            <div className="fact" key={index}>
              <strong>{value}</strong>
              <span>{rest.join(' — ')}</span>
            </div>
          );
        })}
      </section>

      <section className="preview">
        <p className="eyebrow dark">DANS L'APPLICATION</p>
        <h2>{copy('previewTitle', 'Un point de prière près de chez toi.')}</h2>
        <PhonePreview />
      </section>

      <section className="values" aria-label="Nos valeurs">
        {info.values.map((value) => (
          <article className="value" key={value.title}>
            <h3>{value.title}</h3>
            <p>{value.body}</p>
          </article>
        ))}
      </section>

      {info.about.length > 0 && (
        <section className="about" aria-label="À propos">
          <h2>À propos</h2>
          {info.about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </section>
      )}

      <footer className="footer">
        <BrandMark />
        <span>{copy('footerNote', info.tagline)}</span>
      </footer>
    </main>
  );
}
```

Replace `src/index.css` with design tokens:

```css
:root {
  --red: #D62828;
  --yellow: #FFD103;
  --cream: #FFF7F0;
  --border: #EADFD3;
  --ink: #1A1A1A;
  --muted: #6B6B6B;
  --white: #FFFFFF;
  font-family: Inter, system-ui, -apple-system, "Segoe UI", sans-serif;
  color: var(--ink);
  background: var(--cream);
}

* { box-sizing: border-box; }
body { margin: 0; }
h1, h2, h3, button { font-family: Poppins, Inter, system-ui, sans-serif; }
```

Replace `src/App.css` with:

```css
.page { overflow: hidden; }
.topbar { display:flex; justify-content:space-between; align-items:center; padding:1rem 1.5rem; background:var(--red); color:var(--white); }
.brand { display:flex; align-items:center; gap:.5rem; font-weight:700; }
.topbar-note { font-size:.72rem; letter-spacing:.12em; }

.hero { background:var(--red); color:var(--white); text-align:center; padding:4rem 1.25rem 5rem; }
.eyebrow { font-size:.75rem; letter-spacing:.2em; font-weight:600; margin:0 0 1rem; }
.eyebrow.dark { color:var(--red); }
.hero h1 { font-size:clamp(3rem,11vw,6.5rem); line-height:.95; margin:0 auto 1.5rem; max-width:16ch; letter-spacing:-.04em; }
.hero h1 span { color:var(--yellow); display:block; }
.intro { max-width:34rem; margin:0 auto 2rem; font-size:1.1rem; line-height:1.5; }

.waitlist { display:flex; flex-wrap:wrap; gap:.75rem; justify-content:center; max-width:34rem; margin:0 auto; }
.waitlist input { flex:1 1 16rem; min-height:3.4rem; padding:0 1.25rem; border:0; border-radius:999px; font:inherit; }
.waitlist button[type="submit"] { min-height:3.4rem; padding:0 1.75rem; border:0; border-radius:999px; background:var(--ink); color:var(--white); font-weight:600; cursor:pointer; }
.waitlist button:disabled { opacity:.6; cursor:wait; }
.waitlist [role="alert"], .waitlist [role="status"] { flex-basis:100%; margin:.25rem 0 0; }
.waitlist [role="alert"] { color:var(--yellow); }
.waitlist [role="status"] { color:var(--white); }
.sr-only { position:absolute; width:1px; height:1px; padding:0; margin:-1px; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }

.facts { display:grid; grid-template-columns:repeat(3,1fr); gap:1rem; padding:3rem 1.25rem; border-bottom:1px solid var(--border); }
.fact { text-align:center; }
.fact strong { display:block; color:var(--red); font-size:clamp(2rem,6vw,3.5rem); line-height:1; }
.fact span { display:block; margin-top:.75rem; color:var(--muted); font-size:.92rem; }

.preview { padding:4rem 1.25rem; text-align:center; }
.preview h2 { font-size:clamp(1.8rem,5vw,2.75rem); margin:0 0 2rem; }
.phone { width:min(100%,420px); margin:0 auto; background:var(--cream); border:1px solid var(--border); border-radius:28px; padding:1.25rem; text-align:left; box-shadow:0 18px 50px rgba(26,26,26,.12); }
.phone-header { display:flex; justify-content:space-between; align-items:center; }
.phone-header h3 { font-size:1.5rem; margin:0; }
.phone-add { width:36px; height:36px; border-radius:18px; background:var(--red); color:var(--white); display:flex; align-items:center; justify-content:center; font-size:1.4rem; }
.phone-search { margin-top:1rem; height:42px; padding:0 1rem; border-radius:999px; background:var(--white); border:1px solid var(--border); color:var(--muted); display:flex; align-items:center; }
.phone-filters { display:flex; gap:.5rem; margin:.75rem 0; }
.phone-filters span { padding:.35rem .75rem; border-radius:999px; background:var(--white); border:1px solid var(--border); font-size:.78rem; }
.phone-filters span.active { background:var(--red); color:var(--white); border-color:var(--red); }
.phone-map { position:relative; height:120px; border-radius:16px; background:#F4E7D8; overflow:hidden; }
.phone-pin { position:absolute; }
.pin-one { left:28%; top:30%; } .pin-two { left:55%; top:55%; } .pin-three { left:76%; top:22%; }
.phone-daily { margin-top:.75rem; padding:.75rem 1rem; border-radius:16px; background:#FBE9DE; font-size:.85rem; }
.phone-daily-label { color:#A61E1E; font-weight:600; font-size:.75rem; }
.phone-daily button { margin-top:.5rem; border:2px solid var(--red); background:var(--white); color:var(--red); border-radius:999px; padding:.3rem .75rem; font-weight:600; cursor:pointer; }
.phone-point { display:flex; align-items:center; gap:.75rem; margin-top:.6rem; padding:.7rem 1rem; border-radius:16px; background:var(--white); border:1px solid var(--border); }
.phone-point-text { flex:1; display:flex; flex-direction:column; font-size:.85rem; }
.phone-point-text span { color:var(--muted); font-size:.75rem; }
.phone-join { border:0; border-radius:999px; padding:.45rem .8rem; background:var(--red); color:var(--white); font-weight:600; cursor:pointer; }
.phone-member { border-radius:999px; padding:.25rem .6rem; background:#E3F1E4; color:#1F5C24; font-size:.72rem; }
.phone-nav { display:flex; justify-content:space-between; margin-top:1rem; padding-top:.75rem; border-top:1px solid var(--border); color:var(--muted); font-size:.65rem; }
.phone-nav .active { color:var(--red); font-weight:600; }

.values { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:1rem; padding:0 1.25rem 4rem; }
.value { background:var(--white); border:1px solid var(--border); border-radius:24px; padding:1.5rem; }
.value h3 { margin:0 0 .75rem; font-size:1.1rem; color:var(--red); }
.value p { margin:0; color:var(--muted); line-height:1.6; }
.about { max-width:44rem; margin:0 auto; padding:0 1.25rem 3rem; color:var(--muted); line-height:1.7; }
.about h2 { color:var(--ink); }
.footer { display:flex; align-items:center; justify-content:center; gap:.75rem; padding:2rem 1.25rem; background:var(--ink); color:var(--white); font-size:.85rem; }

@media (max-width:600px) {
  .facts { grid-template-columns:1fr; }
  .topbar-note { display:none; }
}
```

Run `npm test -- src/App.test.tsx` → expected `Tests  4 passed (4)`. Then `npm test` → expected `Test Files  6 passed (6)` / `Tests  28 passed (28)` (9 validation + 5 appInfo + 4 API + 4 form + 2 phone + 4 App). Commit: `git add -A && git commit -m "feat: redesign landing page from Prayerpoint design screens"`.

### Task 6 — Full verification and relaunch (no new tests)

Commands and exact expected markers:

```bash
npm test
# expected: Test Files  6 passed (6) | Tests  28 passed (28)

npm run build
# expected: "✓ built in ..." and exit 0; dist/ contains index.html + assets/*.css + assets/*.js

git status --short
# expected: empty
```

If the previously launched preview server is still running, stop it before relaunching (`process_manage(action='kill', session_id=<server id>)`); start the rebuilt site with `npm start` (serves `dist/` on `http://127.0.0.1:4173`). Verify:

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1:4173/
# expected: 200
curl -s http://127.0.0.1:4173/api/health
# expected: {"ok":true}
```

Browser DOM check (read-only) must report: hero `h1` = `Viens, prie ensemble.`, one input with placeholder `ton email ou ton numéro WhatsApp`, three `.fact` blocks, `Point de Tokoin`, and three value headings from `content/app-info.md`. If an external preview URL is needed, start a fresh Cloudflare quick tunnel to `http://127.0.0.1:4173` and re-check reachability; the old URL may be stale.

## Tests / validation summary

- 6 test files, 28 tests: `src/lib/validation.test.ts` (9), `src/lib/appInfo.test.ts` (5), `src/server/waitlist.test.ts` (4), `src/components/WaitlistForm.test.tsx` (4), `src/components/PhonePreview.test.tsx` (2), `src/App.test.tsx` (4).
- Each code task has a recorded RED run before GREEN, and a commit only after GREEN.
- Final gates: `npm test` 6 files / 28 tests green, `npm run build` exit 0, HTTP 200 on `/`, `{"ok":true}` on `/api/health`, browser DOM markers above.
- No test touches the real `data/waitlist.jsonl`; existing API tests use a temp file via `WAITLIST_FILE`.

## Risks, tradeoffs, and open questions

- **Exact words were skipped.** Default copy is the provisional French text in `content/app-info.md`, derived from the two design screens and Enjoy. If the user supplies their list, change only that file; all visible strings except the static phone-preview product strings and the section labels `DANS L'APPLICATION` / `À propos` come from it. Cost: a copy pass may be needed before publishing.
- **Enjoy concepts were skipped.** Default chosen: oversized one-colour hero with an accent word, pill eyebrow, short CTA, and three numbered facts. Risks if the user meant something else: wasted restyling; the page has no step-by-step strip, quiz, or animations.
- **One field instead of two modes.** Auto-detection is deterministic (email regex first, then phone normalization). Ambiguous input like `123@example.com` is treated as email; a bare `0612345678` is treated as WhatsApp and normalized with `+`. The API contract is unchanged; no data migration.
- **Static phone mockup.** Built from HTML/SVG rather than embedding the design exports, so it stays dependency-free and responsive. It cannot show live data; that is intentional for a waitlist page.
- **Design export HTML files remain untracked** (`inspiration/` was untracked when planning). Commit them only if the user wants the sources in git; the page does not import them.
- **Fonts.** Poppins/Inter are referenced by name without loading web fonts, matching the design exports' font stacks; on machines lacking them the page falls back to system sans. Adding `@font-face` is out of scope unless requested.
- **Accessibility/contrast.** Red-on-cream and yellow-on-red are used deliberately to match the screens; check contrast before treating this as a production brand site.
