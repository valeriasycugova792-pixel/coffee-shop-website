import { useEffect, useId, useRef } from 'react';
import { formatPrice } from '../../content/index.js';

// Окно с подробностями о позиции меню: аллергены, происхождение зёрен, диетические варианты.
// Закрывается крестиком, клавишей Esc и нажатием на тёмный фон.
export default function MenuItemModal({ item, category, onClose }) {
  const titleId = useId();
  const closeRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    lastFocus.current = document.activeElement;
    document.body.classList.add('is-locked');
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      // фокус не уходит за пределы окна
      if (e.key === 'Tab') {
        const root = closeRef.current?.closest('.mi-modal');
        const nodes = root ? [...root.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])')] : [];
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('is-locked');
      lastFocus.current?.focus?.();
    };
  }, [onClose]);

  const allergens = item.allergens || [];
  const diet = item.diet || [];

  return (
    <div className="mi-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="mi-modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <button type="button" className="mi-modal__close" onClick={onClose} ref={closeRef} aria-label="Закрыть">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {category && <span className="eyebrow mi-modal__eyebrow">{category}</span>}
        <div className="mi-modal__head">
          <h3 className="h3" id={titleId}>
            {item.name}
          </h3>
          <span className="mi-modal__price">{formatPrice(item.price)}</span>
        </div>
        {item.description && <p className="mi-modal__desc">{item.description}</p>}

        <dl className="mi-modal__list">
          {item.origin && (
            <div className="mi-block">
              <dt>Происхождение зёрен</dt>
              <dd>{item.origin}</dd>
            </div>
          )}

          <div className="mi-block">
            <dt>Аллергены</dt>
            <dd>
              {allergens.length ? (
                <ul className="mi-tags">
                  {allergens.map((a) => (
                    <li key={a} className="mi-tag mi-tag--warm">
                      {a}
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="mi-none">Основных аллергенов нет</span>
              )}
            </dd>
          </div>

          {diet.length > 0 && (
            <div className="mi-block">
              <dt>Диетические варианты</dt>
              <dd>
                <ul className="mi-tags">
                  {diet.map((d) => (
                    <li key={d} className="mi-tag mi-tag--green">
                      {d}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>

        <p className="mi-modal__note">Состав может меняться. Если у вас аллергия, пожалуйста, предупредите бариста при заказе</p>
      </div>
    </div>
  );
}
