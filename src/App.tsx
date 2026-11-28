import { Button } from '@/components/ui/button';
import { AppScreens } from './components/AppScreens';
import { BrandMark } from './components/BrandMark';
import { ConsentBanner } from './components/ConsentBanner';
import { FaqSection } from './components/FaqSection';
import { LocaleSwitcher } from './components/LocaleSwitcher';
import { PrivacyPage } from './components/PrivacyPage';
import { SecurityScreenSection } from './components/SecurityScreenSection';
import { WaitlistForm } from './components/WaitlistForm';
import { CONSENT_OPEN_EVENT } from './lib/consent';
import { CONTENT, LABELS } from './lib/i18n';
import { useLocale } from './lib/locale';
import './App.css';
const FEATURE_ICONS = [
  { label: 'Lieu', path: 'M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7zm0 9.500a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5z' },
  { label: 'Cœur', path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z' },
  { label: 'Flamme', path: 'M12 2c.8 4 5 6 5 12 0 4-2.500 7-5 8-2.500-1-5-4-5-8 0-2.500 1.500-4 2.500-5.500.4 1.500 1 2.500 2 2.500C11 8 11 5 12 2z' },
  { label: 'Groupe', path: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z' },
  { label: 'Idée', path: 'M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7z' },
];

function FeatureIcon({ index }: { index: number }) {
  const icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" role="img" aria-label={icon.label}>
      <path d={icon.path} fill="#fff" />
    </svg>
  );
}

function FeatureCard({ card, index }: { card: { title: string; body: string }; index: number }) {
  return (
    <article className="feature-card flex h-full flex-col gap-3.5 rounded-[20px] bg-muted p-7">
      <span className="flex size-14 items-center justify-center rounded-full bg-primary text-white">
        <FeatureIcon index={index} />
      </span>
      <h3 className="mt-[6px] font-heading text-[21px] leading-[1.2] font-semibold">{card.title}</h3>
      <p className="text-base leading-[1.55] text-muted-foreground">{card.body}</p>
    </article>
  );
}

export default function App() {
  const { locale } = useLocale();
  const info = CONTENT[locale];
  const copy = (key: string, fallback: string) => info.copy[key] ?? fallback;
  const labels = LABELS[locale];
  const invalidMessage = copy('invalidMessage', 'Saisis un contact valide.');
  const successMessage = copy('successMessage', 'Tu es sur la liste — on te prévient bientôt.');

  if (window.location.pathname === '/privacy') return <PrivacyPage />;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="flex h-[84px] items-center justify-between gap-4 px-5 sm:px-20">
        <span className="flex items-center gap-2.5">
          <BrandMark />
          <span className="font-heading text-2xl font-bold">Prayerpoint</span>
        </span>
        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <Button
          type="button"
          className="hidden h-12 rounded-full px-6 font-heading text-[15px] font-semibold sm:inline-flex"
          onClick={() => document.getElementById('waitlist')?.scrollIntoView?.({ behavior: 'smooth' })}
        >
          {copy('topbarCta', "Rejoindre la liste d'attente")}
          </Button>
        </div>
      </header>

      <section className="bg-primary px-5 py-16 text-primary-foreground sm:px-20 lg:h-[598px]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 lg:grid-cols-[1fr_480px]">
          <div className="flex flex-col gap-6">
            <span className="self-start rounded-[20px] bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground">
              {copy('storeNote', 'Bientôt sur Play Store et App Store')}
            </span>
            <h1 className="hero-title font-heading text-[40px] font-extrabold leading-[1.08] text-balance sm:text-[56px]">
              {copy('headline', 'Ne prie plus seul. Retrouve ceux qui prient près de toi.')}
            </h1>
            <p className="text-lg leading-relaxed text-balance sm:text-xl">
              {copy('intro', 'Prayerpoint te connecte à des points de prière autour de toi.')}
            </p>
          </div>
          <div id="waitlist" className="rounded-3xl bg-card p-8 text-card-foreground shadow-2xl">
            <WaitlistForm showHeading initialMode="whatsapp" invalidMessage={invalidMessage} successMessage={successMessage} />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-10 px-5 py-16 sm:px-20 sm:py-[72px] lg:h-[800px]" aria-label={labels.featuresAria}>
        <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-10">
          <h2 className="text-center font-heading text-[32px] font-bold sm:text-[40px]">
            {copy('featuresTitle', 'Une application pour prier ensemble')}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {info.cards.slice(0, 3).map((card, index) => (
              <FeatureCard key={card.title} card={card} index={index} />
            ))}
          </div>
          <div className="-mt-4 flex flex-wrap justify-center gap-6">
            {info.cards.slice(3).map((card, index) => (
              <div key={card.title} className="w-full sm:w-[357px]">
                <FeatureCard card={card} index={index + 3} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <AppScreens />

      <SecurityScreenSection />

      <section className="flex min-h-[256px] flex-col items-center justify-center gap-3 bg-secondary px-5 py-16 text-center text-secondary-foreground sm:px-20 lg:h-[256px]">
        <h2 className="font-heading text-[40px] font-extrabold sm:text-[56px]">
          {copy('bandTitle', 'Prier. Évangéliser. Créer.')}
        </h2>
        <p className="text-lg sm:text-xl">{copy('bandBody', 'Une communauté non confessionnelle.')}</p>
      </section>

      <FaqSection />

      <section className="h-[524px] bg-muted px-5 py-16 text-center sm:px-20 sm:py-[72px] lg:mt-[179px]">
        <h2 className="font-heading text-[32px] font-bold leading-[1.125] sm:text-[40px]">
          {copy('closingTitle', 'Sois parmi les premiers')}
        </h2>
        <p className="mt-3 text-lg leading-[1.2] text-muted-foreground">
          {copy('closingBody', 'Laisse ton WhatsApp ou ton email pour être prévenu du lancement.')}
        </p>
        <div className="mx-auto mt-3 w-full max-w-[520px] rounded-3xl bg-card p-8 text-left text-card-foreground shadow-sm">
          <WaitlistForm initialMode="email" invalidMessage={invalidMessage} successMessage={successMessage} />
        </div>
      </section>

      <footer className="flex h-24 flex-wrap items-center justify-between gap-4 border-t border-border px-5 sm:px-20">
        <span className="flex items-center gap-2.5">
          <BrandMark />
          <span className="font-heading text-lg font-bold">Prayerpoint</span>
        </span>
        <span className="text-sm text-muted-foreground">
          {copy('footerNote', '© 2026 Prayerpoint · Bientôt sur Play Store et App Store')}
        </span>
        <Button
          type="button"
          variant="ghost"
          className="text-sm text-background underline underline-offset-2"
          onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
        >
          {labels.consentFooter}
        </Button>
      </footer>
      <ConsentBanner />
    </main>
  );
}
