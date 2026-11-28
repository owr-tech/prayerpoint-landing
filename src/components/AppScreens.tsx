import type { ReactNode } from 'react';
import { LABELS } from '../lib/i18n';
import { useLocale } from '../lib/locale';

const SCREEN_STYLE = {
  width: 390,
  height: 844,
  boxSizing: 'border-box' as const,
  position: 'relative' as const,
  overflow: 'hidden' as const,
  fontFamily: 'Inter, sans-serif',
  color: '#1A1A1A',
  background: '#fff',
};

const NAV_TABS = ['Points', 'Communautés', 'Requêtes', 'Prédications', 'Profil'];

function BottomNav({ active }: { active: string }) {
  return (
    <nav style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 72, display: 'flex', borderTop: '1px solid #E3E3E3', background: '#fff' }}>
      {NAV_TABS.map((tab) => (
        <button
          key={tab}
          style={{
            flex: 1,
            border: 0,
            borderTop: tab === active ? '3px solid #D62828' : '3px solid transparent',
            background: '#fff',
            color: tab === active ? '#D62828' : '#6B6B6B',
            font: '600 12px Inter, sans-serif',
            minHeight: 44,
          }}
        >
          {tab}
        </button>
      ))}
    </nav>
  );
}

function PhoneFrame({
  caption,
  detail,
  featured = false,
  children,
}: {
  caption: string;
  detail: string;
  featured?: boolean;
  children: ReactNode;
}) {
  return (
    <figure className={`m-0 flex flex-col items-center gap-5 text-center phone-figure${featured ? ' phone-figure--featured' : ''}`}>
      <div
        data-featured={featured ? 'true' : undefined}
        className={featured ? 'phone-frame phone-frame--featured' : 'phone-frame phone-frame--small'}
        style={{
          background: '#1A1A1A',
          borderRadius: featured ? 43 : 35,
          padding: 10,
          boxShadow: featured
            ? '0 0 0 6px #FFC72C,0 24px 48px rgba(0,0,0,.25)'
            : '0 16px 32px rgba(0,0,0,.18)',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            width: featured ? 312 : 242,
            height: featured ? 675 : 523,
            borderRadius: featured ? 36 : 28,
            overflow: 'hidden',
            position: 'relative',
            background: '#fff',
          }}
        >
          <div className={featured ? 'phone-screen phone-screen--featured' : 'phone-screen phone-screen--small'} style={{ width: 390, height: 844, transform: `scale(${featured ? 0.8 : 0.62})`, transformOrigin: '0 0' }}>
            <div style={SCREEN_STYLE}>{children}</div>
          </div>
        </div>
      </div>
      <figcaption>
        <div style={{ font: '600 20px Poppins, sans-serif' }}>{caption}</div>
        <div style={{ marginTop: 4, fontSize: 15, color: '#1A1A1A' }}>{detail}</div>
      </figcaption>
    </figure>
  );
}

function CommunityScreen() {
  return (
    <>
      <div style={{ padding: '16px 20px 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button aria-label="Retour" style={{ width: 44, height: 44, border: 0, background: 'none', fontSize: 24, color: '#D62828' }}>←</button>
          <div>
            <h1 style={{ margin: 0, font: '700 24px Poppins, sans-serif' }}>Point Esplanade</h1>
            <div style={{ fontSize: 13, color: '#6B6B6B' }}>2,4 km · 18 membres</div>
          </div>
        </div>
        <div style={{ background: '#D62828', color: '#fff', borderRadius: 16, padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ font: '600 12px Inter, sans-serif' }}>PROCHAINE RENCONTRE</div>
            <div style={{ font: '700 22px Poppins, sans-serif' }}>Samedi, 17 h</div>
          </div>
          <button style={{ height: 44, padding: '0 22px', border: 0, borderRadius: 22, background: '#FFC72C', color: '#1A1A1A', font: '600 15px Poppins, sans-serif' }}>Je viens</button>
        </div>
        <div style={{ display: 'flex', borderBottom: '1px solid #E3E3E3' }}>
          <button style={{ flex: 1, height: 44, border: 0, borderBottom: '3px solid #D62828', background: 'none', color: '#D62828', font: '600 13px Inter, sans-serif' }}>Requêtes</button>
          <button style={{ flex: 1, height: 44, border: 0, background: 'none', color: '#6B6B6B', font: '600 13px Inter, sans-serif' }}>Prédications</button>
          <button style={{ flex: 1, height: 44, border: 0, background: 'none', color: '#6B6B6B', font: '600 13px Inter, sans-serif' }}>Membres</button>
          <button style={{ flex: 1, height: 44, border: 0, background: 'none', color: '#6B6B6B', font: '600 13px Inter, sans-serif' }}>Infos</button>
        </div>
        <div style={{ background: '#F5F5F5', borderRadius: 16, padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 36, height: 36, borderRadius: '50%', background: '#E3E3E3' }} />
            <b style={{ fontSize: 14 }}>Anonyme</b>
            <span style={{ marginLeft: 'auto', background: '#fff', borderRadius: 12, padding: '4px 10px', font: '600 12px Inter, sans-serif' }}>Santé</span>
          </div>
          <div style={{ fontSize: 15, lineHeight: 1.4 }}>Prions pour la guérison d'un proche.</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13, color: '#6B6B6B' }}>12 personnes prient</span>
            <button style={{ height: 44, padding: '0 22px', border: 0, borderRadius: 22, background: '#D62828', color: '#fff', font: '600 14px Poppins, sans-serif' }}>J'ai prié</button>
          </div>
        </div>
        <div style={{ background: '#F5F5F5', borderRadius: 16, padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 36, height: 36, borderRadius: '50%', background: '#D62828', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: '600 13px Inter, sans-serif' }}>EM</span>
            <b style={{ fontSize: 14 }}>Esther M.</b>
            <span style={{ marginLeft: 'auto', background: '#fff', borderRadius: 12, padding: '4px 10px', font: '600 12px Inter, sans-serif' }}>Orientation</span>
          </div>
          <div style={{ fontSize: 15, lineHeight: 1.4 }}>Merci de prier pour mon entretien de lundi.</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13, color: '#6B6B6B' }}>5 personnes prient</span>
            <button style={{ height: 44, padding: '0 22px', border: '2px solid #D62828', borderRadius: 22, background: '#fff', color: '#D62828', font: '600 14px Poppins, sans-serif' }}>Je prie</button>
          </div>
        </div>
      </div>
      <button style={{ position: 'absolute', right: 20, bottom: 88, height: 52, padding: '0 22px', border: 0, borderRadius: 26, background: '#D62828', color: '#fff', font: '600 15px Poppins, sans-serif', boxShadow: '0 4px 12px rgba(0,0,0,.2)' }}>+ Nouvelle requête</button>
      <BottomNav active="Communautés" />
    </>
  );
}

function PrayerPointsScreen() {
  return (
    <>
      <div style={{ padding: '24px 20px 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" role="img" aria-label="Logo Prayerpoint" style={{ color: '#D62828' }}>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            <text x="12" y="14.3" textAnchor="middle" fontFamily="Poppins, sans-serif" fontWeight="800" fontSize="10.5" fill="currentColor">P</text>
          </svg>
          <h1 style={{ margin: 0, font: '700 28px Poppins, sans-serif' }}>Points de prière</h1>
        </div>
        <input aria-label="Rechercher un point de prière" placeholder="Rechercher un point" style={{ height: 48, border: 0, borderRadius: 24, background: '#F5F5F5', padding: '0 18px', font: '400 15px Inter, sans-serif', boxSizing: 'border-box' }} readOnly />
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ height: 40, padding: '0 16px', border: 0, borderRadius: 20, font: '600 14px Inter, sans-serif', background: '#F5F5F5', color: '#1A1A1A' }}>5 km</button>
          <button style={{ height: 40, padding: '0 16px', border: 0, borderRadius: 20, font: '600 14px Inter, sans-serif', background: '#F5F5F5', color: '#1A1A1A' }}>10 km</button>
          <button style={{ height: 40, padding: '0 16px', border: 0, borderRadius: 20, font: '600 14px Inter, sans-serif', background: '#D62828', color: '#fff' }}>15 km</button>
        </div>
        <div style={{ height: 140, borderRadius: 16, background: '#F5F5F5', position: 'relative', color: '#6B6B6B', font: '500 13px Inter, sans-serif', padding: 12, boxSizing: 'border-box' }}>
          Carte · rayon de 15 km max
          <span style={{ position: 'absolute', left: 70, top: 70, width: 18, height: 18, borderRadius: '50%', background: '#D62828' }} />
          <span style={{ position: 'absolute', left: 200, top: 52, width: 18, height: 18, borderRadius: '50%', background: '#D62828' }} />
          <span style={{ position: 'absolute', left: 290, top: 92, width: 18, height: 18, borderRadius: '50%', background: '#D62828' }} />
        </div>
        <div style={{ background: '#D62828', color: '#fff', borderRadius: 16, padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ font: '600 12px Inter, sans-serif' }}>REQUÊTE DU JOUR · MATTHIEU 6:33</span>
          <span style={{ font: '600 17px/1.35 Poppins, sans-serif' }}>Prions pour que notre quartier cherche d'abord le royaume de Dieu.</span>
          <button style={{ alignSelf: 'flex-start', height: 44, padding: '0 24px', border: 0, borderRadius: 22, background: '#FFC72C', color: '#1A1A1A', font: '600 15px Poppins, sans-serif' }}>Je prie</button>
        </div>
        <div style={{ background: '#F5F5F5', borderRadius: 16, padding: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ font: '600 16px Poppins, sans-serif' }}>Point Esplanade</div>
            <div style={{ fontSize: 13, color: '#6B6B6B' }}>2,4 km · 18 membres</div>
          </div>
          <button style={{ height: 44, padding: '0 20px', border: 0, borderRadius: 22, background: '#D62828', color: '#fff', font: '600 14px Poppins, sans-serif' }}>Rejoindre</button>
        </div>
        <div style={{ background: '#F5F5F5', borderRadius: 16, padding: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ font: '600 16px Poppins, sans-serif' }}>Point Marché</div>
            <div style={{ fontSize: 13, color: '#6B6B6B' }}>6,1 km · 7 membres</div>
          </div>
          <button style={{ height: 44, padding: '0 20px', border: 0, borderRadius: 22, background: '#D62828', color: '#fff', font: '600 14px Poppins, sans-serif' }}>Rejoindre</button>
        </div>
      </div>
      <BottomNav active="Points" />
    </>
  );
}

function RequestScreen() {
  return (
    <>
      <div style={{ position: 'absolute', left: 20, right: 20, bottom: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button style={{ height: 52, border: '2px solid #D62828', borderRadius: 26, background: '#fff', color: '#D62828', font: '600 16px Poppins, sans-serif' }}>Trouver un verset</button>
        <button style={{ height: 52, border: 0, borderRadius: 26, background: '#D62828', color: '#fff', font: '600 16px Poppins, sans-serif' }}>Publier</button>
      </div>
      <div style={{ padding: '16px 20px 0', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <button aria-label="Retour" style={{ width: 44, height: 44, border: 0, background: 'none', fontSize: 24, color: '#D62828' }}>←</button>
          <h1 style={{ margin: 0, font: '700 26px Poppins, sans-serif' }}>Nouvelle requête</h1>
        </div>
        <div style={{ display: 'flex', background: '#F5F5F5', borderRadius: 26, padding: 4 }}>
          <button style={{ flex: 1, height: 44, border: 0, borderRadius: 22, background: '#D62828', color: '#fff', font: '600 14px Inter, sans-serif' }}>Personnelle</button>
          <button style={{ flex: 1, height: 44, border: 0, borderRadius: 22, background: 'none', color: '#6B6B6B', font: '600 14px Inter, sans-serif' }}>Pour quelqu'un d'autre</button>
        </div>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, font: '600 13px Inter, sans-serif', color: '#6B6B6B' }}>
          Ta requête
          <textarea placeholder="Écris ta requête de prière…" style={{ height: 120, border: 0, borderRadius: 16, background: '#F5F5F5', padding: 14, font: '400 15px Inter, sans-serif', resize: 'none' }} readOnly />
          <span style={{ alignSelf: 'flex-end', fontWeight: 500 }}>0 / 500</span>
        </label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button style={{ height: 40, padding: '0 16px', border: 0, borderRadius: 20, font: '600 14px Inter, sans-serif', background: '#D62828', color: '#fff' }}>Santé</button>
          <button style={{ height: 40, padding: '0 16px', border: 0, borderRadius: 20, font: '600 14px Inter, sans-serif', background: '#F5F5F5', color: '#1A1A1A' }}>Finances</button>
          <button style={{ height: 40, padding: '0 16px', border: 0, borderRadius: 20, font: '600 14px Inter, sans-serif', background: '#F5F5F5', color: '#1A1A1A' }}>Voyage</button>
          <button style={{ height: 40, padding: '0 16px', border: 0, borderRadius: 20, font: '600 14px Inter, sans-serif', background: '#F5F5F5', color: '#1A1A1A' }}>Orientation</button>
          <button style={{ height: 40, padding: '0 16px', border: 0, borderRadius: 20, font: '600 14px Inter, sans-serif', background: '#F5F5F5', color: '#1A1A1A' }}>Famille</button>
        </div>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, font: '600 13px Inter, sans-serif', color: '#6B6B6B' }}>
          Visibilité
          <select style={{ height: 48, border: 0, borderRadius: 16, background: '#F5F5F5', padding: '0 14px', font: '400 15px Inter, sans-serif' }} defaultValue="Ma communauté">
            <option>Ma communauté</option>
            <option>Toutes les personnes de la zone</option>
          </select>
        </label>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <div style={{ font: '600 16px Poppins, sans-serif' }}>Anonyme</div>
            <div style={{ fontSize: 13, color: '#6B6B6B' }}>Les autres membres ne voient pas ton nom ; les modérateurs le voient.</div>
          </div>
          <input type="checkbox" aria-label="Anonyme" defaultChecked style={{ width: 28, height: 28, accentColor: '#D62828' }} readOnly />
        </div>
      </div>
    </>
  );
}

export function AppScreens() {
  const { locale } = useLocale();
  const labels = LABELS[locale];

  return (
    <section className="flex flex-col items-center gap-3 bg-[#FFF1BF] px-5 py-16 text-center sm:px-20 sm:py-[72px] lg:mt-[127px] lg:h-[1060px]">
      <h2 className="m-0 font-heading text-[32px] font-bold sm:text-[40px]">{labels.screensTitle}</h2>
      <p className="mt-0 mb-7 text-base text-[#1A1A1A] sm:text-[18px]">
        {labels.screensSubtitle}
      </p>
      <div className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:gap-14">
        <PhoneFrame caption={labels.screenCaptionCommunity} detail={labels.screenDetailCommunity}>
          <CommunityScreen />
        </PhoneFrame>
        <PhoneFrame featured caption={labels.screenCaptionPoints} detail={labels.screenDetailPoints}>
          <PrayerPointsScreen />
        </PhoneFrame>
        <PhoneFrame caption={labels.screenCaptionRequest} detail={labels.screenDetailRequest}>
          <RequestScreen />
        </PhoneFrame>
      </div>
    </section>
  );
}
