import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PhonePreview } from './PhonePreview';

describe('PhonePreview', () => {
  it('shows the points list from the design screen', () => {
    render(<PhonePreview />);
    expect(screen.getByText('Point de Tokoin')).toBeInTheDocument();
    expect(screen.getByText('800 m · 24 membres')).toBeInTheDocument();
    expect(screen.getByText('Point de Bè-Kpota')).toBeInTheDocument();
  });

  it('shows the daily request and bottom navigation verbatim', () => {
    render(<PhonePreview />);
    expect(screen.getByText('Requête du jour · Matthieu 6:33')).toBeInTheDocument();
    expect(screen.getByText('Que ma famille cherche d\'abord le royaume de Dieu.')).toBeInTheDocument();
    expect(screen.getByText('Communautés')).toBeInTheDocument();
  });
});
