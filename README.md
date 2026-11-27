# Prayerpoint landing page

- `npm run dev` — local site + API at http://127.0.0.1:5173
- `npm test` — Vitest suite
- `npm run build` — production bundle in `dist/`
- `npm start` — serve `dist/` + API at http://127.0.0.1:4173

Edit `content/app-info.md` to change the headline, tagline, CTA label, features, and About text. Waitlist signups are appended to `data/waitlist.jsonl` (gitignored); set `WAITLIST_FILE` to change the path. Internal product/design notes live in `docs/app-brief.md` and are not published.
