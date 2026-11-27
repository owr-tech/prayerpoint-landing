import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App';

describe('landing page', () => {
  it('renders the French hero with the accented word and single form', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Viens, prie ensemble.');
    expect(screen.getByText('LISTE D\'ATTENTE')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Email ou WhatsApp' })).toHaveAttribute(
      'placeholder',
      'ton email ou ton numéro WhatsApp',
    );
  });

  it('renders the three numbered facts from the Markdown file', () => {
    render(<App />);
    expect(document.querySelectorAll('.fact')).toHaveLength(3);
    expect(document.querySelector('.fact strong')?.textContent).toBe('15 km');
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/€|gratuit|prix|argent/i);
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
