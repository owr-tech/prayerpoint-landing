import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('posthog-js', () => ({ default: { init: vi.fn(), capture: vi.fn() } }));

async function loadAnalytics() {
  vi.resetModules();
  const posthog = (await import('posthog-js')).default;
  const analytics = await import('./analytics');
  return { posthog, analytics };
}

describe('analytics', () => {
  beforeEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });

  it('does nothing when no project key is configured', async () => {
    vi.stubEnv('VITE_PUBLIC_POSTHOG_KEY', '');
    const { posthog, analytics } = await loadAnalytics();
    analytics.initAnalytics();
    analytics.trackEvent('test_event');
    expect(posthog.init).not.toHaveBeenCalled();
    expect(posthog.capture).not.toHaveBeenCalled();
  });

  it('initialises once with the configured host and captures non-identifying events', async () => {
    vi.stubEnv('VITE_PUBLIC_POSTHOG_KEY', 'phc_test');
    vi.stubEnv('VITE_PUBLIC_POSTHOG_HOST', 'https://eu.i.posthog.com');
    const { posthog, analytics } = await loadAnalytics();
    analytics.initAnalytics();
    analytics.initAnalytics();
    expect(posthog.init).toHaveBeenCalledTimes(1);
    expect(posthog.init).toHaveBeenCalledWith(
      'phc_test',
      expect.objectContaining({ api_host: 'https://eu.i.posthog.com', defaults: '2026-08-30' }),
    );
    analytics.trackEvent('waitlist_signup_success', { method: 'whatsapp' });
    expect(posthog.capture).toHaveBeenCalledWith('waitlist_signup_success', { method: 'whatsapp' });
  });
});
