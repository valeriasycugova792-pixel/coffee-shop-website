import { Link } from 'react-router-dom';
import { home, typo, settings } from '../../content/index.js';
import './Hero.css';

// Первый экран: фото интерьера, текст слева внизу — как обложка журнала
export default function Hero() {
  const h = home.hero;
  return (
    <section className="hero on-photo" id="top">
      <div className="hero__bg" aria-hidden="true">
        <img src={h.image} alt="" fetchpriority="high" />
      </div>

      <div className="wrap hero__inner">
        <span className="eyebrow hero__eyebrow">{h.eyebrow}</span>
        <h1 className="h1 hero__title">
          {typo(`${h.titleStart} `)}
          <em>{h.titleAccent}</em>
        </h1>
        <div className="hero__row">
          <p className="lead hero__text">{h.text}</p>
          <div className="hero__actions">
            <Link className="btn btn--primary" to="/#menu">
              {h.primaryButton} <span className="btn__arrow">→</span>
            </Link>
            <Link className="btn btn--outline" to="/#contacts">
              {h.secondaryButton}
            </Link>
          </div>
        </div>
        <div className="hero__meta">
          <span>{settings.address}</span>
          <span>Ежедневно {settings.hours}</span>
        </div>
      </div>
    </section>
  );
}
