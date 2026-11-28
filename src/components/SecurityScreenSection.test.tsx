import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SecurityScreenSection } from './SecurityScreenSection';

describe('SecurityScreenSection', () => {
  it('shows the identity-verification screen from the design', () => {
    render(<SecurityScreenSection />);
    expect(screen.getByRole('heading', { name: 'Vérification et sécurité' })).toBeInTheDocument();
    expect(screen.getByText('Vérifie ton identité')).toBeInTheDocument();
    const text = document.body.textContent ?? '';
    for (const expected of [
      "Vérification d'identité",
      "Carte d'identité",
      'Passeport',
      'Permis de conduire',
      'Pièce reçue',
      'Vérification en cours',
      'Compte vérifié',
    ]) {
      expect(text).toContain(expected);
    }
  });
});
