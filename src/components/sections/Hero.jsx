import { Link } from 'react-router-dom';
import { home, typo } from '../../content/index.js';
import './Hero.css';

export default function Hero() {
  const h = home.hero;
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <img src={h.image} alt="" fetchpriority="high" />
      </div>
      <i className="hero__glow hero__glow--1" aria-hidden="true" />
      <i className="hero__glow hero__glow--2" aria-hidden="true" />

      <div className="hero__inner">
        <span className="eyebrow hero__eyebrow">{h.eyebrow}</span>
        <h1 className="hero__title">
          {typo(`${h.titleStart} `)}
          <em>{h.titleAccent}</em>
        </h1>
        <p className="hero__text">{h.text}</p>
        <div className="hero__actions">
          <Link className="btn btn--primary" to="/#menu">
            {h.primaryButton}
          </Link>
          <Link className="btn btn--ghost" to="/#contacts">
            {h.secondaryButton}
          </Link>
        </div>
      </div>

      <Link className="scrollhint" to="/#about" aria-label="Прокрутить вниз">
        <span>Scroll</span>
        <i />
      </Link>
    </section>
  );
}
