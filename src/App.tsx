import raw from '../content/app-info.md?raw';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { BrandMark } from './components/BrandMark';
import { PhonePreview } from './components/PhonePreview';
import { WaitlistForm } from './components/WaitlistForm';
import { parseAppInfo } from './lib/appInfo';
import './App.css';

const info = parseAppInfo(raw);
const copy = (key: string, fallback: string) => info.copy[key] ?? fallback;

export default function App() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="flex items-center justify-between gap-4 bg-primary px-6 py-4 text-primary-foreground">
        <span className="flex items-center gap-2 font-semibold">
          <BrandMark light /> Prayerpoint
        </span>
        <Badge variant="secondary">{copy('topbarNote', 'BIENTÔT SUR ANDROID ET iOS')}</Badge>
      </header>

      <section className="bg-primary px-5 py-16 text-center text-primary-foreground sm:py-24">
        <Badge variant="secondary" className="mb-6">
          {copy('eyebrow', "LISTE D'ATTENTE")}
        </Badge>
        <h1 className="mx-auto max-w-4xl text-5xl leading-none font-bold tracking-tight text-balance sm:text-7xl">
          {copy('headline', 'Viens, prions')}{' '}
          <span className="block text-secondary">{copy('headlineAccent', 'ensemble.')}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-balance text-primary-foreground/90">
          {copy('intro', info.tagline)}
        </p>
        <div className="mt-10">
          <WaitlistForm
            ctaLabel={info.ctaLabel}
            placeholder={copy('formPlaceholder', 'ton email ou ton numéro WhatsApp')}
            invalidMessage={copy('invalidMessage', 'Saisis un email ou un numéro WhatsApp valide.')}
            successMessage={copy('successMessage', 'Tu es sur la liste — on te prévient bientôt.')}
          />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 border-b border-border px-5 py-12 sm:grid-cols-2 lg:grid-cols-4" aria-label="En bref">
        {info.features.map((fact, index) => (
          <Card key={index} className="fact h-full border-border bg-card text-center">
            <CardContent className="flex flex-col gap-2 py-6">
              <strong className="text-4xl font-bold text-primary">{String(index + 1).padStart(2, '0')}</strong>
              <span className="text-sm text-muted-foreground">{fact}</span>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="px-5 py-16 text-center">
        <Badge variant="outline" className="mb-4 text-primary">DANS L'APPLICATION</Badge>
        <h2 className="mx-auto mb-10 max-w-2xl text-3xl font-semibold text-balance sm:text-4xl">
          {copy('previewTitle', 'Un point de prière près de chez toi.')}
        </h2>
        <PhonePreview />
      </section>

      <section className="grid grid-cols-1 gap-4 px-5 pb-16 sm:grid-cols-2 lg:grid-cols-3" aria-label="Nos valeurs">
        {info.values.map((value) => (
          <Card key={value.title} className="value h-full border-border bg-card">
            <CardHeader>
              <CardTitle className="text-primary">{value.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">{value.body}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <Separator />
      <section className="mx-auto max-w-3xl px-5 py-16" aria-label="À propos">
        <h2 className="mb-6 text-2xl font-semibold text-primary">À propos</h2>
        <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
          {info.about.map((block, index) => {
            if (block.kind === 'heading') {
              return <h3 key={index} className="mt-6 text-xl font-semibold text-primary">{block.text}</h3>;
            }
            if (block.kind === 'lead') {
              return <p key={index} className="font-semibold text-foreground">{block.text}</p>;
            }
            if (block.kind === 'list') {
              return (
                <ul key={index} className="ml-5 flex list-disc flex-col gap-1">
                  {block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}
                </ul>
              );
            }
            return <p key={index}>{block.text}</p>;
          })}
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-center gap-3 bg-foreground px-5 py-8 text-background">
        <BrandMark light />
        <span className="text-sm">{copy('footerNote', info.tagline)}</span>
      </footer>
    </main>
  );
}
