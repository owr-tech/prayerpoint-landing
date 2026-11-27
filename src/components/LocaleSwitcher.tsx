import type { Locale } from '../lib/i18n';
import { useLocale } from '../lib/locale';
import { cn } from '../lib/utils';

const LOCALES: Locale[] = ['fr', 'en'];

export function LocaleSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center gap-1 rounded-full border border-border p-1" aria-label="Language">
      {LOCALES.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={locale === option}
          onClick={() => setLocale(option)}
          className={cn(
            'size-8 rounded-full text-xs font-semibold transition-colors',
            locale === option
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:bg-muted',
          )}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
