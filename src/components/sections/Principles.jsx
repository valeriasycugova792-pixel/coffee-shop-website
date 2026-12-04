import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Reveal from '../Reveal.jsx';
import Detail from './PrinciplesDetail.jsx';

import './Principles.css';
import './Principles2.css';
import './Principles3.css';
import './Principles4.css';
import './Principles5.css';
import './Principles6.css';

/*
  «Во что мы верим»: три принципа. По нажатию на карточку экран «проваливается» в неё:
  карточка раскрывается на весь экран, а внутри — то, что относится к принципу:
  путь кофе и вкусы (честный вкус), атмосфера (фото кофейни) и люди (отзывы гостей).
  Все данные настоящие и берутся из тех же файлов, что и остальной сайт.
*/

const ANIM_MS = 620;


export default function Principles({ data }) {
  const [open, setOpen] = useState(null); // { index, rect }
  const [shown, setShown] = useState(false);
  const closeRef = useRef(null);
  const lastBtn = useRef(null);
  const timer = useRef(0);

  const openAt = (index, el) => {
    clearTimeout(timer.current);
    const r = el.getBoundingClientRect();
    lastBtn.current = el;
    setOpen({ index, rect: { top: r.top, left: r.left, right: window.innerWidth - r.right, bottom: window.innerHeight - r.bottom } });
    requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
  };

  const close = useCallback(() => {
    setShown(false);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setOpen(null);
      lastBtn.current?.focus?.({ preventScroll: true });
    }, ANIM_MS);
  }, []);

  const goNext = () => {
    setOpen((o) => (o ? { ...o, index: (o.index + 1) % data.items.length } : o));
    document.querySelector('.pr-overlay__scroll')?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // всплеск кофе: в точке, где курсор вошёл в карточку, разлетаются капли и расходится «лужа»
  const splash = (e) => {
    const el = e.currentTarget;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--ex', `${x}px`);
    el.style.setProperty('--ey', `${y}px`);
    const layer = el.querySelector('.value__splash');
    if (!layer) return;
    layer.textContent = '';
    const colors = ['#2a140a', '#4a2614', '#7a4426', '#c4976c', '#f3dfc0'];
    const ring = document.createElement('i');
    ring.className = 'sp-ring';
    ring.style.left = `${x}px`;
    ring.style.top = `${y}px`;
    layer.appendChild(ring);
    for (let i = 0; i < 34; i += 1) {
      const d = document.createElement('i');
      const ang = Math.random() * Math.PI * 2;
      const dist = 50 + Math.random() * 190;
      d.className = 'sp-drop';
      d.style.left = `${x}px`;
      d.style.top = `${y}px`;
      d.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
      d.style.setProperty('--dy', `${Math.sin(ang) * dist - 30}px`);
      d.style.setProperty('--s', `${4 + Math.random() * 9}px`);
      d.style.setProperty('--c', colors[i % colors.length]);
      d.style.animationDelay = `${Math.random() * 0.08}s`;
      layer.appendChild(d);
    }
    clearTimeout(el.__spTimer);
    el.__spTimer = setTimeout(() => {
      layer.textContent = '';
    }, 1300);
  };

  // «прожектор» света следует за курсором по карточке
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('is-locked');
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.classList.remove('is-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const item = open ? data.items[open.index] : null;
  const rect = open?.rect;

  return (
    <section className="values-section section">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow eyebrow--dark">{data.eyebrow}</span>
          <h2 className="h2">{data.title}</h2>
        </Reveal>
        <div className="values">
          {data.items.map((v, i) => (
            <Reveal key={v.title} variant="scale" delay={i * 0.14}>
              <button
                type="button"
                className="value"
                onClick={(e) => openAt(i, e.currentTarget)}
                onMouseMove={onMove}
                onMouseEnter={splash}
                aria-haspopup="dialog"
              >
                <span className="value__coffee" aria-hidden="true">
                  <svg className="vc-wave vc-wave--back" viewBox="0 0 2400 90" preserveAspectRatio="none">
                    <path d="M0 26 q50 -22 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0V90H0z" />
                  </svg>
                  <svg className="vc-wave vc-wave--front" viewBox="0 0 2400 90" preserveAspectRatio="none">
                    <path d="M0 26 q50 -22 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0V90H0z" />
                  </svg>
                  <span className="vc-body" />
                  <span className="vc-stream" />
                  <span className="vc-stream vc-stream--2" />
                  <span className="vc-stream vc-stream--3" />
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <i key={'d' + i} className="vc-drip" style={{ '--i': i }} />
                  ))}
                  <span className="vc-foam" />
                  {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                    <i key={i} className="vc-bub" style={{ '--i': i }} />
                  ))}
                </span>
                <span className="value__splash" aria-hidden="true" />
                <span className="value__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3">{v.title}</h3>
                <p>{v.text}</p>
                <span className="value__more">
                  Заглянуть внутрь <i aria-hidden="true">→</i>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {open &&
        createPortal(
          <div
            className={`pr-overlay pr-overlay--${open.index + 1}${shown ? ' is-open' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            style={{ '--t': `${rect.top}px`, '--r': `${rect.right}px`, '--b': `${rect.bottom}px`, '--l': `${rect.left}px` }}
          >
            {/* фон: текстура кофе, молекула кофеина и (для отзывов) плавающие зёрна */}
            <div className="pr-overlay__bg" aria-hidden="true" key={`bg${open.index}`}>
              
              <i className="pr-ripple" style={{ left: '24%', top: '34%', '--k': 0 }} />
              <i className="pr-ripple" style={{ left: '70%', top: '62%', '--k': 1 }} />
              <i className="pr-ripple" style={{ left: '46%', top: '80%', '--k': 2 }} />
              
            </div>
            <div className="pr-overlay__scroll">
              <div className="pr-overlay__top">
                <span className="pr-overlay__count">
                  {String(open.index + 1).padStart(2, '0')} / {String(data.items.length).padStart(2, '0')} · {data.eyebrow}
                </span>
                <button type="button" className="pr-overlay__close" ref={closeRef} onClick={close} aria-label="Закрыть">
                  <span />
                  <span />
                </button>
              </div>

              <div className="pr-overlay__head">
                <h2 className="h2 pr-overlay__title">{item.title}</h2>
                <p className="pr-overlay__lead">{item.text}</p>
              </div>

              <div className="pr-overlay__body" key={open.index}>
                <Detail index={open.index} />
              </div>

              <div className="pr-overlay__foot">
                <button type="button" className="pr-overlay__next" onClick={goNext}>
                  Дальше: {data.items[(open.index + 1) % data.items.length].title} <i aria-hidden="true">→</i>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
