import { useEffect, useRef, useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import MenuTabs from '../components/menu/MenuTabs.jsx';
import MenuList from '../components/menu/MenuList.jsx';
import Cashback from '../components/sections/Cashback.jsx';
import { menu, settings } from '../content/index.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { prefersReducedMotion } from '../hooks/useInView.js';
import './pages.css';

/*
  Страница «Меню»: все категории сразу, одна под другой.
  Сверху «липкая» строка категорий в стиле вкладок макета —
  нажатие прокручивает к разделу, а при прокрутке подсвечивается текущий раздел.
*/
export default function MenuPage() {
  usePageMeta(
    `Меню — ${settings.brand}`,
    `Меню кофейни ${settings.brand}: кофе, чай и матча, другие напитки и десерты. Цены в тенге.`
  );

  const { page, categories } = menu;
  const [active, setActive] = useState(0);
  const lockRef = useRef(false);
  const sectionRefs = useRef([]);

  // подсветка категории, которая сейчас на экране
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        if (lockRef.current) return;
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index));
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sectionRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = (i) => {
    setActive(i);
    lockRef.current = true;
    sectionRefs.current[i]?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    setTimeout(() => {
      lockRef.current = false;
    }, 900);
  };

  return (
    <>
      <PageHero eyebrow={page.eyebrow} title={page.title} text={page.text} image={page.image} crumb="Меню" />

      <div className="light menu-page">
        <div className="menu-page__bar">
          <div className="wrap">
            <MenuTabs categories={categories} active={active} onChange={goTo} mode="nav" className="tabs-wrap--bleed" />
          </div>
        </div>

        <div className="wrap">
          {categories.map((cat, i) => (
            <section
              key={cat.id}
              id={cat.id}
              data-index={i}
              ref={(el) => (sectionRefs.current[i] = el)}
              className={`category${i % 2 ? ' category--reverse' : ''}`}
              aria-labelledby={`cat-title-${cat.id}`}
            >
              <Reveal variant={i % 2 ? 'right' : 'left'} className="category__media">
                <img src={cat.image} alt={cat.imageAlt} loading={i === 0 ? 'eager' : 'lazy'} />
              </Reveal>

              <Reveal className="category__body">
                <span className="category__num">
                  {String(i + 1).padStart(2, '0')} / {String(categories.length).padStart(2, '0')}
                </span>
                <h2 className="h2" id={`cat-title-${cat.id}`}>
                  {cat.name}
                </h2>
                {cat.description && <p className="category__desc">{cat.description}</p>}
                <div className="category__card">
                  <MenuList items={cat.items} />
                </div>
              </Reveal>
            </section>
          ))}

          <div className="menu-page__cashback">
            <Cashback />
          </div>
        </div>
      </div>
    </>
  );
}
