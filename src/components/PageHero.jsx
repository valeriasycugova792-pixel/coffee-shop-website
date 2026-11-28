import { Link } from 'react-router-dom';
import './PageHero.css';

// Первый экран внутренних страниц: фото, «хлебные крошки», заголовок
export default function PageHero({ eyebrow, title, text, image, imagePosition = '50% 50%', crumb }) {
  return (
    <section className="page-hero on-photo">
      <div className="page-hero__bg" aria-hidden="true">
        <img src={image} alt="" style={{ objectPosition: imagePosition }} fetchpriority="high" />
      </div>
      <div className="wrap page-hero__inner">
        <nav className="crumbs" aria-label="Хлебные крошки">
          <Link to="/">Главная</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        {eyebrow && <span className="eyebrow page-hero__eyebrow">{eyebrow}</span>}
        <h1 className="h1 page-hero__title">{title}</h1>
        {text && <p className="lead page-hero__text">{text}</p>}
      </div>
    </section>
  );
}
