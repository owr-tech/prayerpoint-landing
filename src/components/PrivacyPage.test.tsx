import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PrivacyPage } from './PrivacyPage';

describe('PrivacyPage', () => {
  it('documents purposes, recipients, retention and rights with explicit placeholders', () => {
    render(<PrivacyPage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Politique de confidentialité');
    const text = document.body.textContent ?? '';
    for (const term of [
      'PostHog',
      'Cloudflare',
      'à compléter',
      '6 mois',
      'CNIL',
      'droit d’accès',
    ]) {
      expect(text).toContain(term);
    }
  });
});
