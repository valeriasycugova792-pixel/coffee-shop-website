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
          <h2 className="h2 h2--caps">{home.menu.title}</h2>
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
              className={`menu-panel${i === active ? ' is-active' : ''}${cat.items.length <= 2 ? ' menu-panel--compact' : cat.items.length >= 6 ? ' menu-panel--tall' : ''}`}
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
                <MenuList items={cat.items} category={cat.name} />
              </div>
              <div className={`menu-panel__media${cat.imageFit ? ' menu-panel__media--fit' : ''}`} style={cat.imageBg ? { background: cat.imageBg } : undefined}>
                <img src={cat.image} alt={cat.imageAlt} loading="lazy" style={{ objectPosition: cat.imagePosition, objectFit: cat.imageFit }} />
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
