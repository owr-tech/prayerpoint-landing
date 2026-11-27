import posthog from 'posthog-js';

const projectKey = import.meta.env.VITE_PUBLIC_POSTHOG_KEY as string | undefined;
const apiHost =
  (import.meta.env.VITE_PUBLIC_POSTHOG_HOST as string | undefined) ?? 'https://eu.i.posthog.com';

let started = false;

// No-op until a public project key is configured. Safe for local builds and tests.
export function initAnalytics(): void {
  if (started || !projectKey) return;
  posthog.init(projectKey, {
    api_host: apiHost,
    defaults: '2026-08-30',
    capture_pageview: true,
    capture_pageleave: true,
  });
  started = true;
}

// Never pass email addresses, phone numbers or form contents here.
export function trackEvent(
  event: string,
  properties?: Record<string, string | number | boolean>,
): void {
  if (!started || !projectKey) return;
  posthog.capture(event, properties);
}
