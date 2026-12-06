import { useState } from 'react';
import { Link } from 'react-router-dom';
import { menu, formatPrice, typo } from '../../content/index.js';
import { ReviewStack } from './PrinciplesScenes.jsx';
import TimeScene from './TimeScene.jsx';
import { Bean, Grind, Brew, Serve } from './PrinciplesArt.jsx';

/* Содержимое раскрытых экранов принципов */

const STEPS = [
  { Icon: Bean, title: 'Зерно', text: 'Мы внимательно выбираем зёрна', tone: 'cream' },
  { Icon: Grind, title: 'Помол', text: 'Свежий помол, первый шаг к чистому вкусу', tone: 'caramel' },
  { Icon: Brew, title: 'Приготовление', text: 'Следим за каждым этапом приготовления', tone: 'mocha' },
  { Icon: Serve, title: 'Подача', text: 'Подаём так, чтобы кофе хотелось пить не торопясь', tone: 'espresso' },
];

// наклон плитки за курсором: объём и параллакс предмета
function tilt(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty('--ry', `${x * 14}deg`);
  el.style.setProperty('--rx', `${-y * 14}deg`);
  el.style.setProperty('--tx', `${x * 8}px`);
  el.style.setProperty('--ty', `${y * 8}px`);
}

function untilt(e) {
  const el = e.currentTarget;
  ['--ry', '--rx', '--tx', '--ty'].forEach((k) => el.style.removeProperty(k));
}

/* ---------- вкусы кофе: слои напитка (общие, из того, как такие напитки устроены) ---------- */
const LAYERS = {
  espresso: [{ c: '#5a2e14', h: 70, l: 'Эспрессо' }, { c: '#b9773f', h: 18, l: 'Крема' }],
  americano: [{ c: '#5a2e14', h: 28, l: 'Эспрессо' }, { c: '#8a5a34', h: 60, l: 'Горячая вода' }],
  cappuccino: [{ c: '#5a2e14', h: 26, l: 'Эспрессо' }, { c: '#e3c9a0', h: 38, l: 'Молоко' }, { c: '#fbf1de', h: 26, l: 'Молочная пена' }],
  latte: [{ c: '#5a2e14', h: 20, l: 'Эспрессо' }, { c: '#e3c9a0', h: 56, l: 'Молоко' }, { c: '#fbf1de', h: 14, l: 'Лёгкая пена' }],
  iced: [{ c: '#5a2e14', h: 20, l: 'Эспрессо' }, { c: '#e3c9a0', h: 50, l: 'Молоко' }, { c: '#d9ecf2', h: 20, l: 'Лёд' }],
  flat: [{ c: '#5a2e14', h: 32, l: 'Эспрессо' }, { c: '#e3c9a0', h: 52, l: 'Молоко' }, { c: '#fbf1de', h: 8, l: 'Тонкая пенка' }],
};

// ориентиры по вкусу (общие для этих напитков, не данные нашей кофейни)
const TASTE = {
  espresso: { strong: 5, milk: 0, glow: '#c9884a' },
  americano: { strong: 3, milk: 0, glow: '#a0683c' },
  cappuccino: { strong: 3, milk: 3, glow: '#e0b985' },
  latte: { strong: 2, milk: 4, glow: '#ecd1a8' },
  iced: { strong: 2, milk: 4, glow: '#9fc9d4' },
  flat: { strong: 4, milk: 3, glow: '#d89a63' },
};

function kindOf(name) {
  const n = name.toLowerCase();
  if (n.includes('эспрессо')) return 'espresso';
  if (n.includes('американо')) return 'americano';
  if (n.includes('капучино')) return 'cappuccino';
  if (n.includes('айс')) return 'iced';
  if (n.includes('флэт')) return 'flat';
  return 'latte';
}

// стакан в разрезе: стенки с толщиной, поверхность напитка, пена с пузырьками, блики, лёд и капли конденсата.
// Свет сверху слева: блики слева, тень уходит вправо и вниз
function Glass({ kind }) {
  const layers = LAYERS[kind];
  const total = layers.reduce((s, l) => s + l.h, 0);
  const short = false;
  const top = short ? 92 : 40; // верх стакана
  const H = short ? 90 : 148;
  const bottom = 196;
  let y = bottom - 6;
  const outline = `M${short ? 70 : 58} ${top}h${short ? 76 : 100}l-${short ? 7 : 9} ${bottom - top - 10}a10 10 0 0 1-10 10H${short ? 87 : 77}a10 10 0 0 1-10-10z`;
  const hot = kind !== 'iced';
  const bubbles = [[84, 3], [98, 5], [112, 2.4], [126, 4], [138, 2.6], [104, 2]];
  const topLayer = layers[layers.length - 1];

  return (
    <svg className="pr-glass" viewBox="38 8 186 212" aria-hidden="true">
      <defs>
        <clipPath id="glCut">
          <path d={outline} />
        </clipPath>
        <linearGradient id="glRound" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0.38" />
          <stop offset="0.22" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.34" />
        </linearGradient>
        <linearGradient id="glFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id="lidDome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="0.55" stopColor="#f1e6d6" stopOpacity="0.5" />
          <stop offset="1" stopColor="#bda27f" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="lidRim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="0.6" stopColor="#e8dac4" />
          <stop offset="1" stopColor="#b69a76" />
        </linearGradient>
        <filter id="glBlur" x="-40%" y="-60%" width="180%" height="220%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* тень вправо и вниз и тёплый «зайчик» света сквозь стакан */}
      <ellipse cx="128" cy="209" rx="68" ry="9" fill="rgba(6,2,0,0.75)" filter="url(#glBlur)" />
      <path d="M84 208l92 -8 56 22z" fill="rgba(6,2,0,0.42)" filter="url(#glBlur)" />

      <g clipPath="url(#glCut)">
        <rect x="40" y={top - 10} width="150" height={bottom - top + 20} fill="rgba(255,244,228,0.07)" />
        {layers.map((l, i) => {
          const h = (l.h / total) * H;
          y -= h;
          return <rect key={l.l} className="pr-glass__layer" x="40" y={y} width="150" height={h + 1} fill={l.c} style={{ '--d': `${i * 0.18}s` }} />;
        })}
        <rect x="40" y={top} width="150" height={bottom - top} fill="url(#glFade)" />
        {/* пена и пузырьки */}
        {layers.length > 2 && kind !== 'iced' &&
          bubbles.map(([x, r], i) => <circle key={i} className="pr-glass__bub" cx={x + 10} cy={y + 6 + (i % 3) * 5} r={r} fill="#fffaf0" opacity="0.7" style={{ '--d': `${0.9 + i * 0.1}s` }} />)}
        {kind === 'espresso' && <ellipse cx="108" cy={y + 3} rx="34" ry="3.4" fill="#e8b676" opacity="0.8" />}
        {kind === 'iced' && (
          <g>
            {[[82, 54, -10, 28], [112, 62, 12, 26], [92, 90, -4, 24], [124, 98, 8, 22]].map(([cx, cy, r, s], i) => (
              <g key={i} transform={`rotate(${r} ${cx} ${cy})`}>
                <rect x={cx - s / 2} y={cy - s / 2} width={s} height={s} rx="6" fill="rgba(224,242,248,0.5)" stroke="#fff" strokeOpacity="0.8" />
                <path d={`M${cx - s / 2 + 5} ${cy - s / 2 + 6}l8 -3`} stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
              </g>
            ))}
          </g>
        )}
      </g>

      {/* поверхность напитка и кромка */}
      {/* крышка: ободок, купол, углубление под соломинку и блики */}
      {(() => {
        const rx = short ? 39 : 51;
        return (
          <g className="pr-lid">
            <path d={`M${116 - rx - 4} ${top} Q116 ${top - 30} ${116 + rx + 4} ${top} Z`} fill="url(#lidDome)" stroke="rgba(255,255,255,0.85)" strokeWidth="1.4" />
            <ellipse cx="116" cy={top} rx={rx + 5} ry="8" fill="url(#lidRim)" stroke="rgba(255,255,255,0.9)" strokeWidth="1.4" />
            <ellipse cx="116" cy={top - 1.5} rx={rx - 4} ry="5" fill="rgba(90,58,36,0.18)" />
            <ellipse cx="128" cy={top - 14} rx="8" ry="2.6" fill="#3a2316" />
            <ellipse cx="128" cy={top - 14.8} rx="8" ry="2.6" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
            <path d={`M${116 - rx + 10} ${top - 6}Q${116 - rx + 22} ${top - 18} 100 ${top - 20}`} fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="2.4" strokeLinecap="round" />
            <path d={`M${116 - rx - 2} ${top + 3}Q116 ${top + 12} ${116 + rx + 2} ${top + 3}`} fill="none" stroke="rgba(120,80,50,0.35)" strokeWidth="1.4" />
          </g>
        );
      })()}
      {/* толщина стекла */}
      <path d={outline} fill="url(#glRound)" stroke="rgba(255,255,255,0.7)" strokeWidth="2.2" />
      <path d={outline} fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" transform="translate(5 3) scale(0.94)" />
      <ellipse cx="116" cy={bottom - 3} rx={short ? 30 : 36} ry="4.2" fill="rgba(255,255,255,0.28)" />
      {/* блики слева */}
      <path d={`M${short ? 76 : 66} ${top + 12}l5 ${bottom - top - 40}`} stroke="#fff" strokeOpacity="0.65" strokeWidth="4" strokeLinecap="round" />
      <path d={`M${short ? 84 : 76} ${top + 22}l2 ${(bottom - top) / 3}`} stroke="#fff" strokeOpacity="0.4" strokeWidth="2.2" strokeLinecap="round" />
      {/* капли конденсата на холодном стакане */}
      {kind === 'iced' && (
        <g fill="rgba(255,255,255,0.7)">
          <ellipse cx="150" cy="96" rx="2.2" ry="3.4" />
          <ellipse cx="156" cy="124" rx="1.8" ry="3" />
          <ellipse cx="144" cy="150" rx="2" ry="3.2" />
        </g>
      )}
      {/* пар над горячими напитками */}
      {hot && (
        <g fill="none" stroke="#fff5e2" strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round">
          <path className="ar-steam ar-steam--1" d={`M96 ${top - 14}c-7-8 7-14 0-24`} />
          <path className="ar-steam ar-steam--2" d={`M116 ${top - 14}c-7-8 7-14 0-24`} />
          <path className="ar-steam ar-steam--3" d={`M136 ${top - 14}c-7-8 7-14 0-24`} />
        </g>
      )}
    </svg>
  );
}

// маленькие значки пометок
function Mark({ name }) {
  const common = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  if (name.includes('Без молока')) {
    return (
      <svg {...common}>
        <path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z" />
        <path d="M4 4l16 16" />
      </svg>
    );
  }
  if (name.includes('Веган')) {
    return (
      <svg {...common}>
        <path d="M5 19c0-9 5-14 14-14 0 9-5 14-14 14z" />
        <path d="M5 19c3-5 6-8 9-10" />
      </svg>
    );
  }
  if (name.includes('Вегетар')) {
    return (
      <svg {...common}>
        <path d="M12 21V11" />
        <path d="M12 11c0-4-3-6-7-6 0 4 3 6 7 6zM12 14c0-3 2-5 6-5 0 3-2 5-6 5z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M9 3h6v3l2 3v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V9l2-3z" />
      <path d="M7 12h10" />
    </svg>
  );
}

function FlavorExplorer() {
  const items = (menu.categories.find((c) => c.id === 'coffee') || menu.categories[0]).items;
  const [sel, setSel] = useState(0);
  const it = items[Math.min(sel, items.length - 1)]; // если часть напитков скрыли в админке, выбор не выходит за список
  const kind = kindOf(it.name);
  const t = TASTE[kind];
  const marks = [...(it.diet || []), ...(it.allergens || []).map((a) => `Содержит: ${a.toLowerCase()}`)];

  return (
    <div className="pr-flavor">
      <div className="pr-flavor__list" role="tablist" aria-label="Напитки">
        {items.map((c, i) => (
          <button
            key={c.name}
            type="button"
            role="tab"
            aria-selected={i === sel}
            className={`pr-flavor__tab${i === sel ? ' is-on' : ''}`}
            onClick={() => setSel(i)}
          >
            <b>{String(i + 1).padStart(2, '0')}</b>
            <span>{c.name}</span>
            <em>{formatPrice(c.price)}</em>
          </button>
        ))}
      </div>

      <div className="pr-flavor__panel" key={sel} style={{ '--glow': t.glow }}>
        <div className="pr-flavor__stage">
          <span className="pr-flavor__halo" aria-hidden="true" />
          <Glass kind={kind} />
        </div>

        <div className="pr-flavor__info">
          <span className="pr-flavor__no">
            Вкус <b>{String(sel + 1).padStart(2, '0')}</b> / {String(items.length).padStart(2, '0')}
          </span>
          <div className="pr-flavor__head">
            <h3 className="h3">{it.name}</h3>
            <span className="pr-flavor__dots" aria-hidden="true" />
            <span className="pr-flavor__price">{formatPrice(it.price)}</span>
          </div>
          <p>{typo(it.description)}</p>

          <ul className="pr-flavor__legend" aria-label="Из чего состоит">
            {LAYERS[kind].map((l) => (
              <li key={l.l}>
                <i style={{ background: l.c }} />
                {l.l}
              </li>
            ))}
          </ul>

          {marks.length > 0 && (
            <ul className="pr-flavor__marks" aria-label="Пометки">
              {marks.map((m) => (
                <li key={m} className={m.startsWith('Содержит') ? 'is-warn' : ''}>
                  <Mark name={m} />
                  {m}
                </li>
              ))}
            </ul>
          )}
          <Link className="pr-flavor__cta" to="/menu">
            Смотреть в меню <i aria-hidden="true">→</i>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Detail({ index }) {
  if (index === 0) {
    return (
      <>
        <h3 className="h3 pr-sub">От зерна до чашки</h3>
        <ol className="pr-steps">
          {STEPS.map(({ Icon, title, text, tone }, i) => (
            <li className="pr-step" key={title} style={{ '--i': i }}>
              <div className={`pr-step__tile pr-step__tile--${tone}`} onMouseMove={tilt} onMouseLeave={untilt}>
                <div className="pr-step__art">
                  <Icon />
                </div>
              </div>
              <h4 className="h3">{title}</h4>
              <p>{typo(text)}</p>
            </li>
          ))}
        </ol>

        <h3 className="h3 pr-sub pr-sub--flavor">Вкусы нашего кофе</h3>
        <FlavorExplorer />
      </>
    );
  }
  if (index === 1) return <TimeScene />;
  return <ReviewStack />;
}
