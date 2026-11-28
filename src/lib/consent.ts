export const CONSENT_STORAGE_KEY = 'prayerpoint-consent';
export const CONSENT_UPDATED_EVENT = 'prayerpoint:consent-updated';
export const CONSENT_OPEN_EVENT = 'prayerpoint:consent-open';

export interface ConsentState {
  analytics: boolean;
}

export function readConsent(): ConsentState | null {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (typeof parsed !== 'object' || parsed === null) return null;
    const analytics = (parsed as { analytics?: unknown }).analytics;
    return typeof analytics === 'boolean' ? { analytics } : null;
  } catch {
    return null;
  }
}

export function saveConsent(consent: ConsentState): void {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // Storage can be unavailable; the in-memory choice still applies this session.
  }
  window.dispatchEvent(new CustomEvent<ConsentState>(CONSENT_UPDATED_EVENT, { detail: consent }));
}
