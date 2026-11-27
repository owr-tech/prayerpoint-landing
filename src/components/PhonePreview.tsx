function Pin() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 22C12 22 5 14.5 5 9.5A7 7 0 0 1 19 9.5C19 14.5 12 22 12 22Z"
        fill="#D62828"
      />
      <circle cx="12" cy="9.5" r="2.5" fill="#FFFFFF" />
    </svg>
  );
}

export function PhonePreview() {
  return (
    <div className="phone" aria-label="Aperçu de l'application">
      <div className="phone-header">
        <h3>Points</h3>
        <span className="phone-add" aria-hidden="true">+</span>
      </div>
      <div className="phone-search">Quartier ou ville</div>
      <div className="phone-filters"><span className="active">Carte</span><span>Liste</span><span>15 km</span></div>
      <div className="phone-map">
        <span className="phone-pin pin-one"><Pin /></span>
        <span className="phone-pin pin-two"><Pin /></span>
        <span className="phone-pin pin-three"><Pin /></span>
      </div>
      <div className="phone-daily">
        <div className="phone-daily-label">Requête du jour · Matthieu 6:33</div>
        <div>Que ma famille cherche d'abord le royaume de Dieu.</div>
        <button type="button">Je prie</button>
      </div>
      <div className="phone-point">
        <Pin />
        <div className="phone-point-text">
          <strong>Point de Tokoin</strong>
          <span>800 m · 24 membres</span>
        </div>
        <button type="button" className="phone-join">Rejoindre</button>
      </div>
      <div className="phone-point">
        <Pin />
        <div className="phone-point-text">
          <strong>Point de Bè-Kpota</strong>
          <span>2,4 km · 31 membres</span>
        </div>
        <span className="phone-member">Membre</span>
      </div>
      <nav className="phone-nav" aria-label="Navigation de l'application">
        <span className="active">Points</span><span>Communautés</span><span>Requêtes</span>
        <span>Prédications</span><span>Profil</span>
      </nav>
    </div>
  );
}
