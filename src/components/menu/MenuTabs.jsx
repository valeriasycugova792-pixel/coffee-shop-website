import { useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../hooks/useInView.js';
import './Menu.css';

/*
  Переключатель категорий в стиле макета: «таблетки» в одну строку.
  На узком экране строка прокручивается пальцем, выбранная вкладка
  сама доезжает до центра, а у края появляется мягкое затухание —
  подсказка, что дальше есть ещё категории.
  mode="tabs" — настоящие вкладки (главная), mode="nav" — навигация по разделам (страница меню).
*/
export default function MenuTabs({ categories, active, onChange, mode = 'tabs', idPrefix = 'menu', className = '' }) {
  const listRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const updateEdges = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener('resize', updateEdges);
    return () => window.removeEventListener('resize', updateEdges);
  }, [updateEdges]);

  // выбранная вкладка плавно прокручивается в зону видимости
  useEffect(() => {
    const list = listRef.current;
    const btn = list?.children[active];
    if (!list || !btn || list.scrollWidth <= list.clientWidth) return;
    const left = btn.offsetLeft - (list.clientWidth - btn.offsetWidth) / 2;
    list.scrollTo({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [active]);

  // стрелки ← → на клавиатуре переключают вкладки
  const onKeyDown = (e) => {
    if (mode !== 'tabs') return;
    const last = categories.length - 1;
    const map = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last };
    if (!(e.key in map)) return;
    e.preventDefault();
    const next = (map[e.key] + categories.length) % categories.length;
    onChange(next);
    listRef.current?.children[next]?.focus();
  };

  const wrapClass = ['tabs-wrap', !edges.start && 'fade-start', !edges.end && 'fade-end', className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapClass}>
      <div
        className="tabs"
        ref={listRef}
        onScroll={updateEdges}
        onKeyDown={onKeyDown}
        role={mode === 'tabs' ? 'tablist' : undefined}
        aria-label="Категории меню"
      >
        {categories.map((c, i) => {
          const isActive = i === active;
          const tabProps =
            mode === 'tabs'
              ? {
                  role: 'tab',
                  id: `${idPrefix}-tab-${c.id}`,
                  'aria-selected': isActive,
                  'aria-controls': `${idPrefix}-panel-${c.id}`,
                  tabIndex: isActive ? 0 : -1,
                }
              : { 'aria-current': isActive ? 'true' : undefined };
          return (
            <button
              key={c.id}
              type="button"
              className={`tab${isActive ? ' is-active' : ''}`}
              onClick={() => onChange(i)}
              {...tabProps}
            >
              {c.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
