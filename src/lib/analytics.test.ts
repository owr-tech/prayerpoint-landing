import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('posthog-js', () => ({
  default: {
    init: vi.fn(),
    capture: vi.fn(),
    set_config: vi.fn(),
    opt_in_capturing: vi.fn(),
    opt_out_capturing: vi.fn(),
  },
}));

async function loadAnalytics() {
  vi.resetModules();
  const posthog = (await import('posthog-js')).default;
  const analytics = await import('./analytics');
  return { posthog, analytics };
}

describe('analytics', () => {
  const store = new Map<string, string>();

  beforeEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
    store.clear();
    vi.stubGlobal('localStorage', {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => { store.set(key, value); },
      removeItem: (key: string) => { store.delete(key); },
    });
  });

  it('does nothing when no project key is configured', async () => {
    vi.stubEnv('VITE_PUBLIC_POSTHOG_KEY', '');
    const { posthog, analytics } = await loadAnalytics();
    analytics.initAnalytics();
    analytics.trackEvent('test_event');
    expect(posthog.init).not.toHaveBeenCalled();
    expect(posthog.capture).not.toHaveBeenCalled();
  });

  it('starts opted out and captures nothing without consent', async () => {
    vi.stubEnv('VITE_PUBLIC_POSTHOG_KEY', 'phc_test');
    vi.stubEnv('VITE_PUBLIC_POSTHOG_HOST', 'https://eu.i.posthog.com');
    const { posthog, analytics } = await loadAnalytics();
    analytics.initAnalytics();
    expect(posthog.init).toHaveBeenCalledWith(
      'phc_test',
      expect.objectContaining({
        api_host: 'https://eu.i.posthog.com',
        opt_out_capturing_by_default: true,
        persistence: 'memory',
        disable_session_recording: true,
      }),
    );
    expect(posthog.opt_out_capturing).toHaveBeenCalled();
    analytics.trackEvent('waitlist_signup_success', { method: 'whatsapp' });
    expect(posthog.capture).not.toHaveBeenCalled();
  });

  it('enables capturing after consent is granted', async () => {
    vi.stubEnv('VITE_PUBLIC_POSTHOG_KEY', 'phc_test');
    vi.stubEnv('VITE_PUBLIC_POSTHOG_HOST', 'https://eu.i.posthog.com');
    store.set('prayerpoint-consent', JSON.stringify({ analytics: true }));
    const { posthog, analytics } = await loadAnalytics();
    analytics.initAnalytics();
    expect(posthog.opt_in_capturing).toHaveBeenCalled();
    analytics.trackEvent('waitlist_signup_success', { method: 'email' });
    expect(posthog.capture).toHaveBeenCalledWith('waitlist_signup_success', { method: 'email' });
  });

  it('reacts to consent updates without a reload', async () => {
    vi.stubEnv('VITE_PUBLIC_POSTHOG_KEY', 'phc_test');
    const { posthog, analytics } = await loadAnalytics();
    analytics.initAnalytics();
    window.dispatchEvent(
      new CustomEvent('prayerpoint:consent-updated', { detail: { analytics: true } }),
    );
    analytics.trackEvent('page_action');
    expect(posthog.opt_in_capturing).toHaveBeenCalled();
    expect(posthog.capture).toHaveBeenCalledWith('page_action', undefined);
  });
});
