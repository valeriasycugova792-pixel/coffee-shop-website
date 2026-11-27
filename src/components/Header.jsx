import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { settings } from '../content/index.js';
import './Header.css';

export const NAV = [
  { to: '/menu', label: 'Меню' },
  { to: '/about', label: 'О кофейне' },
  { to: '/#popular', label: 'Фавориты' },
  { to: '/#gallery', label: 'Галерея' },
  { to: '/#reviews', label: 'Отзывы' },
  { to: '/#contacts', label: 'Контакты' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  // фон шапки появляется после небольшой прокрутки
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // мобильное меню закрывается при переходе
  useEffect(() => setOpen(false), [pathname, hash]);

  // пока меню открыто — страница под ним не прокручивается, Esc закрывает
  useEffect(() => {
    document.body.classList.toggle('is-locked', open);
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isActive = (to) => !to.includes('#') && pathname === to;

  return (
    <>
      <header className={`header${scrolled || open ? ' is-scrolled' : ''}`}>
        <div className="header__bar">
          <Link className="logo" to="/" aria-label={`${settings.brand} — на главную`}>
            {settings.brand}
          </Link>

          <nav className="nav" aria-label="Основная навигация">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`nav__link${isActive(item.to) ? ' is-active' : ''}`}
                aria-current={isActive(item.to) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header__right">
            <Link className="btn header__cta" to="/#contacts">
              Найти нас
            </Link>
            <button
              type="button"
              className={`burger${open ? ' is-open' : ''}`}
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <i />
              <i />
            </button>
          </div>
        </div>
      </header>

      {/* Мобильное меню на весь экран */}
      <div id="mobile-nav" className={`mnav${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <nav className="mnav__links" aria-label="Мобильная навигация">
          {NAV.map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              className="mnav__link"
              style={{ transitionDelay: open ? `${0.08 + i * 0.05}s` : '0s' }}
              tabIndex={open ? 0 : -1}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mnav__foot">
          <Link className="btn btn--primary" to="/#contacts" tabIndex={open ? 0 : -1}>
            Найти нас
          </Link>
          <span>
            {settings.address} · {settings.hours}
          </span>
        </div>
      </div>
    </>
  );
}
