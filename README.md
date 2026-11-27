# Prayerpoint landing page

- `npm run dev` — local site + API at http://127.0.0.1:5173
- `npm test` — Vitest suite
- `npm run build` — production bundle in `dist/`
- `npm start` — serve `dist/` + API at http://127.0.0.1:4173

Edit `content/app-info.md` to change the headline, tagline, CTA label, features, and About text. Waitlist signups are appended to `data/waitlist.jsonl` (gitignored); set `WAITLIST_FILE` to change the path. Internal product/design notes live in `docs/app-brief.md` and are not published.

Analytics: copy `.env.example` to `.env.local` and set `VITE_PUBLIC_POSTHOG_KEY` to the public project token to enable pageviews and waitlist interaction events. Leave it empty to disable analytics entirely. EU Cloud is the default host; override `VITE_PUBLIC_POSTHOG_HOST` for US Cloud or self-hosting. No form values, emails or phone numbers are sent to PostHog.
