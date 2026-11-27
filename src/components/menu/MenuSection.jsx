import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../Reveal.jsx';
import MenuTabs from './MenuTabs.jsx';
import MenuList from './MenuList.jsx';
import { home, menu } from '../../content/index.js';
import './Menu.css';

// Блок «Меню» на главной: вкладки категорий + карточка со списком и фото
export default function MenuSection() {
  const [active, setActive] = useState(0);
  const categories = menu.categories;
  const cat = categories[active];

  // через пару секунд после загрузки тихо подгружаем фото остальных категорий,
  // чтобы при переключении вкладок картинка появлялась сразу
  useEffect(() => {
    const t = setTimeout(() => {
      categories.forEach((c) => {
        new Image().src = c.image;
      });
    }, 2500);
    return () => clearTimeout(t);
  }, [categories]);

  return (
    <section className="light section" id="menu">
      <div className="wrap">
        <Reveal className="menu-head">
          <h2 className="h2 h2--caps h2--line">{home.menu.title}</h2>
          <Link className="lnk" to="/menu">
            {home.menu.link}
          </Link>
        </Reveal>

        <Reveal>
          <MenuTabs categories={categories} active={active} onChange={setActive} className="tabs-wrap--bleed" />
        </Reveal>

        <Reveal>
          {/* key заставляет карточку заново проиграть анимацию при смене категории */}
          <div
            key={cat.id}
            className="menu-panel"
            role="tabpanel"
            id={`menu-panel-${cat.id}`}
            aria-labelledby={`menu-tab-${cat.id}`}
          >
            <MenuList items={cat.items} />
            <div className="menu-panel__media">
              <img src={cat.image} alt={cat.imageAlt} loading="lazy" />
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
