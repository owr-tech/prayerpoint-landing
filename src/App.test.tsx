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
