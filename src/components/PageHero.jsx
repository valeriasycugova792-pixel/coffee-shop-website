import { Link } from 'react-router-dom';
import './PageHero.css';

// Первый экран внутренних страниц: однотонный тёмный фон, «хлебные крошки», заголовок.
// Фото на фоне убрано намеренно: чистый однотонный цвет выглядит спокойнее и не спорит с текстом.
export default function PageHero({ eyebrow, title, text, crumb }) {
  return (
    <section className="page-hero">
      <div className="wrap page-hero__inner">
        <nav className="crumbs" aria-label="Хлебные крошки">
          <Link to="/">Главная</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
        {eyebrow && <span className="eyebrow page-hero__eyebrow">{eyebrow}</span>}
        <h1 className="page-hero__title">{title}</h1>
        {text && <p className="page-hero__text">{text}</p>}
      </div>
    </section>
  );
}
