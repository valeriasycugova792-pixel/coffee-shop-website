import { Link, useSearchParams } from 'react-router-dom';
import { home, settings, typo } from '../../content/index.js';
import { useOpenStatus } from '../OpenStatus.jsx';
import { PinIcon } from '../Icons.jsx';
import './Hero.css';

// Две короткие строки под кнопками плавно сменяют друг друга: сначала «открыто до…», затем адрес.
// Никаких плашек: просто тихий текст, который не отвлекает от главных кнопок.
function HeroInfo() {
  const status = useOpenStatus();
  return (
    <div className="hero__info" aria-live="polite">
      {status && (
        <span className={`hero__info-item hero__info-item--${status.state}`}>
          <i className="hero__dot" aria-hidden="true" />
          {status.text}
        </span>
      )}
      <span className="hero__info-item">
        <PinIcon aria-hidden="true" />
        {settings.address}, {settings.city}
      </span>
    </div>
  );
}

// Две версии первого экрана:
//  · по умолчанию — интерьер кофейни с мягким размытием (как было);
//  · /?hero=window — фото гостей у окна в полном качестве (сохранённый вариант).
export default function Hero() {
  const h = home.hero;
  const [params] = useSearchParams();
  const windowVariant = params.get('hero') === 'window';
  const image = windowVariant && h.imageWindow ? h.imageWindow : h.image;

  return (
    <section className={`hero${windowVariant ? ' hero--window' : ''}`} id="top">
      <div className="hero__bg" aria-hidden="true">
        <img src={image} alt="" fetchpriority="high" />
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

        {/* главное действие — «Найти нас» (заливка), второстепенное — «Открыть меню» (контур) */}
        <div className="hero__actions">
          <Link className="btn btn--primary" to="/#contacts">
            {h.secondaryButton}
          </Link>
          <Link className="btn btn--ghost" to="/#menu">
            {h.primaryButton}
          </Link>
        </div>

        <HeroInfo />
      </div>
    </section>
  );
}
