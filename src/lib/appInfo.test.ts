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
- 15 km — Des points près de chez toi.
- 3 — Un lieu, une heure, une communauté.

## Valeurs
- Maintenir la flamme :: Reste fidèle chaque jour.
- Témoigner de Christ :: Laisse l'amour couler.

## About
# PRAYER POINT

Prayerpoint est en cours de développement.

### Une génération en prière.

**Avec Prayer Point :**

- Entretiens ta flamme spirituelle.
- Rencontre des jeunes.

La foi en Christ • La sainteté.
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
    expect(parseAppInfo(RAW).features).toEqual(['15 km — Des points près de chez toi.', '3 — Un lieu, une heure, une communauté.']);
  });

  it('splits ## Valeurs bullets on the double colon separator', () => {
    expect(parseAppInfo(RAW).values).toEqual([
      { title: 'Maintenir la flamme', body: 'Reste fidèle chaque jour.' },
      { title: 'Témoigner de Christ', body: "Laisse l'amour couler." },
    ]);
  });

  it('parses headings, bold leads, bullet lists and paragraphs under ## About', () => {
    expect(parseAppInfo(RAW).about).toEqual([
      { kind: 'heading', text: 'PRAYER POINT' },
      { kind: 'paragraph', text: 'Prayerpoint est en cours de développement.' },
      { kind: 'heading', text: 'Une génération en prière.' },
      { kind: 'lead', text: 'Avec Prayer Point :' },
      { kind: 'list', items: ['Entretiens ta flamme spirituelle.', 'Rencontre des jeunes.'] },
      { kind: 'paragraph', text: 'La foi en Christ • La sainteté.' },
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
});
