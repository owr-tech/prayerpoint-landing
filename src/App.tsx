import raw from '../content/app-info.md?raw';
import { parseAppInfo } from './lib/appInfo';
import { BrandMark } from './components/BrandMark';
import { PhonePreview } from './components/PhonePreview';
import { WaitlistForm } from './components/WaitlistForm';
import './App.css';

const info = parseAppInfo(raw);
const copy = (key: string, fallback: string) => info.copy[key] ?? fallback;

export default function App() {
  return (
    <main className="page">
      <header className="topbar">
        <span className="brand"><BrandMark /> Prayerpoint</span>
        <span className="topbar-note">{copy('topbarNote', 'BIENTÔT SUR ANDROID ET iOS')}</span>
      </header>

      <section className="hero">
        <p className="eyebrow">{copy('eyebrow', "LISTE D'ATTENTE")}</p>
        <h1>
          {copy('headline', 'Viens, prions')} <span>{copy('headlineAccent', 'ensemble.')}</span>
        </h1>
        <p className="intro">{copy('intro', info.tagline)}</p>
        <WaitlistForm
          ctaLabel={info.ctaLabel}
          placeholder={copy('formPlaceholder', 'ton email ou ton numéro WhatsApp')}
          invalidMessage={copy('invalidMessage', 'Saisis un email ou un numéro WhatsApp valide.')}
          successMessage={copy('successMessage', 'Tu es sur la liste — on te prévient bientôt.')}
        />
      </section>

      <section className="facts" aria-label="En bref">
        {info.features.map((fact, index) => (
          <div className="fact" key={index}>
            <strong>{String(index + 1).padStart(2, '0')}</strong>
            <span>{fact}</span>
          </div>
        ))}
      </section>

      <section className="preview">
        <p className="eyebrow dark">DANS L'APPLICATION</p>
        <h2>{copy('previewTitle', 'Un point de prière près de chez toi.')}</h2>
        <PhonePreview />
      </section>

      <section className="values" aria-label="Nos valeurs">
        {info.values.map((value) => (
          <article className="value" key={value.title}>
            <h3>{value.title}</h3>
            <p>{value.body}</p>
          </article>
        ))}
      </section>

      <section className="about" aria-label="À propos">
        <h2>À propos</h2>
        {info.about.map((block, index) => {
          if (block.kind === 'heading') return <h3 key={index}>{block.text}</h3>;
          if (block.kind === 'lead') return <p className="lead" key={index}>{block.text}</p>;
          if (block.kind === 'list') {
            return (
              <ul key={index}>
                {block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}
              </ul>
            );
          }
          return <p key={index}>{block.text}</p>;
        })}
      </section>

      <footer className="footer">
        <BrandMark />
        <span>{copy('footerNote', info.tagline)}</span>
      </footer>
    </main>
  );
}
