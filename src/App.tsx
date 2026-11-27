import raw from '../content/app-info.md?raw';
import { Flame, Heart, Lightbulb, MapPin, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AppScreens } from './components/AppScreens';
import { BrandMark } from './components/BrandMark';
import { WaitlistForm } from './components/WaitlistForm';
import { parseAppInfo } from './lib/appInfo';
import './App.css';

const info = parseAppInfo(raw);
const copy = (key: string, fallback: string) => info.copy[key] ?? fallback;
const FEATURE_ICONS = [MapPin, Heart, Flame, Users, Lightbulb];

function FeatureCard({ card, index }: { card: { title: string; body: string }; index: number }) {
  const Icon = FEATURE_ICONS[index % FEATURE_ICONS.length];
  return (
    <article className="feature-card flex h-full flex-col gap-3.5 rounded-[20px] bg-muted p-7">
      <span className="flex size-14 items-center justify-center rounded-full bg-primary text-white">
        <Icon className="size-7" aria-hidden="true" />
      </span>
      <h3 className="mt-1 font-heading text-[21px] font-semibold">{card.title}</h3>
      <p className="text-base leading-relaxed text-muted-foreground">{card.body}</p>
    </article>
  );
}

export default function App() {
  const invalidMessage = copy('invalidMessage', 'Saisis un contact valide.');
  const successMessage = copy('successMessage', 'Tu es sur la liste — on te prévient bientôt.');

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="flex h-[84px] items-center justify-between gap-4 px-5 sm:px-20">
        <span className="flex items-center gap-2.5">
          <BrandMark />
          <span className="font-heading text-2xl font-bold">Prayerpoint</span>
        </span>
        <Button
          type="button"
          className="hidden h-12 rounded-full px-6 font-heading text-[15px] font-semibold sm:inline-flex"
          onClick={() => document.getElementById('waitlist')?.scrollIntoView?.({ behavior: 'smooth' })}
        >
          {copy('topbarCta', "Rejoindre la liste d'attente")}
        </Button>
      </header>

      <section className="bg-primary px-5 py-16 text-primary-foreground sm:px-20">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-16 lg:grid-cols-[1fr_480px]">
          <div className="flex flex-col gap-6">
            <span className="self-start rounded-[20px] bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground">
              {copy('storeNote', 'Bientôt sur Play Store et App Store')}
            </span>
            <h1 className="font-heading text-[40px] font-extrabold leading-[1.08] text-balance sm:text-[56px]">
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

      <section className="px-5 py-16 sm:px-20 sm:py-[72px]" aria-label="Fonctionnalités">
        <div className="mx-auto max-w-[1120px]">
          <h2 className="text-center font-heading text-[32px] font-bold sm:text-[40px]">
            {copy('featuresTitle', 'Une application pour prier ensemble')}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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

      <section className="flex flex-col items-center gap-3 bg-secondary px-5 py-16 text-center text-secondary-foreground sm:px-20">
        <h2 className="font-heading text-[40px] font-extrabold sm:text-[56px]">
          {copy('bandTitle', 'Prier. Évangéliser. Créer.')}
        </h2>
        <p className="text-lg sm:text-xl">{copy('bandBody', 'Une communauté non confessionnelle.')}</p>
      </section>

      <section className="bg-muted px-5 py-16 text-center sm:px-20 sm:py-[72px]">
        <h2 className="font-heading text-[32px] font-bold sm:text-[40px]">
          {copy('closingTitle', 'Sois parmi les premiers')}
        </h2>
        <p className="mt-3 text-lg text-muted-foreground">
          {copy('closingBody', 'Laisse ton WhatsApp ou ton email pour être prévenu du lancement.')}
        </p>
        <div className="mx-auto mt-5 w-full max-w-[520px] rounded-3xl bg-card p-8 text-left text-card-foreground shadow-sm">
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
      </footer>
    </main>
  );
}
