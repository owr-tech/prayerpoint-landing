import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('landing page', () => {
  it('renders the French hero with the accented word and single form', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Viens, prions ensemble.');
    expect(screen.getByText('LISTE D\'ATTENTE')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Email ou WhatsApp' })).toHaveAttribute(
      'placeholder',
      'ton email ou ton numéro WhatsApp',
    );
  });

  it('renders the four feature cards from the Markdown file', () => {
    render(<App />);
    expect(document.querySelectorAll('.fact')).toHaveLength(4);
    expect(document.querySelector('.fact strong')?.textContent).toBe('01');
    expect(screen.getByText('Des points de prière près de chez toi, dans ton quartier ou ta ville.')).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/€|gratuit|prix|argent/i);
  });

  it('renders the new Prayer Point copy without raw markdown markers', () => {
    render(<App />);
    expect(screen.getByText('Une génération en prière. Une génération qui transforme son environnement.')).toBeInTheDocument();
    expect(screen.getByText('La foi en Christ • La sainteté • L\'amour de Dieu • Le Saint-Esprit.')).toBeInTheDocument();
    expect(screen.getByText('PRAYER POINT — Prions ensemble. Grandissons ensemble. Impactons notre génération.')).toBeInTheDocument();
    expect(screen.getByText('Entretiens ta flamme spirituelle.')).toBeInTheDocument();
    expect(document.body.textContent).not.toContain('**');
    expect(document.body.textContent).not.toContain('### ');
  });

  it('renders the phone preview product proof', () => {
    render(<App />);
    expect(screen.getByText('Point de Tokoin')).toBeInTheDocument();
    expect(screen.getByText('Requête du jour · Matthieu 6:33')).toBeInTheDocument();
  });

  it('renders the three onboarding values verbatim', () => {
    render(<App />);
    expect(screen.getByText('Maintenir la flamme de la prière et de la Parole')).toBeInTheDocument();
    expect(screen.getByText('Témoigner de Christ dans ton entourage')).toBeInTheDocument();
    expect(screen.getByText('Créer en recevant ensemble des idées divines')).toBeInTheDocument();
  });
});
