import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FaqSection } from './FaqSection';

const QUESTIONS = [
  "Qu'est-ce que Prayerpoint ?",
  'Notre vision',
  "Notre plan d'action",
  "Comment évitez-vous les contenus NSFW ?",
  'Comment trouver un point de prière près de moi ?',
  "Puis-je envoyer une requête sans donner mon nom ?",
  'Comment créer une communauté de prière ?',
  "Comment m'inscrire ?",
  "L'application est-elle réservée à une église ?",
  'Comment la sécurité de la communauté est-elle assurée ?',
  "Quand l'application sera-t-elle disponible ?",
];

describe('FaqSection', () => {
  it('renders the heading and all eleven design questions with their answers', () => {
    render(<FaqSection />);
    expect(screen.getByRole('heading', { name: 'Questions fréquentes' })).toBeInTheDocument();
    for (const question of QUESTIONS) {
      expect(screen.getByText(question)).toBeInTheDocument();
    }
    expect(screen.getByText(/Une vérification d'identité \(carte d'identité, passeport ou permis de conduire\)/)).toBeInTheDocument();
    expect(screen.getByText(/Les non-croyants peuvent aussi se connecter pour prier/)).toBeInTheDocument();
  });

  it('opens only the first answer by default', () => {
    render(<FaqSection />);
    const details = document.querySelectorAll('details[name="faq"]');
    expect(details).toHaveLength(11);
    expect(details[0].hasAttribute('open')).toBe(true);
    for (let i = 1; i < details.length; i += 1) {
      expect(details[i].hasAttribute('open')).toBe(false);
    }
  });
});
