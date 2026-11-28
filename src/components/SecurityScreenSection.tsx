import { LABELS } from '../lib/i18n';
import { useLocale } from '../lib/locale';

const NAV_TABS = ['Points', 'Communautés', 'Requêtes', 'Prédications', 'Profil'];

export function SecurityScreenSection() {
  const { locale } = useLocale();
  const labels = LABELS[locale];

  return (
    <section
      className="flex flex-col items-center gap-10 bg-[#FFF1BF] px-5 py-16 text-center sm:px-20 sm:py-[72px]"
    >
      <h2 className="font-heading text-[32px] font-bold sm:text-[40px]">{labels.securityTitle}</h2>
      <figure className="m-0 flex flex-col items-center gap-5 phone-figure phone-figure--featured">
        <div
          className="phone-frame phone-frame--featured"
          style={{
            background: '#1A1A1A',
            borderRadius: 43,
            padding: 10,
            boxShadow: '0 0 0 6px #FFC72C,0 24px 48px rgba(0,0,0,.25)',
          }}
        >
          <div
            aria-hidden="true"
            style={{
              width: 312,
              height: 675,
              borderRadius: 36,
              overflow: 'hidden',
              position: 'relative',
              background: '#fff',
            }}
          >
            <div className="phone-screen phone-screen--featured" style={{ width: 390, height: 844, transform: 'scale(0.8)', transformOrigin: '0 0' }}>
              <div
                style={{
                  width: 390,
                  height: 844,
                  boxSizing: 'border-box',
                  position: 'relative',
                  overflow: 'hidden',
                  fontFamily: 'Inter, sans-serif',
                  color: '#1A1A1A',
                  background: '#fff',
                }}
              >
                <div style={{ padding: '24px 20px 0', display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <h1 style={{ margin: 0, font: '700 28px Poppins, sans-serif' }}>Profil</h1>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <span
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: '50%',
                        background: '#D62828',
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        font: '700 26px Poppins, sans-serif',
                      }}
                    >
                      EM
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <div style={{ font: '700 22px Poppins, sans-serif' }}>Esther M.</div>
                      <div style={{ fontSize: 13, color: '#6B6B6B' }}>[VILLE] · [QUARTIER]</div>
                      <span
                        style={{
                          alignSelf: 'flex-start',
                          background: '#FFC72C',
                          color: '#1A1A1A',
                          borderRadius: 12,
                          padding: '3px 10px',
                          font: '600 12px Inter, sans-serif',
                        }}
                      >
                        En vérification
                      </span>
                    </div>
                  </div>
                  <section
                    style={{
                      background: '#F5F5F5',
                      borderRadius: 16,
                      padding: 16,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    <h2 style={{ margin: 0, font: '600 18px Poppins, sans-serif' }}>
                      Vérification d'identité
                    </h2>
                    <div style={{ font: '600 13px Inter, sans-serif', color: '#6B6B6B' }}>Pièce reçue</div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button
                        style={{
                          height: 40,
                          padding: '0 14px',
                          borderRadius: 20,
                          font: '600 13px Inter, sans-serif',
                          background: '#D62828',
                          color: '#fff',
                          border: 0,
                        }}
                      >
                        Carte d'identité
                      </button>
                      <button
                        style={{
                          height: 40,
                          padding: '0 14px',
                          borderRadius: 20,
                          font: '600 13px Inter, sans-serif',
                          background: '#fff',
                          color: '#1A1A1A',
                          border: '1px solid #E3E3E3',
                        }}
                      >
                        Passeport
                      </button>
                      <button
                        style={{
                          height: 40,
                          padding: '0 14px',
                          borderRadius: 20,
                          font: '600 13px Inter, sans-serif',
                          background: '#fff',
                          color: '#1A1A1A',
                          border: '1px solid #E3E3E3',
                        }}
                      >
                        Permis de conduire
                      </button>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: '50%',
                          boxSizing: 'border-box',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          font: '600 13px Inter, sans-serif',
                          background: '#D62828',
                          color: '#fff',
                        }}
                      >
                        ✓
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1A1A' }}>Pièce reçue</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: '50%',
                          boxSizing: 'border-box',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          font: '600 13px Inter, sans-serif',
                          background: '#fff',
                          border: '2px solid #D62828',
                          color: '#D62828',
                        }}
                      >
                        2
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: '#1A1A1A' }}>
                        Vérification en cours
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span
                        style={{
                          width: 26,
                          height: 26,
                          borderRadius: '50%',
                          boxSizing: 'border-box',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          font: '600 13px Inter, sans-serif',
                          background: '#E3E3E3',
                          color: '#6B6B6B',
                        }}
                      >
                        3
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 500, color: '#6B6B6B' }}>Compte vérifié</span>
                    </div>
                    <p style={{ margin: 0, fontSize: 13, lineHeight: 1.45, color: '#6B6B6B' }}>
                      Nous vérifions ta pièce. Tu seras prévenu dès qu'elle est validée. D'ici là, tu ne peux pas
                      créer de point de prière ni prêcher.
                    </p>
                    <button
                      style={{
                        height: 44,
                        border: '2px solid #D62828',
                        borderRadius: 22,
                        background: '#fff',
                        color: '#D62828',
                        font: '600 14px Poppins, sans-serif',
                      }}
                    >
                      Changer de pièce
                    </button>
                  </section>
                  <div>
                    {['Langue', 'Notifications', 'Confidentialité', 'CGU'].map((row) => (
                      <div
                        key={row}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          height: 48,
                          borderBottom: '1px solid #E3E3E3',
                          font: '500 15px Inter, sans-serif',
                        }}
                      >
                        <span>{row}</span>
                        <span style={{ color: '#6B6B6B' }}>›</span>
                      </div>
                    ))}
                  </div>
                </div>
                <nav
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 72,
                    display: 'flex',
                    borderTop: '1px solid #E3E3E3',
                    background: '#fff',
                  }}
                >
                  {NAV_TABS.map((tab) => (
                    <button
                      key={tab}
                      style={{
                        flex: 1,
                        border: 0,
                        borderTop: tab === 'Profil' ? '3px solid #D62828' : '3px solid transparent',
                        background: '#fff',
                        color: tab === 'Profil' ? '#D62828' : '#6B6B6B',
                        font: '600 12px Inter, sans-serif',
                        minHeight: 44,
                      }}
                    >
                      {tab}
                    </button>
                  ))}
                </nav>
              </div>
            </div>
          </div>
        </div>
        <figcaption style={{ font: '600 20px Poppins, sans-serif' }}>{labels.securityCaption}</figcaption>
      </figure>
    </section>
  );
}
