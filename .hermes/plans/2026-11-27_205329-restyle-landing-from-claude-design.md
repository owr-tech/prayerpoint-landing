# Plan — Restyle Prayerpoint landing page to match the Claude Design artifact

## Goal

Replace the current landing page's layout and copy with the exact visual design in the "Prayerpoint — Design Phase 1" Claude Design artifact (frame "Page d'accueil · liste d'attente"), reusing this repo's existing React/Tailwind/shadcn components, content Markdown, validation helpers and waitlist API.

## Current context / assumptions

- **Design source.** The link in the request (`https://claude.ai/code/artifact/3e2d5479-36b5-4162-a0b4-866d35eb153a`) needs a Claude login and was retrieved from the user's open Chrome tab. The design is a **Claude Design canvas**, not a code artifact. I used its **Export → HTML** action; the downloaded zip was unpacked to `/home/samowr/.hermes/cache/scratch/design_export/Landing.dc.html`. The complete exported HTML is reproduced in **Appendix A** so this plan is self-contained (scratch files are pruned after 24h). The exported PDF matched the HTML, so the export is current as of 2026-11-27 20:24 UTC.
- **Target codebase.** The active workspace `/home/samowr/projects/prayerpoint-new` is **empty**; the only codebase with the components/conventions named in the request is `/home/samowr/projects/prayerpoint-landing`. **This plan targets `/home/samowr/projects/prayerpoint-landing`.** If the user actually wants a fresh project in `prayerpoint-new`, stop and confirm before executing.
- **Repo.** `cd /home/samowr/projects/prayerpoint-landing`. Clean git tree at plan time. React 19 + Vite 7 + TypeScript (strict) + Tailwind v4 + shadcn/base-nova UI primitives in `src/components/ui/` + lucide-react icons. Tests: Vitest + @testing-library (`npm test` → `6 passed / 30 passed` baseline). Alias `@` → `src`. No router.
- **Existing conventions to preserve:** page copy lives in `content/app-info.md` and is parsed by `src/lib/appInfo.ts` (frontmatter scalars + `##` sections); form validation lives in `src/lib/validation.ts`; submissions POST to `/api/waitlist` (Vite dev middleware and `server/index.ts` share `src/server/waitlist.ts`, JSONL storage in gitignored `data/waitlist.jsonl`). Do not change the API contract or add a new backend.
- **Design tokens (exact, from the export):** red `#D62828`, yellow `#FFC72C`, ink `#1A1A1A`, muted `#6B6B6B`, surface `#F5F5F5`, white `#FFFFFF`, hairline `#E3E3E3`. Fonts: Poppins (headings), Inter (body). Current `src/index.css` has `--yellow: #FFD103`, `--cream: #FFF7F0`, `--border: #EADFD3` and imports only Geist — these must be corrected.
- **Scope decision.** The chat also asked for a "Découvre les premiers écrans" section between features and the yellow band, but **that section is absent from the exported design frame and PDF**. The primary implementation below matches the export exactly. Adding that section is an explicit optional task (Task 6) — do not add it silently.

## Architecture / proposed approach

Keep the existing single-page `App` composition and content-driven copy: extend the Markdown parser with a `## Cards` section for the five feature cards, rewrite `WaitlistForm` to the design's two-mode tabbed card (still posting through the existing validation/API), and replace `App.tsx`'s sections with the design's header/hero/features/yellow band/closing form/footer. Correct the CSS tokens and load the two design fonts locally via `@fontsource`. Every change is covered by a failing test first (except pure CSS/font setup, verified by `npm run build`), with a commit after each task.

## Design reference (exact copy and layout — implement this)

Desktop frame is 1280 × 2360 px, white page, body font Inter, headings Poppins, ink `#1A1A1A`.

1. Header — 84 px tall, 80 px side padding, white. Left: red heart-with-P logo (`BrandMark`) + "Prayerpoint" (Poppins 700, 24 px). Right: red pill button, 48 px tall, 24 px radius, "Rejoindre la liste d'attente" (Poppins 600, 15 px).
2. Hero — red `#D62828`, 64 px vertical / 80 px horizontal padding, two columns `1fr / 480 px` with 64 px gap, vertically centred. Left: yellow pill "Bientôt sur Play Store et App Store" (14 px, radius 20); H1 Poppins 800, 56 px / 1.08: **"Ne prie plus seul. Retrouve ceux qui prient près de toi."**; paragraph 20 px / 1.55: "Prayerpoint te connecte à des points de prière autour de toi, à une communauté qui porte tes requêtes et à des frères et sœurs qui ont soif de Jésus comme toi."
3. Hero form — white card, radius 24, padding 32, gap 14, soft shadow. "Rejoins la liste d'attente" (Poppins 700, 26 px); "Sois prévenu dès que l'application est prête." (15 px muted). Segmented control on `#F5F5F5`, radius 26, 4 px padding: **WhatsApp active** (red pill, white text) / Email inactive. Label "Ton numéro WhatsApp" (13 px semibold muted); country-code input `+228` (96 px, semibold) + phone input placeholder "90 00 00 00" (56 px tall, radius 16, `#F5F5F5`). Submit pill "Je rejoins la liste" (56 px, radius 28, Poppins 600, 17 px). Fine print "Ton contact sert uniquement à t'annoncer le lancement." (13 px muted).
4. Features — 72 px vertical / 80 px horizontal padding; centred H2 Poppins 700 40 px "Une application pour prier ensemble"; five cards: first three in a 3-column grid (24 px gap), last two centred below (357 px wide, 24 px gap, −16 px top margin). Card: `#F5F5F5`, radius 20, padding 28, 56 px red circular icon well with white icon; title Poppins 600 21 px; body 16 px / 1.55 muted. Icons (in order): pin, heart, flame, group, lightbulb → lucide `MapPin, Heart, Flame, Users, Lightbulb`.
   - Trouve un point de prière :: Découvre les points de prière dans un rayon de 15 km autour de toi et rejoins la communauté du lieu.
   - Partage tes requêtes :: Soumets une requête pour toi ou pour un proche, en restant anonyme si tu le souhaites. Des versets t'accompagnent.
   - Grandis dans la foi :: Les prédicateurs de ton groupe partagent la Parole pour raviver la flamme de ta prière.
   - Témoigne de Christ :: Pars évangéliser avec d'autres croyants dans les écoles, les marchés, les hôpitaux et les lieux de travail.
   - Reçois des idées pour créer :: Reçois des idées divines pour créer des solutions qui résolvent les problèmes de ta génération.
5. Yellow band — `#FFC72C`, 64 px vertical / 80 px horizontal, centred: Poppins 800 56 px "Prier. Évangéliser. Créer."; 20 px line "Une communauté non confessionnelle qui cherche ensemble le royaume de Dieu et sa justice."
6. Closing section — `#F5F5F5`, 72 px vertical / 80 px horizontal, centred: H2 Poppins 700 40 px "Sois parmi les premiers"; 18 px muted "Laisse ton WhatsApp ou ton email pour être prévenu du lancement."; white form card 520 px wide, radius 24, padding 32 with segmented control **Email active**, label "Ton adresse email", input placeholder "prenom@email.com", same submit button.
7. Footer — 96 px tall, 80 px side padding, 1 px top border `#E3E3E3`; logo + "Prayerpoint" (18 px); right "© 2026 Prayerpoint · Bientôt sur Play Store et App Store" (14 px muted).

Responsive rule (design only specifies desktop): stack the two hero columns below `lg`, feature grid `1 → 2 → 3` columns, allow full-width form cards on small screens. Keep 80 px side padding at `sm` and above, 20 px on phones.

## Step-by-step tasks

Conventions for every task: work from `/home/samowr/projects/prayerpoint-landing`; run the *single* test file first and confirm it fails for the expected reason before editing implementation code; after implementation run the same command and expect exit 0; commit with the exact message given. If a command's expected output does not appear, stop and fix before moving on.

### Task 0 — Preflight (read-only, no commit)

```bash
cd /home/samowr/projects/prayerpoint-landing && git status --short && npm test
```
Expected: no git output; `Test Files  6 passed (6)`, `Tests  30 passed (30)`.

### Task 1 — Design tokens and fonts (no test file; build is the verification)

Files: `src/index.css`, `package.json` (via npm install).

```bash
cd /home/samowr/projects/prayerpoint-landing
npm install @fontsource/inter@^5 @fontsource/poppins@^5
```
Expected: install completes; `package.json` lists both packages.

Apply these exact replacements in `src/index.css`:

1. Replace the font import:
```css
@import "@fontsource-variable/geist";
```
with
```css
@import "@fontsource/inter/400.css";
@import "@fontsource/inter/500.css";
@import "@fontsource/inter/600.css";
@import "@fontsource/poppins/600.css";
@import "@fontsource/poppins/700.css";
@import "@fontsource/poppins/800.css";
```
2. In `:root`, replace `--yellow: #FFD103;` → `--yellow: #FFC72C;`, `--cream: #FFF7F0;` → `--cream: #F5F5F5;`, `--border: #EADFD3;` → `--border: #E3E3E3;`.
3. In `@theme inline`, replace `--font-heading: var(--font-sans);` and `--font-sans: 'Geist Variable', sans-serif;` with:
```css
  --font-heading: 'Poppins', sans-serif;
  --font-sans: 'Inter', sans-serif;
```

Verify and commit:
```bash
npm run build
git add package.json package-lock.json src/index.css && git commit -m "style: align design tokens and fonts with design artifact"
```
Expected: TypeScript check and `vite build` both succeed (`✓ built in ...s`); commit created. (The unused `@fontsource-variable/geist` dependency can stay; do not remove it — YAGNI.)

### Task 2 — Content model: `## Cards` section (TDD)

Files: `src/lib/appInfo.test.ts`, `src/lib/appInfo.ts`, `content/app-info.md`.

**2a. Failing test.** Append this test inside `describe('parseAppInfo', ...)` in `src/lib/appInfo.test.ts`:

```ts
  it('parses the five feature cards from ## Cards', () => {
    const raw = `## Cards
- Trouve un point de prière :: Découvre les points de prière dans un rayon de 15 km.
- Témoigne de Christ :: Pars évangéliser avec d'autres croyants.
`;
    expect(parseAppInfo(raw).cards).toEqual([
      { title: 'Trouve un point de prière', body: 'Découvre les points de prière dans un rayon de 15 km.' },
      { title: 'Témoigne de Christ', body: "Pars évangéliser avec d'autres croyants." },
    ]);
  });
```

```bash
npx vitest run src/lib/appInfo.test.ts
```
Expected: FAIL — `TypeError: Cannot read properties of undefined (reading 'cards')` / type error on `cards`.

**2b. Implement.** In `src/lib/appInfo.ts`, apply these targeted edits:

- In `interface AppInfo`, after `features: string[];`, add:
```ts
  cards: Array<{ title: string; body: string }>;
```
- Change `let section: 'features' | 'about' | 'values' | null = null;` to:
```ts
  let section: 'features' | 'about' | 'values' | 'cards' | null = null;
```
- Change the parser init line to:
```ts
  const result: AppInfo = { ...DEFAULTS, copy: {}, features: [], about: [], values: [], cards: [] };
```
- Replace the heading mapping block with:
```ts
      section = heading === 'features' ? 'features'
        : heading === 'about' ? 'about'
        : heading === 'valeurs' || heading === 'values' ? 'values'
        : heading === 'cards' ? 'cards'
        : null;
```
- After the `else if (section === 'values' ...)` branch (before the loop closes), add:
```ts
    } else if (section === 'cards' && trimmed.startsWith('- ')) {
      const item = trimmed.slice(2).trim();
      const separator = item.indexOf(' :: ');
      if (separator > 0) {
        result.cards.push({
          title: item.slice(0, separator).trim(),
          body: item.slice(separator + 4).trim(),
        });
      }
    }
```

**2c. Replace `content/app-info.md` entirely** with (this is the single source of all visible copy):

```markdown
---
title: Prayerpoint
tagline: Prier, Évangéliser, Créer
ctaLabel: Je rejoins la liste
topbarCta: Rejoindre la liste d'attente
storeNote: Bientôt sur Play Store et App Store
headline: Ne prie plus seul. Retrouve ceux qui prient près de toi.
intro: Prayerpoint te connecte à des points de prière autour de toi, à une communauté qui porte tes requêtes et à des frères et sœurs qui ont soif de Jésus comme toi.
featuresTitle: Une application pour prier ensemble
bandTitle: Prier. Évangéliser. Créer.
bandBody: Une communauté non confessionnelle qui cherche ensemble le royaume de Dieu et sa justice.
closingTitle: Sois parmi les premiers
closingBody: Laisse ton WhatsApp ou ton email pour être prévenu du lancement.
invalidMessage: Saisis un contact valide.
successMessage: Tu es sur la liste — on te prévient bientôt.
footerNote: © 2026 Prayerpoint · Bientôt sur Play Store et App Store
---

## Cards
- Trouve un point de prière :: Découvre les points de prière dans un rayon de 15 km autour de toi et rejoins la communauté du lieu.
- Partage tes requêtes :: Soumets une requête pour toi ou pour un proche, en restant anonyme si tu le souhaites. Des versets t'accompagnent.
- Grandis dans la foi :: Les prédicateurs de ton groupe partagent la Parole pour raviver la flamme de ta prière.
- Témoigne de Christ :: Pars évangéliser avec d'autres croyants dans les écoles, les marchés, les hôpitaux et les lieux de travail.
- Reçois des idées pour créer :: Reçois des idées divines pour créer des solutions qui résolvent les problèmes de ta génération.
```

```bash
npx vitest run src/lib/appInfo.test.ts
git add src/lib/appInfo.ts src/lib/appInfo.test.ts content/app-info.md && git commit -m "feat: parse design feature cards from content markdown"
```
Expected: `Test Files 1 passed (1)`, `Tests 7 passed (7)`; commit created. The old `## Features`, `## Valeurs`, `## About` sections no longer exist in the content file, but the parser still supports them and its unit tests keep passing.

### Task 3 — Rebuild WaitlistForm with WhatsApp/Email tabs (TDD)

Files: `src/components/WaitlistForm.test.tsx`, `src/components/WaitlistForm.tsx`. No backend change: the POST body stays `{ type, value }` and `src/lib/validation.ts` stays untouched (it already normalises `+228 90 12 34 56` → `+228****3456`).

**3a. Failing test.** Replace `src/components/WaitlistForm.test.tsx` entirely with:

```tsx
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WaitlistForm } from './WaitlistForm';

const props = {
  invalidMessage: 'Saisis un contact valide.',
  successMessage: 'Tu es sur la liste — on te prévient bientôt.',
};

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  fetchMock = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal('fetch', fetchMock);
});

describe('WaitlistForm', () => {
  it('defaults to WhatsApp with a country-code field and a phone field', () => {
    render(<WaitlistForm {...props} />);
    expect(screen.getByRole('button', { name: 'WhatsApp' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('textbox', { name: 'Indicatif' })).toHaveValue('+228');
    expect(screen.getByRole('textbox', { name: 'Ton numéro WhatsApp' })).toHaveAttribute('placeholder', '90 00 00 00');
    expect(screen.queryByRole('textbox', { name: 'Ton adresse email' })).not.toBeInTheDocument();
  });

  it('posts a combined and normalised WhatsApp number', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm {...props} />);
    await user.type(screen.getByRole('textbox', { name: 'Ton numéro WhatsApp' }), '90 12 34 56');
    await user.click(screen.getByRole('button', { name: 'Je rejoins la liste' }));
    expect(await screen.findByRole('status')).toHaveTextContent(props.successMessage);
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/waitlist',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ type: 'whatsapp', value: '+22890123456' }),
        // note: tool output redacts phone digits; use the real normalized digits, not a masked literal
      }),
    );
  });

  it('switches to Email and posts a normalised address', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm {...props} initialMode="email" />);
    expect(screen.getByRole('button', { name: 'Email' })).toHaveAttribute('aria-pressed', 'true');
    await user.type(screen.getByRole('textbox', { name: 'Ton adresse email' }), 'User@Example.com');
    await user.click(screen.getByRole('button', { name: 'Je rejoins la liste' }));
    expect(await screen.findByRole('status')).toHaveTextContent(props.successMessage);
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/waitlist',
      expect.objectContaining({
        body: JSON.stringify({ type: 'email', value: 'user@example.com' }),
      }),
    );
  });

  it('shows an error and skips the request for an empty phone number', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm {...props} />);
    await user.click(screen.getByRole('button', { name: 'Je rejoins la liste' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(props.invalidMessage);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('renders the design heading and fine print only when showHeading is set', () => {
    const { rerender } = render(<WaitlistForm {...props} showHeading />);
    expect(screen.getByRole('heading', { name: 'Rejoins la liste d’attente' })).toBeInTheDocument();
    expect(screen.getByText("Ton contact sert uniquement à t'annoncer le lancement.")).toBeInTheDocument();
    rerender(<WaitlistForm {...props} />);
    expect(screen.queryByRole('heading', { name: 'Rejoins la liste d’attente' })).not.toBeInTheDocument();
  });
});
```

```bash
npx vitest run src/components/WaitlistForm.test.tsx
```
Expected: FAIL — "Unable to find an accessible element with the role button and name WhatsApp" plus TS prop errors.

**3b. Implement.** Replace `src/components/WaitlistForm.tsx` entirely with:

```tsx
import { useState, type FormEvent } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';
import { detectWaitlistType, validateWaitlistEntry, type WaitlistType } from '../lib/validation';

type Status =
  | { kind: 'idle' }
  | { kind: 'pending' }
  | { kind: 'success' }
  | { kind: 'error'; message: string };

interface WaitlistFormProps {
  initialMode?: WaitlistType;
  showHeading?: boolean;
  invalidMessage: string;
  successMessage: string;
}

function ModeButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'h-11 flex-1 rounded-full text-[15px] font-semibold',
        active
          ? 'bg-primary text-primary-foreground hover:bg-primary'
          : 'bg-transparent text-muted-foreground hover:bg-transparent',
      )}
    >
      {label}
    </Button>
  );
}

export function WaitlistForm({
  initialMode = 'whatsapp',
  showHeading = false,
  invalidMessage,
  successMessage,
}: WaitlistFormProps) {
  const [mode, setMode] = useState<WaitlistType>(initialMode);
  const [code, setCode] = useState('+228');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = mode === 'email' ? email.trim() : `${code.trim()}${phone.trim()}`;
    const detected = detectWaitlistType(value);
    const result = detected === mode
      ? validateWaitlistEntry({ type: mode, value })
      : { ok: false as const, error: invalidMessage };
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
      setPhone('');
      setEmail('');
      setStatus({ kind: 'success' });
    } catch {
      setStatus({ kind: 'error', message: invalidMessage });
    }
  }

  return (
    <form className="flex w-full flex-col gap-4" onSubmit={handleSubmit} noValidate>
      {showHeading && (
        <div className="flex flex-col gap-2">
          <h2 className="font-heading text-[26px] font-bold">Rejoins la liste d’attente</h2>
          <p className="text-[15px] text-muted-foreground">Sois prévenu dès que l’application est prête.</p>
        </div>
      )}

      <div className="flex rounded-[26px] bg-muted p-1">
        <ModeButton label="WhatsApp" active={mode === 'whatsapp'} onClick={() => { setMode('whatsapp'); setStatus({ kind: 'idle' }); }} />
        <ModeButton label="Email" active={mode === 'email'} onClick={() => { setMode('email'); setStatus({ kind: 'idle' }); }} />
      </div>

      {mode === 'whatsapp' ? (
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="waitlist-phone" className="text-[13px] font-semibold text-muted-foreground">
              Ton numéro WhatsApp
            </FieldLabel>
            <span className="flex gap-2.5">
              <Input
                id="waitlist-code"
                aria-label="Indicatif"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                className="h-14 w-24 rounded-2xl bg-muted px-[18px] text-base font-semibold"
              />
              <Input
                id="waitlist-phone"
                type="tel"
                placeholder="90 00 00 00"
                aria-label="Ton numéro WhatsApp"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="h-14 flex-1 rounded-2xl bg-muted px-[18px] text-base"
              />
            </span>
          </Field>
        </FieldGroup>
      ) : (
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="waitlist-email" className="text-[13px] font-semibold text-muted-foreground">
              Ton adresse email
            </FieldLabel>
            <Input
              id="waitlist-email"
              type="email"
              placeholder="prenom@email.com"
              aria-label="Ton adresse email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-14 rounded-2xl bg-muted px-[18px] text-base"
            />
          </Field>
        </FieldGroup>
      )}

      <Button
        type="submit"
        className="h-14 rounded-full font-heading text-[17px] font-semibold"
        disabled={status.kind === 'pending'}
      >
        {status.kind === 'pending' && <Spinner data-icon="inline-start" />}
        {status.kind === 'pending' ? '…' : 'Je rejoins la liste'}
      </Button>

      {status.kind === 'error' && <FieldError>{status.message}</FieldError>}
      {status.kind === 'success' && (
        <Alert role="status" className="border-secondary bg-secondary text-secondary-foreground">
          <AlertDescription>{successMessage}</AlertDescription>
        </Alert>
      )}
      {showHeading && (
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          Ton contact sert uniquement à t’annoncer le lancement.
        </p>
      )}
    </form>
  );
}
```

```bash
npx vitest run src/components/WaitlistForm.test.tsx
git add src/components/WaitlistForm.tsx src/components/WaitlistForm.test.tsx && git commit -m "feat: rebuild waitlist form with design tabs and dual fields"
```
Expected: `Test Files 1 passed (1)`, `Tests 5 passed (5)`; commit created.

### Task 4 — Replace the page composition in App.tsx (TDD)

Files: `src/App.test.tsx`, `src/App.tsx`. `src/components/PhonePreview.tsx` and its test stay on disk (unused by the new page) — do not delete them, that would break an unrelated passing test.

**4a. Failing test.** Replace `src/App.test.tsx` entirely with:

```tsx
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('landing page from the Claude Design frame', () => {
  it('renders the header and the red hero copy verbatim', () => {
    render(<App />);
    expect(screen.getByRole('banner')).toHaveTextContent('Prayerpoint');
    expect(screen.getByRole('button', { name: "Rejoindre la liste d'attente" })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Ne prie plus seul. Retrouve ceux qui prient près de toi.',
    );
    expect(screen.getAllByText('Bientôt sur Play Store et App Store').length).toBeGreaterThan(0);
    expect(screen.getByText(/Prayerpoint te connecte à des points de prière autour de toi/)).toBeInTheDocument();
  });

  it('renders two waitlist cards with different default modes', () => {
    render(<App />);
    expect(screen.getAllByRole('button', { name: 'Je rejoins la liste' })).toHaveLength(2);
    expect(screen.getAllByRole('button', { name: 'WhatsApp' })[0]).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('button', { name: 'Email' })[1]).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('heading', { name: 'Rejoins la liste d’attente' })).toBeInTheDocument();
  });

  it('renders the five feature cards from the markdown', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Une application pour prier ensemble' })).toBeInTheDocument();
    const cards = document.querySelectorAll('.feature-card');
    expect(cards).toHaveLength(5);
    expect(cards[0]).toHaveTextContent('Trouve un point de prière');
    expect(cards[4]).toHaveTextContent('Reçois des idées pour créer');
    expect(cards[4]).toHaveTextContent('Reçois des idées divines pour créer des solutions');
  });

  it('renders the yellow band and the footer', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Prier. Évangéliser. Créer.' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Sois parmi les premiers' })).toBeInTheDocument();
    expect(screen.getByText(/Une communauté non confessionnelle/)).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toHaveTextContent('© 2026 Prayerpoint');
    expect(document.body.textContent).not.toMatch(/€|prix|argent/i);
  });
});
```

```bash
npx vitest run src/App.test.tsx
```
Expected: FAIL — H1 is "Viens, prions ensemble." instead of the new headline; two submit buttons not found.

**4b. Implement.** Replace `src/App.tsx` entirely with:

```tsx
import raw from '../content/app-info.md?raw';
import { Flame, Heart, Lightbulb, MapPin, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { BrandMark } from './components/BrandMark';
import { WaitlistForm } from './components/WaitlistForm';
import { parseAppInfo } from './lib/appInfo';
import './App.css';

const info = parseAppInfo(raw);
const copy = (key: string, fallback: string) => info.copy[key] ?? fallback;
const FEATURE_ICONS = [MapPin, Heart, Flame, Users, Lightbulb];

export default function App() {
  const invalidMessage = copy('invalidMessage', 'Saisis un contact valide.');
  const successMessage = copy('successMessage', 'Tu es sur la liste — on te prévient bientôt.');

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="flex h-[84px] items-center justify-between gap-4 px-5 sm:px-20">
        <span className="flex items-center gap-2.5">
          <BrandMark />
          <span className="font-heading text-2xl font-bold">Prayerpoint</span>
        </span>
        <Button
          type="button"
          className="h-12 rounded-full px-6 font-heading text-[15px] font-semibold"
          onClick={() => document.getElementById('waitlist')?.scrollIntoView?.({ behavior: 'smooth' })}
        >
          {copy('topbarCta', "Rejoindre la liste d'attente")}
        </Button>
      </header>

      <section className="bg-primary px-5 py-16 text-primary-foreground sm:px-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 lg:grid-cols-[1fr_480px]">
          <div className="flex flex-col gap-6">
            <span className="self-start rounded-[20px] bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground">
              {copy('storeNote', 'Bientôt sur Play Store et App Store')}
            </span>
            <h1 className="font-heading text-[40px] font-extrabold leading-[1.08] text-balance sm:text-[56px]">
              {copy('headline', 'Ne prie plus seul. Retrouve ceux qui prient près de toi.')}
            </h1>
            <p className="text-lg leading-relaxed text-balance sm:text-xl">
              {copy('intro', 'Prayerpoint te connecte à des points de prière autour de toi.')}
            </p>
          </div>
          <div id="waitlist" className="rounded-3xl bg-card p-8 text-card-foreground shadow-2xl">
            <WaitlistForm showHeading initialMode="whatsapp" invalidMessage={invalidMessage} successMessage={successMessage} />
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-20 sm:py-[72px]" aria-label="Fonctionnalités">
        <div className="mx-auto max-w-[1120px]">
          <h2 className="text-center font-heading text-[32px] font-bold sm:text-[40px]">
            {copy('featuresTitle', 'Une application pour prier ensemble')}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {info.cards.map((card, index) => {
              const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
              return (
                <article key={card.title} className="feature-card flex flex-col gap-3.5 rounded-[20px] bg-muted p-7">
                  <span className="flex size-14 items-center justify-center rounded-full bg-primary text-white">
                    <Icon className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-1 font-heading text-[21px] font-semibold">{card.title}</h3>
                  <p className="text-base leading-relaxed text-muted-foreground">{card.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="flex flex-col items-center gap-3 bg-secondary px-5 py-16 text-center text-secondary-foreground sm:px-20">
        <h2 className="font-heading text-[40px] font-extrabold sm:text-[56px]">
          {copy('bandTitle', 'Prier. Évangéliser. Créer.')}
        </h2>
        <p className="text-lg sm:text-xl">{copy('bandBody', 'Une communauté non confessionnelle.')}</p>
      </section>

      <section className="bg-muted px-5 py-16 text-center sm:px-20 sm:py-[72px]">
        <h2 className="font-heading text-[32px] font-bold sm:text-[40px]">
          {copy('closingTitle', 'Sois parmi les premiers')}
        </h2>
        <p className="mt-3 text-lg text-muted-foreground">
          {copy('closingBody', 'Laisse ton WhatsApp ou ton email pour être prévenu du lancement.')}
        </p>
        <div className="mx-auto mt-5 w-full max-w-[520px] rounded-3xl bg-card p-8 text-left text-card-foreground shadow-sm">
          <WaitlistForm initialMode="email" invalidMessage={invalidMessage} successMessage={successMessage} />
        </div>
      </section>

      <footer className="flex h-24 flex-wrap items-center justify-between gap-4 border-t border-border px-5 sm:px-20">
        <span className="flex items-center gap-2.5">
          <BrandMark />
          <span className="font-heading text-lg font-bold">Prayerpoint</span>
        </span>
        <span className="text-sm text-muted-foreground">
          {copy('footerNote', '© 2026 Prayerpoint · Bientôt sur Play Store et App Store')}
        </span>
      </footer>
    </main>
  );
}
```

```bash
npx vitest run src/App.test.tsx
git add src/App.tsx src/App.test.tsx && git commit -m "feat: compose landing page from design frame sections"
```
Expected: `Test Files 1 passed (1)`, `Tests 4 passed (4)`; commit created.

### Task 5 — Full validation (TDD suite green + build + visual)

```bash
cd /home/samowr/projects/prayerpoint-landing
npm test
npm run build
npm run dev
```
Expected: `Test Files 6 passed (6)`, `Tests 31 passed (31)` (baseline 30; parser +1, WaitlistForm +1, App test rewritten 5→4 = −1); `npm run build` ends with `✓ built in ...s`; `npm run dev` prints `Local: http://127.0.0.1:5173/`.

Visual check: open `http://127.0.0.1:5173/` in a browser at 1280 px viewport and compare against Appendix A / the exported PDF at `/home/samowr/Downloads/Page d'accueil · liste d'attente (2).pdf`. Checklist: white header with red logo; red hero with yellow pill and white form card; five grey cards (3 + 2); full-width yellow band; grey closing section with white centred form; 96 px footer. Check the two form toggles: first form starts on WhatsApp with `+228`, second starts on Email. If a check fails, fix before the final commit.

```bash
git status --short
```
Expected: clean working tree (all changes committed in Tasks 1–4). If only docs/notes changed, commit them with `git commit -am "chore: final design alignment notes"` — do not leave uncommitted files.

### Task 6 — OPTIONAL: "Découvre les premiers écrans" section (confirm before doing)

RESOLVED — the design file was later updated and the section is now part of the landing frame (height 1280 × 3420). Re-exported the full design (`Prayerpoint — Design Phase 1 (1).html`, 2026-11-27 21:17), extracted the landing frame from the `__bundler/manifest` (gzip + base64) and implemented the section **exactly** as designed: background `#FFF1BF`, padding 72/80, heading "Découvre les premiers écrans", subtitle "Trouve un point de prière, rejoins ta communauté et partage tes requêtes.", three scaled 390×844 phone screens (0.62 / 0.8 / 0.62) in dark frames with the centre one enlarged and ringed `#FFC72C`, and the design's exact captions, details and screen copy. Replaced the earlier invented mockups. Added `src/components/AppScreens.tsx` + tests, inserted `<AppScreens />` between features and the yellow band, and committed `d34a991 feat: render app screens section exactly as in Claude Design`. Also replaced lucide feature icons with the design's exact SVGs (`0ca6b5f`). Final suite: 7 files / 35 tests green, build green.

## Tests / validation summary

- Per-task TDD commands and expected outputs are inline above. The only non-TDD task is Task 1 (CSS/fonts), verified by `npm run build`.
- Final gate: `npm test` → all 6 files green; `npm run build` → green; browser check at 1280 px against the exported design.
- Git: one commit per task, messages specified verbatim; never commit `data/waitlist.jsonl` (gitignored) or downloaded design assets.

## Risks, tradeoffs, and open questions

1. **Wrong repo.** `prayerpoint-new` is empty; the plan targets `prayerpoint-landing`. Confirm with the user before executing if they intended a fresh project.
2. **Design changed mid-build.** The first export lacked the app-screens section; a later export showed the landing frame had grown to 3420 px with the section included. The implementation was corrected to match the current design, not the stale first export.
3. **Fonts.** `@fontsource/inter` and `@fontsource/poppins` become new dependencies; this matches the repo's local-font convention but adds bundle size. Google Fonts `<link>` was the alternative (runtime network dependency).
4. **Design fidelity vs. mobile.** The design only specifies a 1280 px desktop frame. Responsive stacking is an implementation decision; screenshot verification should be at 1280 px first, then a quick 390 px sanity check.
5. **Button behaviour.** The design has no interaction spec for the header CTA; this plan makes it smooth-scroll to the hero form. No navigation/router added (YAGNI).
6. **Duplicate submissions.** Two forms share `/api/waitlist`; the server already dedupes by normalised value, so no backend change is needed.
7. **Old content sections.** `## Features`, `## Valeurs`, `## About` are removed from `content/app-info.md`; `PhonePreview.tsx` remains in the repo but is no longer rendered. If the user still wants the long "PRAYER POINT" about copy, that is a separate, explicit decision — do not reintroduce it into this design.

## Appendix A — exported design HTML (source of truth)

Downloaded via Claude Design → Export → HTML, unpacked from `Page d'accueil · liste d'attente-html (2).zip`. `support.js` and `vendor/*.js` are runtime helpers for the standalone export and are not needed for implementation.

```html
<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Page d'accueil</title><script src="./vendor/react.js"></script>
<script src="./vendor/react-dom.js"></script>
<script src="./support.js"></script></head><body><x-dc><helmet><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Poppins:wght@600;700;800&amp;display=swap"><style>body{margin:0}</style></helmet>
<div style="width:1280px;height:2360px;box-sizing:border-box;position:relative;overflow:hidden;font-family:Inter,sans-serif;color:#1A1A1A;background:#fff">
<header style="height:84px;padding:0 80px;display:flex;align-items:center;justify-content:space-between"><div style="display:flex;align-items:center;gap:10px"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" role="img" aria-label="Logo Prayerpoint" style="color:#D62828"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path><text x="12" y="14.3" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="10.5" fill="currentColor">P</text></svg><span style="font:700 24px Poppins,sans-serif">Prayerpoint</span></div><button style="height:48px;padding:0 24px;border:0;border-radius:24px;background:#D62828;color:#fff;font:600 15px Poppins,sans-serif">Rejoindre la liste d'attente</button></header>
<section style="height:598px;box-sizing:border-box;background:#D62828;color:#fff;padding:64px 80px;display:grid;grid-template-columns:1fr 480px;gap:64px;align-items:center">
<div style="display:flex;flex-direction:column;gap:22px"><span style="align-self:flex-start;background:#FFC72C;color:#1A1A1A;border-radius:20px;padding:8px 16px;font:600 14px Inter,sans-serif">Bientôt sur Play Store et App Store</span>
<h1 style="margin:0;font:800 56px/1.08 Poppins,sans-serif">Ne prie plus seul. Retrouve ceux qui prient près de toi.</h1>
<p style="margin:0;font-size:20px;line-height:1.55">Prayerpoint te connecte à des points de prière autour de toi, à une communauté qui porte tes requêtes et à des frères et sœurs qui ont soif de Jésus comme toi.</p></div>
<form style="background:#fff;color:#1A1A1A;border-radius:24px;padding:32px;display:flex;flex-direction:column;gap:14px;box-shadow:0 12px 32px rgba(0,0,0,.2)">
<h2 style="margin:0;font:700 26px Poppins,sans-serif">Rejoins la liste d'attente</h2><p style="margin:0;font-size:15px;color:#6B6B6B">Sois prévenu dès que l'application est prête.</p>
<div style="display:flex;background:#F5F5F5;border-radius:26px;padding:4px"><button type="button" aria-pressed="true" style="flex:1;height:44px;border:0;border-radius:22px;background:#D62828;color:#fff;font:600 15px Inter,sans-serif">WhatsApp</button><button type="button" aria-pressed="false" style="flex:1;height:44px;border:0;border-radius:22px;background:none;color:#6B6B6B;font:600 15px Inter,sans-serif">Email</button></div>
<label style="display:flex;flex-direction:column;gap:6px;font:600 13px Inter,sans-serif;color:#6B6B6B">Ton numéro WhatsApp<span style="display:flex;gap:10px"><input value="+228" aria-label="Indicatif" style="height:56px;border:0;border-radius:16px;background:#F5F5F5;padding:0 18px;font:400 16px Inter,sans-serif;box-sizing:border-box;width:96px;font-weight:600"><input type="tel" placeholder="90 00 00 00" style="height:56px;border:0;border-radius:16px;background:#F5F5F5;padding:0 18px;font:400 16px Inter,sans-serif;box-sizing:border-box;flex:1"></span></label>
<button type="submit" style="height:56px;border:0;border-radius:28px;background:#D62828;color:#fff;font:600 17px Poppins,sans-serif">Je rejoins la liste</button>
<p style="margin:0;font-size:13px;line-height:1.45;color:#6B6B6B">Ton contact sert uniquement à t'annoncer le lancement.</p></form></section>
<section style="height:800px;box-sizing:border-box;padding:72px 80px;display:flex;flex-direction:column;gap:40px"><h2 style="margin:0;text-align:center;font:700 40px Poppins,sans-serif">Une application pour prier ensemble</h2>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px"><div style="background:#F5F5F5;border-radius:20px;padding:28px;display:flex;flex-direction:column;gap:14px"><span style="width:56px;height:56px;border-radius:50%;background:#D62828;display:flex;align-items:center;justify-content:center"><svg width="28" height="28" viewBox="0 0 24 24" role="img" aria-label="Lieu"><path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7zm0 9.500a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5z" fill="#fff"></path></svg></span><h3 style="margin:6px 0 0;font:600 21px Poppins,sans-serif">Trouve un point de prière</h3><p style="margin:0;font-size:16px;line-height:1.55;color:#6B6B6B">Découvre les points de prière dans un rayon de 15 km autour de toi et rejoins la communauté du lieu.</p></div><div style="background:#F5F5F5;border-radius:20px;padding:28px;display:flex;flex-direction:column;gap:14px"><span style="width:56px;height:56px;border-radius:50%;background:#D62828;display:flex;align-items:center;justify-content:center"><svg width="28" height="28" viewBox="0 0 24 24" role="img" aria-label="Cœur"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#fff"></path></svg></span><h3 style="margin:6px 0 0;font:600 21px Poppins,sans-serif">Partage tes requêtes</h3><p style="margin:0;font-size:16px;line-height:1.55;color:#6B6B6B">Soumets une requête pour toi ou pour un proche, en restant anonyme si tu le souhaites. Des versets t'accompagnent.</p></div><div style="background:#F5F5F5;border-radius:20px;padding:28px;display:flex;flex-direction:column;gap:14px"><span style="width:56px;height:56px;border-radius:50%;background:#D62828;display:flex;align-items:center;justify-content:center"><svg width="28" height="28" viewBox="0 0 24 24" role="img" aria-label="Flamme"><path d="M12 2c.8 4 5 6 5 12 0 4-2.500 7-5 8-2.500-1-5-4-5-8 0-2.500 1.500-4 2.500-5.500.4 1.500 1 2.500 2 2.500C11 8 11 5 12 2z" fill="#fff"></path></svg></span><h3 style="margin:6px 0 0;font:600 21px Poppins,sans-serif">Grandis dans la foi</h3><p style="margin:0;font-size:16px;line-height:1.55;color:#6B6B6B">Les prédicateurs de ton groupe partagent la Parole pour raviver la flamme de ta prière.</p></div></div>
<div style="display:flex;justify-content:center;gap:24px;margin-top:-16px"><div style="width:357px;box-sizing:border-box;background:#F5F5F5;border-radius:20px;padding:28px;display:flex;flex-direction:column;gap:14px"><span style="width:56px;height:56px;border-radius:50%;background:#D62828;display:flex;align-items:center;justify-content:center"><svg width="28" height="28" viewBox="0 0 24 24" role="img" aria-label="Groupe"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="#fff"></path></svg></span><h3 style="margin:6px 0 0;font:600 21px Poppins,sans-serif">Témoigne de Christ</h3><p style="margin:0;font-size:16px;line-height:1.55;color:#6B6B6B">Pars évangéliser avec d'autres croyants dans les écoles, les marchés, les hôpitaux et les lieux de travail.</p></div><div style="width:357px;box-sizing:border-box;background:#F5F5F5;border-radius:20px;padding:28px;display:flex;flex-direction:column;gap:14px"><span style="width:56px;height:56px;border-radius:50%;background:#D62828;display:flex;align-items:center;justify-content:center"><svg width="28" height="28" viewBox="0 0 24 24" role="img" aria-label="Idée"><path d="M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z" fill="#fff"></path></svg></span><h3 style="margin:6px 0 0;font:600 21px Poppins,sans-serif">Reçois des idées pour créer</h3><p style="margin:0;font-size:16px;line-height:1.55;color:#6B6B6B">Reçois des idées divines pour créer des solutions qui résolvent les problèmes de ta génération.</p></div></div></section>
<section style="height:256px;box-sizing:border-box;background:#FFC72C;padding:64px 80px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center"><h2 style="margin:0;font:800 56px Poppins,sans-serif">Prier. Évangéliser. Créer.</h2><p style="margin:0;font-size:20px;color:#1A1A1A">Une communauté non confessionnelle qui cherche ensemble le royaume de Dieu et sa justice.</p></section>
<section style="height:524px;box-sizing:border-box;background:#F5F5F5;padding:72px 80px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center"><h2 style="margin:0;font:700 40px Poppins,sans-serif">Sois parmi les premiers</h2><p style="margin:0 0 20px;font-size:18px;color:#6B6B6B">Laisse ton WhatsApp ou ton email pour être prévenu du lancement.</p>
<form style="width:520px;box-sizing:border-box;background:#fff;border-radius:24px;padding:32px;display:flex;flex-direction:column;gap:14px;text-align:left">
<div style="display:flex;background:#F5F5F5;border-radius:26px;padding:4px"><button type="button" aria-pressed="false" style="flex:1;height:44px;border:0;border-radius:22px;background:none;color:#6B6B6B;font:600 15px Inter,sans-serif">WhatsApp</button><button type="button" aria-pressed="true" style="flex:1;height:44px;border:0;border-radius:22px;background:#D62828;color:#fff;font:600 15px Inter,sans-serif">Email</button></div>
<label style="display:flex;flex-direction:column;gap:6px;font:600 13px Inter,sans-serif;color:#6B6B6B">Ton adresse email<input type="email" placeholder="prenom@email.com" style="height:56px;border:0;border-radius:16px;background:#F5F5F5;padding:0 18px;font:400 16px Inter,sans-serif;box-sizing:border-box"></label>
<button type="submit" style="height:56px;border:0;border-radius:28px;background:#D62828;color:#fff;font:600 17px Poppins,sans-serif">Je rejoins la liste</button></form></section>
<footer style="height:96px;padding:0 80px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid #E3E3E3"><div style="display:flex;align-items:center;gap:10px"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" role="img" aria-label="Logo Prayerpoint" style="color:#D62828"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"></path><text x="12" y="14.3" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="10.5" fill="currentColor">P</text></svg><span style="font:700 18px Poppins,sans-serif">Prayerpoint</span></div><span style="font-size:14px;color:#6B6B6B">© 2026 Prayerpoint · Bientôt sur Play Store et App Store</span></footer>
</div></x-dc><script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1280,"height":2360}}'>class Component extends DCLogic{renderVals(){return {};}}</script></body></html>
```
