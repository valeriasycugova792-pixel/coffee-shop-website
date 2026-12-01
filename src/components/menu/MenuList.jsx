import { useState } from 'react';
import { formatPrice } from '../../content/index.js';
import MenuItemModal from './MenuItemModal.jsx';

// Список позиций: название, описание и цена. По нажатию на позицию открывается окно
// с подробностями: аллергены, происхождение зёрен, диетические варианты.
export default function MenuList({ items, category, className = '' }) {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <ul className={`menu-list ${className}`}>
        {items.map((item) => (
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

      {selected && <MenuItemModal item={selected} category={category} onClose={() => setSelected(null)} />}
    </>
  );
}
