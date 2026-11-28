import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../Reveal.jsx';
import MenuTabs from './MenuTabs.jsx';
import MenuList from './MenuList.jsx';
import { home, menu } from '../../content/index.js';
import './Menu.css';

/*
  Блок «Меню» на главной: вкладки категорий, под ними — список позиций и фото.
  Без карточки-подложки: позиции разделены тонкими линиями, фото — на всю высоту списка.
*/
export default function MenuSection() {
  const [active, setActive] = useState(0);
  const categories = menu.categories;

  return (
    <section className="surface-milk section" id="menu">
      <div className="wrap">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">Что мы готовим</span>
            <h2 className="h2">{home.menu.title}</h2>
          </div>
          <Link className="lnk" to="/menu">
            {home.menu.link.replace(/\s*→\s*$/, '')} <span aria-hidden="true">→</span>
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
                  {cat.description && <p className="text-soft">{cat.description}</p>}
                </div>
                <MenuList items={cat.items} />
              </div>
              <div className="photo menu-panel__photo">
                <img src={cat.image} alt={cat.imageAlt} loading="lazy" />
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
