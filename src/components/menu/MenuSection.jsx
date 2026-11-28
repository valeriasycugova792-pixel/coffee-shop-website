import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../Reveal.jsx';
import MenuTabs from './MenuTabs.jsx';
import MenuList from './MenuList.jsx';
import { home, menu } from '../../content/index.js';
import './Menu.css';

/*
  Блок «Меню» на главной: вкладки категорий + карточка со списком и фото.
  Все карточки лежат друг на друге в одной ячейке сетки, видна только выбранная.
  Поэтому все категории одной высоты (по самой длинной), карточка не «прыгает»,
  а фото всегда занимает плашку на всю высоту.
*/
export default function MenuSection() {
  const [active, setActive] = useState(0);
  const categories = menu.categories;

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

        <Reveal className="menu-panels">
          {categories.map((cat, i) => (
            <div
              key={cat.id}
              className={`menu-panel${i === active ? ' is-active' : ''}`}
              role="tabpanel"
              id={`menu-panel-${cat.id}`}
              aria-labelledby={`menu-tab-${cat.id}`}
              aria-hidden={i !== active}
            >
              <div className="menu-panel__body">
                <div className="menu-panel__head">
                  <h3 className="h3">{cat.name}</h3>
                  {cat.description && <p>{cat.description}</p>}
                </div>
                <MenuList items={cat.items} />
              </div>
              <div className="menu-panel__media">
                <img src={cat.image} alt={cat.imageAlt} loading="lazy" />
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
