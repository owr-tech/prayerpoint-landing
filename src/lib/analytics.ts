import posthog from 'posthog-js';
import { CONSENT_UPDATED_EVENT, readConsent, type ConsentState } from './consent';

const projectKey = import.meta.env.VITE_PUBLIC_POSTHOG_KEY as string | undefined;
const apiHost =
  (import.meta.env.VITE_PUBLIC_POSTHOG_HOST as string | undefined) ?? 'https://eu.i.posthog.com';

let started = false;
let optedIn = false;

function applyConsent(analytics: boolean): void {
  if (!started) return;
  optedIn = analytics;
  if (analytics) {
    posthog.set_config({ persistence: 'localStorage+cookie' });
    posthog.opt_in_capturing();
  } else {
    posthog.opt_out_capturing();
  }
}

// Always initialises opted out; a later consent choice flips capturing on.
export function initAnalytics(): void {
  if (started || !projectKey) return;
  posthog.init(projectKey, {
    api_host: apiHost,
    defaults: '2026-08-30',
    capture_pageview: true,
    capture_pageleave: true,
    opt_out_capturing_by_default: true,
    persistence: 'memory',
    disable_session_recording: true,
    respect_dnt: true,
  });
  started = true;
  applyConsent(readConsent()?.analytics === true);
  window.addEventListener(CONSENT_UPDATED_EVENT, (event) => {
    applyConsent((event as CustomEvent<ConsentState>).detail.analytics);
  });
}

// Never pass email addresses, phone numbers or form contents here.
export function trackEvent(
  event: string,
  properties?: Record<string, string | number | boolean>,
): void {
  if (!started || !optedIn || !projectKey) return;
  posthog.capture(event, properties);
}
