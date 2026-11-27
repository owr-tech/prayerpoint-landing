import raw from '../content/app-info.md?raw';
import { parseAppInfo } from './lib/appInfo';
import { WaitlistForm } from './components/WaitlistForm';
import './App.css';

const info = parseAppInfo(raw);

export default function App() {
  return (
    <main className="page">
      <section className="hero">
        <h1>{info.title}</h1>
        <p className="tagline">{info.tagline}</p>
        <WaitlistForm ctaLabel={info.ctaLabel} />
      </section>
      {info.features.length > 0 && (
        <section className="features" aria-label="Features">
          <h2>What to expect</h2>
          <ul>
            {info.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </section>
      )}
      {info.about.length > 0 && (
        <section className="about" aria-label="About">
          <h2>About</h2>
          {info.about.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </section>
      )}
    </main>
  );
}
