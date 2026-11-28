export function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-16 text-foreground sm:px-20">
      <article className="mx-auto max-w-[880px]">
        <h1 className="font-heading text-4xl font-bold">Politique de confidentialité</h1>
        <p className="mt-4 text-sm text-muted-foreground">Dernière mise à jour : à compléter</p>

        <section className="mt-10">
          <h2 className="font-heading text-2xl font-bold">Responsable de traitement</h2>
          <p className="mt-2 text-base text-muted-foreground">
            Identité et coordonnées du responsable : à compléter. Délégué à la protection des données : à compléter.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-heading text-2xl font-bold">Finalités et bases légales</h2>
          <ul className="mt-2 list-disc pl-5 text-base text-muted-foreground">
            <li>Liste d’attente : enregistrer l’email ou le numéro WhatsApp fourni pour annoncer le lancement — base légale : à compléter.</li>
            <li>Mesure d’audience : comprendre la fréquentation du site — base légale : consentement, demandé via la bannière avant tout dépôt de traceur.</li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-heading text-2xl font-bold">Destinataires et transferts</h2>
          <p className="mt-2 text-base text-muted-foreground">
            Hébergement et stockage : Cloudflare (Workers et D1). Analyse d’audience : PostHog, dont les données sont hébergées aux États-Unis (US Cloud). Aucune autre donnée n’est transmise à ces outils : le formulaire n’envoie ni email ni numéro à PostHog.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-heading text-2xl font-bold">Durées de conservation</h2>
          <p className="mt-2 text-base text-muted-foreground">
            Le choix de consentement est conservé 6 mois dans le stockage local du navigateur. Les données de la liste d’attente sont conservées jusqu’au lancement puis 12 mois, sauf demande de suppression. Les événements d’analyse sont conservés selon la configuration du projet PostHog : à compléter.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-heading text-2xl font-bold">Vos droits</h2>
          <p className="mt-2 text-base text-muted-foreground">
            Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation et d’opposition, ainsi que du droit de retirer votre consentement à tout moment. Pour exercer ces droits : à compléter. Vous pouvez également introduire une réclamation auprès de la CNIL ou de l’autorité compétente : à compléter.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-heading text-2xl font-bold">Témoins et consentement</h2>
          <p className="mt-2 text-base text-muted-foreground">
            La clé de stockage du choix est <code>prayerpoint-consent</code> ; elle contient uniquement votre choix « analytics : vrai/faux ». Les traceurs PostHog ne sont activés qu’après acceptation et sont désactivés par défaut.
          </p>
        </section>

        <a href="/" className="mt-12 inline-block font-semibold text-primary underline underline-offset-2">
          Retour à l’accueil
        </a>
      </article>
    </main>
  );
}
