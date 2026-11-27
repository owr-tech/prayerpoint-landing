import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { PhonePreview } from './PhonePreview';

function PhoneFrame({
  caption,
  featured = false,
  children,
}: {
  caption: string;
  featured?: boolean;
  children: ReactNode;
}) {
  return (
    <figure className="flex flex-col items-center gap-4">
      <div
        data-featured={featured ? 'true' : undefined}
        className={cn(
          'w-full rounded-[2rem] border border-border bg-card p-3 shadow-lg',
          featured && 'shadow-xl ring-4 ring-secondary',
        )}
      >
        {children}
      </div>
      <figcaption className={cn('text-center text-sm font-semibold', featured ? 'text-foreground' : 'text-muted-foreground')}>
        {caption}
      </figcaption>
    </figure>
  );
}

function CommunityPreview() {
  return (
    <div className="flex flex-col gap-3 p-2">
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-lg font-semibold">Communauté</h3>
        <Badge variant="secondary">15 km</Badge>
      </div>
      <p className="text-xs text-muted-foreground">Prie avec ceux qui sont près de toi.</p>
      <div className="rounded-2xl bg-muted p-3">
        <div className="text-sm font-semibold">Rencontre à Tokoin</div>
        <div className="mt-1 text-xs text-muted-foreground">Demain · 18:30 · Point de prière</div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">12 participants</span>
          <Button size="sm" className="h-8 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary">
            Je viens
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-2 rounded-2xl border border-border p-3 text-xs">
        <div className="flex justify-between"><span>Prière du matin</span><span className="text-muted-foreground">07:00</span></div>
        <div className="flex justify-between"><span>Partage de la Parole</span><span className="text-muted-foreground">Samedi</span></div>
      </div>
    </div>
  );
}

function RequestPreview() {
  return (
    <div className="flex flex-col gap-3 p-2">
      <h3 className="font-heading text-lg font-semibold">Nouvelle requête</h3>
      <div className="rounded-2xl border border-border p-3 text-xs text-muted-foreground">
        Écris ta requête, pour toi ou pour un proche…
      </div>
      <div className="flex items-center justify-between rounded-2xl bg-muted p-3 text-xs">
        <span>Rester anonyme</span>
        <Badge variant="outline">Activé</Badge>
      </div>
      <div className="rounded-2xl bg-accent/30 p-3 text-xs">
        <div className="font-semibold text-primary">Matthieu 6:33</div>
        <div className="mt-1 text-muted-foreground">Cherche premièrement le royaume de Dieu…</div>
      </div>
      <Button className="h-10 rounded-full text-sm">Envoyer la requête</Button>
    </div>
  );
}

export function AppScreens() {
  return (
    <section className="bg-[#FFFBEF] px-5 py-16 sm:px-20" aria-label="Premiers écrans de l'application">
      <div className="mx-auto max-w-[1120px]">
        <h2 className="text-center font-heading text-[32px] font-bold sm:text-[40px]">
          Découvre les premiers écrans
        </h2>
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-3">
          <PhoneFrame caption="Prie avec ta communauté"><CommunityPreview /></PhoneFrame>
          <PhoneFrame caption="Trouve un point de prière" featured><PhonePreview /></PhoneFrame>
          <PhoneFrame caption="Partage ta requête"><RequestPreview /></PhoneFrame>
        </div>
      </div>
    </section>
  );
}
