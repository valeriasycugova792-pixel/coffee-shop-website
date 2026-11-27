import { formatPrice } from '../../content/index.js';

// Список позиций: название, описание и цена
export default function MenuList({ items, className = '' }) {
  return (
    <ul className={`menu-list ${className}`}>
      {items.map((item) => (
        <li className="menu-item" key={item.name}>
          <div>
            <b className="menu-item__name">{item.name}</b>
            {item.description && <small className="menu-item__desc">{item.description}</small>}
          </div>
          <span className="menu-item__price">{formatPrice(item.price)}</span>
        </li>
      ))}
    </ul>
  );
}
