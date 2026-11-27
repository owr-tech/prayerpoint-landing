import { describe, expect, it } from 'vitest';
import { CONTENT, FAQ_ITEMS, LABELS } from './i18n';

describe('i18n content', () => {
  it('provides translated main copy for English', () => {
    expect(CONTENT.fr.copy.headline).toBe("Tu prie seul c'est bien. Retrouve aussi ceux qui prient près de toi, c'est encore parfait!");
    expect(CONTENT.en.copy.headline).toBe('Praying on your own is good. Finding those who pray near you too is even better!');
    expect(CONTENT.en.copy.featuresTitle).toBe('An app to pray and witness for Jesus together');
    expect(CONTENT.en.cards).toHaveLength(5);
    expect(CONTENT.en.cards[0].title).toBe('Find a prayer point');
    expect(CONTENT.en.tagline).toBe('Pray. Evangelize. Create.');
  });

  it('provides translated UI labels and FAQ entries', () => {
    expect(LABELS.fr.submit).toBe('Je rejoins la liste');
    expect(LABELS.en.submit).toBe('Join the list');
    expect(LABELS.en.emailPlaceholder).toBe('you@example.com');
    expect(FAQ_ITEMS.fr).toHaveLength(10);
    expect(FAQ_ITEMS.en).toHaveLength(10);
    expect(FAQ_ITEMS.en[0].question).toBe('What is Prayerpoint?');
    expect(FAQ_ITEMS.en[0].answer).toContain('prayer point');
  });
});
