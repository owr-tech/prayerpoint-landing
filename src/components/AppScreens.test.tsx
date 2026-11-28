import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AppScreens } from './AppScreens';

describe('AppScreens', () => {
  it('renders the heading, subtitle and the three exact captions', () => {
    render(<AppScreens />);
    expect(screen.getByRole('heading', { name: 'Découvre les premiers écrans' })).toBeInTheDocument();
    expect(screen.getByText('Trouve un point de prière, rejoins ta communauté et partage tes requêtes.')).toBeInTheDocument();
    expect(screen.getByText('Prie avec ta communauté')).toBeInTheDocument();
    expect(screen.getByText('Requêtes, prédications et rencontres du groupe.')).toBeInTheDocument();
    expect(screen.getByText('Trouve un point de prière')).toBeInTheDocument();
    expect(screen.getByText('Autour de toi, dans un rayon de 15 km.')).toBeInTheDocument();
    expect(screen.getByText('Partage ta requête')).toBeInTheDocument();
    expect(screen.getByText("Pour toi ou un proche, avec l'option anonyme.")).toBeInTheDocument();
  });

  it('renders the design screen content and no invented copy', () => {
    const { container } = render(<AppScreens />);
    const text = container.textContent ?? '';
    for (const expected of [
      'Point Esplanade',
      'PROCHAINE RENCONTRE',
      'Samedi, 17 h',
      "Prions pour la guérison d'un proche.",
      'Esther M.',
      'Carte · rayon de 15 km max',
      "Prions pour que notre quartier cherche d'abord le royaume de Dieu.",
      'Point Marché',
      'Personnelle',
      "Pour quelqu'un d'autre",
      'Ta requête',
      'Visibilité',
      'Les autres membres ne voient pas ton nom ; les modérateurs le voient.',
    ]) {
      expect(text).toContain(expected);
    }
    for (const invented of [
      'Rencontre à Tokoin',
      '12 participants',
      'Rester anonyme',
      'Envoyer la requête',
      'Écris ta requête, pour toi ou pour un proche…',
    ]) {
      expect(text).not.toContain(invented);
    }
    expect(container.querySelector('[data-featured="true"]')).toBeTruthy();
  });

  it('applies the design margin above the section', () => {
    const { container } = render(<AppScreens />);
    expect(container.querySelector('section')).toHaveClass('lg:mt-[127px]');
  });
});
