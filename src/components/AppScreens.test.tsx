import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AppScreens } from './AppScreens';

describe('AppScreens', () => {
  it('shows the section heading and the three screen captions', () => {
    render(<AppScreens />);
    expect(screen.getByRole('heading', { name: 'Découvre les premiers écrans' })).toBeInTheDocument();
    expect(screen.getByText('Prie avec ta communauté')).toBeInTheDocument();
    expect(screen.getByText('Trouve un point de prière')).toBeInTheDocument();
    expect(screen.getByText('Partage ta requête')).toBeInTheDocument();
  });

  it('uses the real prayer-points preview in the featured centre frame', () => {
    render(<AppScreens />);
    const centre = document.querySelector('[data-featured="true"]');
    expect(centre).toHaveTextContent('Point de Tokoin');
    expect(centre).toHaveTextContent('Requête du jour · Matthieu 6:33');
  });
});
