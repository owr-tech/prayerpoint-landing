import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LocaleProvider } from '../lib/locale';
import { ConsentBanner } from './ConsentBanner';

describe('ConsentBanner', () => {
  const store = new Map<string, string>();

  beforeEach(() => {
    store.clear();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => { store.set(key, value); },
      removeItem: (key: string) => { store.delete(key); },
    });
  });

  it('shows until a choice is made and stores a refusal', async () => {
    const user = userEvent.setup();
    render(
      <LocaleProvider>
        <ConsentBanner />
      </LocaleProvider>,
    );
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Refuser' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(JSON.parse(store.get('prayerpoint-consent') ?? '{}')).toEqual({ analytics: false });
  });
});
