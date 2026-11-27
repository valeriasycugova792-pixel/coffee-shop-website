import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import About from '../components/sections/About.jsx';
import Atmo from '../components/sections/Atmo.jsx';
import Gallery from '../components/sections/Gallery.jsx';
import { about, gallery, settings } from '../content/index.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import './pages.css';

// Страница «О нас»: история, принципы, атмосфера, галерея, приглашение в гости
export default function AboutPage() {
  usePageMeta(
    `О кофейне — ${settings.brand}`,
    `История кофейни ${settings.brand} на ${settings.address}: во что мы верим и какой хотим видеть каждую вашу паузу.`
  );

  const { hero, story, values, atmo, cta } = about;

  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        text={hero.text}
        image={hero.image}
        imagePosition="50% 38%"
        crumb="О нас"
      />

      <About data={{ ...story, sign: settings.tagline }} />

      <section className="light section">
        <div className="wrap">
          <Reveal>
            <span className="eyebrow eyebrow--dark">{values.eyebrow}</span>
            <h2 className="h2 h2--line">{values.title}</h2>
          </Reveal>
          <div className="values">
            {values.items.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.14}>
                <div className="value">
                  <span className="value__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Atmo data={atmo} />

      <Gallery title={about.gallery.title} hint={about.gallery.hint} images={gallery} />

      <section className="cta-band section">
        <Reveal className="wrap cta-band__inner">
          <span className="eyebrow">{settings.address} · {settings.hours}</span>
          <h2 className="h2 h2--line h2--center">{cta.title}</h2>
          <p>{cta.text}</p>
          <div className="cta-band__actions">
            <a className="btn btn--primary" href={settings.routeUrl} target="_blank" rel="noopener noreferrer">
              {cta.primaryButton}
            </a>
            <Link className="btn btn--ghost" to="/menu">
              {cta.secondaryButton}
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
