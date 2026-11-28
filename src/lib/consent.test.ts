import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CONSENT_UPDATED_EVENT, readConsent, saveConsent } from './consent';

describe('consent storage', () => {
  const store = new Map<string, string>();

  beforeEach(() => {
    store.clear();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => { store.set(key, value); },
      removeItem: (key: string) => { store.delete(key); },
    });
  });

  it('returns null when no choice has been made', () => {
    expect(readConsent()).toBeNull();
  });

  it('tolerates a corrupt stored value', () => {
    store.set('prayerpoint-consent', 'not-json');
    expect(readConsent()).toBeNull();
  });

  it('saves a choice and notifies listeners', () => {
    const listener = vi.fn();
    window.addEventListener(CONSENT_UPDATED_EVENT, listener);
    saveConsent({ analytics: true });
    expect(readConsent()).toEqual({ analytics: true });
    expect(listener).toHaveBeenCalledTimes(1);
    window.removeEventListener(CONSENT_UPDATED_EVENT, listener);
  });
});
