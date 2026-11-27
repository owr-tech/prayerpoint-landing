import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

function Pin() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 22C12 22 5 14.5 5 9.5A7 7 0 0 1 19 9.5C19 14.5 12 22 12 22Z"
        fill="currentColor"
      />
      <circle cx="12" cy="9.5" r="2.5" fill="#FFFFFF" />
    </svg>
  );
}

export function PhonePreview() {
  return (
    <Card
      className="mx-auto w-full max-w-sm rounded-[2rem] border-border bg-muted shadow-2xl"
      aria-label="Aperçu de l'application"
    >
      <CardContent className="flex flex-col gap-3 p-5">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">Points</h3>
          <Button size="icon" variant="secondary" aria-label="Créer un point">+</Button>
        </div>

        <div className="flex h-11 items-center rounded-full border border-border bg-card px-4 text-sm text-muted-foreground">
          Quartier ou ville
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge>Carte</Badge>
          <Badge variant="outline">Liste</Badge>
          <Badge variant="outline">15 km</Badge>
        </div>

        <div className="relative h-28 overflow-hidden rounded-2xl bg-accent/40">
          <span className="absolute left-[28%] top-[30%] text-primary"><Pin /></span>
          <span className="absolute left-[55%] top-[55%] text-primary"><Pin /></span>
          <span className="absolute left-[76%] top-[22%] text-primary"><Pin /></span>
        </div>

        <div className="rounded-2xl bg-accent/30 p-3 text-sm">
          <div className="text-xs font-semibold text-primary">Requête du jour · Matthieu 6:33</div>
          <div className="mt-1">Que ma famille cherche d'abord le royaume de Dieu.</div>
          <Button size="sm" variant="outline" className="mt-2 rounded-full border-primary text-primary">
            Je prie
          </Button>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
          <span className="text-primary"><Pin /></span>
          <div className="flex flex-1 flex-col text-sm">
            <strong>Point de Tokoin</strong>
            <span className="text-xs text-muted-foreground">800 m · 24 membres</span>
          </div>
          <Button size="sm" className="rounded-full">Rejoindre</Button>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
          <span className="text-primary"><Pin /></span>
          <div className="flex flex-1 flex-col text-sm">
            <strong>Point de Bè-Kpota</strong>
            <span className="text-xs text-muted-foreground">2,4 km · 31 membres</span>
          </div>
          <Badge variant="secondary">Membre</Badge>
        </div>

        <Separator />
        <nav className="flex justify-between text-[0.65rem] text-muted-foreground" aria-label="Navigation de l'application">
          <span className="font-semibold text-primary">Points</span>
          <span>Communautés</span>
          <span>Requêtes</span>
          <span>Prédications</span>
          <span>Profil</span>
        </nav>
      </CardContent>
    </Card>
  );
}
