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

      <About data={{ ...story, sign: settings.tagline }} reverse />

      <section className="surface-oat section">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <span className="eyebrow">{values.eyebrow}</span>
              <h2 className="h2">{values.title}</h2>
            </div>
          </Reveal>
          <ol className="values">
            {values.items.map((v, i) => (
              <Reveal as="li" key={v.title} className="value" delay={i * 0.12}>
                <span className="value__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{v.title}</h3>
                <p className="text-soft">{v.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Atmo data={atmo} />

      <Gallery title={about.gallery.title} images={gallery} />

      <section className="surface-dark section cta-band">
        <Reveal className="wrap cta-band__inner">
          <div>
            <span className="eyebrow">
              {settings.address} · {settings.hours}
            </span>
            <h2 className="h2">{cta.title}</h2>
            <p className="text-soft cta-band__text">{cta.text}</p>
          </div>
          <div className="cta-band__actions">
            <a className="btn btn--primary" href={settings.routeUrl} target="_blank" rel="noopener noreferrer">
              {cta.primaryButton} <span className="btn__arrow">→</span>
            </a>
            <Link className="btn btn--outline" to="/menu">
              {cta.secondaryButton}
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
