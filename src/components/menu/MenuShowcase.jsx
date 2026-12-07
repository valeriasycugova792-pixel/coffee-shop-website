import { useRef, useState } from 'react';
import { formatPrice } from '../../content/index.js';
import MenuItemModal from './MenuItemModal.jsx';

/*
  Листание меню: одна позиция на экране, переключается стрелками, свайпом или клавишами ← →.
*/
export default function MenuShowcase({ items, category }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const n = items.length;
  if (!n) return null;
  const idx = Math.min(i, n - 1);
  const it = items[idx];
  const go = (d) => setI((idx + d + n) % n);

  const touch = useRef(0);
  const onKey = (e) => {
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  };

  return (
    <div
      className="mshow"
      tabIndex={0}
      onKeyDown={onKey}
      onTouchStart={(e) => (touch.current = e.changedTouches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      }}
      aria-label={`${category}: листайте стрелками`}
    >
      <div className="mshow__top">
        <span className="mshow__cat">{category}</span>
      </div>

      <article className="mshow__body" key={it.name} aria-live="polite">
        <h3 className="mshow__name">{it.name}</h3>
        <span className="mshow__price">{formatPrice(it.price)}</span>
        {it.description && <p className="mshow__desc">{it.description}</p>}
        <ul className="mshow__tags">
          {Array.isArray(it.diet) && it.diet.map((d) => <li key={d}>{d}</li>)}
          <li>
            <button type="button" className="mshow__more" onClick={() => setOpen(true)} aria-haspopup="dialog">
              Состав и аллергены
            </button>
          </li>
        </ul>
      </article>

      {n > 1 && (
        <div className="mshow__foot">
          <span className="mshow__count">
            {idx + 1} из {n}
          </span>
          <div className="mshow__nav">
            <button type="button" onClick={() => go(-1)} aria-label="Предыдущая позиция">
              ←
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Следующая позиция">
              →
            </button>
          </div>
        </div>
      )}

      {open && <MenuItemModal item={it} category={category} onClose={() => setOpen(false)} />}
    </div>
  );
}
