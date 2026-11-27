import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta.js';
import './pages.css';

export default function NotFound() {
  usePageMeta('Страница не найдена — MERÀ');

  return (
    <section className="not-found">
      <div className="wrap">
        <span className="eyebrow">Ошибка 404</span>
        <h1 className="not-found__title">
          Кажется, эта чашка <em>пуста</em>
        </h1>
        <p>Такой страницы нет. Но кофе у нас точно есть.</p>
        <div className="cta-band__actions">
          <Link className="btn btn--primary" to="/">
            На главную
          </Link>
          <Link className="btn btn--ghost" to="/menu">
            Смотреть меню
          </Link>
        </div>
      </div>
    </section>
  );
}
