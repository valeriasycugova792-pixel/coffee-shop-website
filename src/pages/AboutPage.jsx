import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import About from '../components/sections/About.jsx';
import Atmo from '../components/sections/Atmo.jsx';
import Gallery from '../components/sections/Gallery.jsx';
import Principles from '../components/sections/Principles.jsx';
import { about, gallery, settings } from '../content/index.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import './pages.css';

// Страница «О нас»: история, принципы, атмосфера, галерея, приглашение в гости
export default function AboutPage() {
  usePageMeta(
    `О кофейне · ${settings.brand}`,
    `История кофейни ${settings.brand} на ${settings.address}: во что мы верим и какой хотим видеть каждую вашу паузу.`,
    'about'
  );

  const { hero, story, values, atmo, cta } = about;

  return (
    <>
      <PageHero
        className="page-hero--coffee"
        eyebrow={hero.eyebrow}
        title={hero.title}
        text={hero.text}
      />

      <About data={{ ...story, sign: settings.tagline }} />

      <Principles data={values} />

      <Atmo data={atmo} />

      <Gallery title={about.gallery.title} images={gallery} />

      <section className="cta-band section">
        <Reveal className="wrap cta-band__inner">
          <span className="eyebrow">{settings.address} · {settings.hours}</span>
          <h2 className="h2 h2--center">{cta.title}</h2>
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
