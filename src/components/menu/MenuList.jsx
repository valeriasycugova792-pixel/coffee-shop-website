import { useState } from 'react';
import { formatPrice } from '../../content/index.js';
import MenuItemModal from './MenuItemModal.jsx';

// Список позиций: название, описание и цена. По нажатию на позицию открывается окно
// с подробностями: аллергены, происхождение зёрен, диетические варианты.
export default function MenuList({ items, category, className = '', pageSize = 0 }) {
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState(0);
  const pages = pageSize > 0 ? Math.ceil(items.length / pageSize) : 1;
  const shown = pages > 1 ? items.slice(page * pageSize, page * pageSize + pageSize) : items;
  const go = (p) => setPage((p + pages) % pages);

  return (
    <>
      <ul className={`menu-list ${className}`}>
        {shown.map((item) => (
          <li className="menu-item" key={item.name}>
            <button
              type="button"
              className="menu-item__btn"
              onClick={() => setSelected(item)}
              aria-haspopup="dialog"
              aria-label={`${item.name}: подробнее об аллергенах и составе`}
            >
              <span className="menu-item__text">
                <b className="menu-item__name">{item.name}</b>
                {item.description && <small className="menu-item__desc">{item.description}</small>}
              </span>
              <span className="menu-item__price">{formatPrice(item.price)}</span>
            </button>
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <div className="menu-pager" aria-label="Листать меню">
          <button type="button" className="menu-pager__btn" onClick={() => go(page - 1)} aria-label="Предыдущие позиции">←</button>
          <span className="menu-pager__dots" role="tablist">
            {Array.from({ length: pages }, (_, i) => (
              <button type="button" key={i} role="tab" aria-selected={i === page} aria-label={`Страница ${i + 1}`} className={`menu-pager__dot${i === page ? ' is-active' : ''}`} onClick={() => go(i)} />
            ))}
          </span>
          <button type="button" className="menu-pager__btn" onClick={() => go(page + 1)} aria-label="Следующие позиции">→</button>
        </div>
      )}

      {selected && <MenuItemModal item={selected} category={category} onClose={() => setSelected(null)} />}
    </>
  );
}
