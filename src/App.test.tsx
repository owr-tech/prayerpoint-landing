import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { LocaleProvider } from './lib/locale';

describe('landing page from the Claude Design frame', () => {
  it('renders the header and the red hero copy verbatim', () => {
    render(<App />);
    expect(screen.getByRole('banner')).toHaveTextContent('Prayerpoint');
    expect(screen.getByRole('button', { name: "Rejoindre la liste d'attente" })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      "Ta prière personnelle compte. En communauté, elle prend une autre dimension!",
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
    expect(screen.getByRole('heading', { name: 'Une application pour prier et témoigner Jésus ensemble' })).toBeInTheDocument();
    const cards = document.querySelectorAll('.feature-card');
    expect(cards).toHaveLength(5);
    expect(cards[0]).toHaveTextContent('Trouve un point de prière');
    expect(cards[4]).toHaveTextContent('Recevoir des idées pour créer');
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

  it('uses the design feature icons with their exact labels', () => {
    render(<App />);
    for (const label of ['Lieu', 'Cœur', 'Flamme', 'Groupe', 'Idée']) {
      expect(document.querySelector(`svg[aria-label="${label}"]`)).toBeTruthy();
    }
  });

  it('shows the consent banner and a footer control to reopen it', () => {
    render(<App />);
    expect(screen.getByRole('dialog', { name: 'Confidentialité' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Gérer les cookies' })).toBeInTheDocument();
  });

  it('uses the updated design copy and places the FAQ before the closing form', () => {
    render(<App />);
    expect(screen.getByText(/Prayerpoint te suggère des versets bibliques en lien avec ta requète/)).toBeInTheDocument();
    const band = screen.getByRole('heading', { name: 'Prier. Évangéliser. Créer.' });
    const faq = screen.getByRole('heading', { name: 'Questions fréquentes' });
    const closing = screen.getByRole('heading', { name: 'Sois parmi les premiers' });
    expect(band.compareDocumentPosition(faq) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(faq.compareDocumentPosition(closing) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('switches the whole page to English', async () => {
    const user = userEvent.setup();
    render(
      <LocaleProvider>
        <App />
      </LocaleProvider>,
    );
    await user.click(screen.getByRole('button', { name: 'EN' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Praying on your own is good. Finding those who pray near you too is even better!',
    );
    expect(screen.getByRole('heading', { name: 'Frequently asked questions' })).toBeInTheDocument();
    expect(screen.getByText('An app to pray and witness for Jesus together')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Join the list' })).toHaveLength(2);
  });

  it('applies the design gap after the FAQ section', () => {
    render(<App />);
    const sections = document.querySelectorAll('main > section');
    expect(sections[sections.length - 1]).toHaveClass('lg:mt-[179px]');
  });

  it('uses the design grid and row spacing in the features section', () => {
    render(<App />);
    const section = screen.getByRole('heading', { name: 'Une application pour prier et témoigner Jésus ensemble' }).closest('section')!;
    expect(section).toHaveClass('gap-10', 'lg:h-[800px]');
    const grid = section.querySelector('.grid')!;
    expect(grid.parentElement).toHaveClass('flex', 'flex-col', 'gap-10');
    expect(grid).toHaveClass('gap-6', 'lg:grid-cols-3');
    expect(grid).not.toHaveClass('mt-10');
    const row = grid.nextElementSibling!;
    expect(row).toHaveClass('justify-center', 'gap-6', '-mt-4');
    const card = section.querySelector('.feature-card')!;
    expect(card.querySelector('h3')).toHaveClass('mt-[6px]', 'leading-[1.2]');
    expect(card.querySelector('p')).toHaveClass('leading-[1.55]');
  });

  it('places the app screens showcase between features and the yellow band', () => {
    render(<App />);
    const features = screen.getByRole('heading', { name: 'Une application pour prier et témoigner Jésus ensemble' });
    const screens = screen.getByRole('heading', { name: 'Découvre les premiers écrans' });
    const band = screen.getByRole('heading', { name: 'Prier. Évangéliser. Créer.' });
    expect(features.compareDocumentPosition(screens) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screens.compareDocumentPosition(band) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByText('Prie avec ta communauté')).toBeInTheDocument();
    expect(screen.getByText('Partage ta requête')).toBeInTheDocument();
  });

  it('uses mobile-safe spacing in the screens and yellow-band sections', () => {
    render(<App />);
    const screens = screen.getByRole('heading', { name: 'Découvre les premiers écrans' }).closest('section')!;
    expect(screens).toHaveClass('px-5', 'py-16', 'sm:px-20', 'sm:py-[72px]');
    expect(screens.getAttribute('style')).toBeNull();
    const band = screen.getByRole('heading', { name: 'Prier. Évangéliser. Créer.' }).closest('section')!;
    expect(band).toHaveClass('min-h-[256px]', 'lg:h-[256px]', 'py-16');
  });
});
