import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  CONSENT_OPEN_EVENT,
  CONSENT_UPDATED_EVENT,
  readConsent,
  saveConsent,
  type ConsentState,
} from '../lib/consent';
import { LABELS } from '../lib/i18n';
import { useLocale } from '../lib/locale';

export function ConsentBanner() {
  const { locale } = useLocale();
  const labels = LABELS[locale];
  const [choice, setChoice] = useState<ConsentState | null>(() => readConsent());
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const onUpdate = (event: Event) => setChoice((event as CustomEvent<ConsentState>).detail);
    const onOpen = () => setSettingsOpen(true);
    window.addEventListener(CONSENT_UPDATED_EVENT, onUpdate);
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener(CONSENT_UPDATED_EVENT, onUpdate);
      window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
    };
  }, []);

  if (choice !== null && !settingsOpen) return null;

  function choose(analytics: boolean) {
    saveConsent({ analytics });
    setSettingsOpen(false);
  }

  return (
    <div
      role="dialog"
      aria-label={labels.consentTitle}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card px-4 py-3 text-card-foreground shadow-2xl sm:px-20 sm:py-5"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div className="max-w-2xl">
          <h2 className="font-heading text-base font-bold sm:text-lg">{labels.consentTitle}</h2>
          <p className="mt-0.5 text-xs leading-snug text-muted-foreground sm:mt-1 sm:text-sm sm:leading-relaxed">{labels.consentText}</p>
          <button
            type="button"
            onClick={() => setSettingsOpen((value) => !value)}
            className="mt-1 text-xs font-semibold text-primary underline underline-offset-2 sm:mt-2 sm:text-sm"
          >
            {labels.consentSettings}
          </button>
          {settingsOpen && (
            <label className="mt-3 flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={choice?.analytics ?? false}
                onChange={(event) => choose(event.target.checked)}
                className="size-5 accent-[var(--primary)]"
              />
              {labels.consentTitle}
            </label>
          )}
        </div>
        <div className="flex shrink-0 gap-2 sm:gap-3">
          <Button type="button" variant="outline" onClick={() => choose(false)}>
            {labels.consentRefuse}
          </Button>
          <Button type="button" onClick={() => choose(true)}>
            {labels.consentAccept}
          </Button>
        </div>
      </div>
      <a href="/privacy" className="mt-2 inline-block text-[11px] text-muted-foreground underline underline-offset-2 sm:mt-3 sm:text-xs">
        {labels.consentPrivacy}
      </a>
    </div>
  );
}
