import { useState } from 'react';
import { typo } from '../../content/index.js';

/*
  «Тёплая атмосфера»: история одного дня в кофейне. Утро, день и вечер сменяют друг друга:
  меняется цвет неба за окном, движется солнце, к вечеру загорается лампа.
  Подписи собраны из того, что уже сказано на сайте (утренний эспрессо по дороге на работу,
  долгий разговор с друзьями), и из твоих пожеланий (читать, работать за ноутбуком, готовиться к лекциям).
*/

const COPY = {
  title: 'Кофе по дороге на работу',
  text: typo('Утренний эспрессо и свежая выпечка, пока город только просыпается'),
};

// нажимаемые подписи: каждая подсвечивает свой предмет на сцене
const CHIPS = [
  { id: 'cup', label: 'утренний эспрессо', tone: 'amber', x: 76, y: 53 },
  { id: 'bakery', label: 'свежая выпечка', tone: 'terra', x: 62, y: 69 },
  { id: 'window', label: 'тихий старт дня', tone: 'sun', x: 36, y: 17 },
];

// фото экрана «Тёплая атмосфера»: показываются целиком, в своих пропорциях
const PHOTOS = [
  { src: '/images/atmo-window.jpg', alt: 'Двое гостей за столиком у окна с чашками кофе', w: 735, h: 490 },
  { src: '/images/atmo-cups.jpg', alt: 'Два капучино с латте-артом и десерт на мраморном столе', w: 736, h: 1212 },
  { src: '/images/atmo-waffles.jpg', alt: 'Вафли с фруктами и две чашки кофе на деревянном столе', w: 736, h: 981 },
  { src: '/images/atmo-cafe.jpg', alt: 'Уютный зал кофейни с деревянной стойкой и меловыми досками', w: 736, h: 736 },
];

function Scene({ hl }) {
  return (
    <svg className={`ts ts--morning${hl ? ` is-hl ts--hl-${hl}` : ''}`} viewBox="0 0 800 460" role="img" aria-label="Столик у окна: ноутбук, книга и чашка">
      <defs>
        <linearGradient id="tsSkyM" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd59a" />
          <stop offset="1" stopColor="#ff9f6e" />
        </linearGradient>
        <linearGradient id="tsSkyD" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd0f0" />
          <stop offset="1" stopColor="#d6f0fb" />
        </linearGradient>
        <linearGradient id="tsSkyE" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b3a7a" />
          <stop offset="0.55" stopColor="#d9628a" />
          <stop offset="1" stopColor="#ffb25e" />
        </linearGradient>
        <linearGradient id="tsWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a8693f" />
          <stop offset="1" stopColor="#6e3f22" />
        </linearGradient>
        <radialGradient id="tsLamp" cx="50%" cy="0%" r="85%">
          <stop offset="0" stopColor="#ffe1a6" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffb85c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tsCup" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#d9c7ab" />
        </linearGradient>
        <filter id="tsBlur" x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <clipPath id="tsWin">
          <rect x="70" y="40" width="420" height="250" rx="10" />
        </clipPath>
      </defs>

      {/* стена */}
      <rect className="ts__wall ts__wall--m" width="800" height="460" fill="#f3d3a8" />
      <rect className="ts__wall ts__wall--d" width="800" height="460" fill="#efe1cf" />
      <rect className="ts__wall ts__wall--e" width="800" height="460" fill="#5a3a45" />

      {/* окно: небо трёх времён суток плавно перетекает одно в другое */}
      <g clipPath="url(#tsWin)">
        <rect className="ts__sky ts__sky--m" x="70" y="40" width="420" height="250" fill="url(#tsSkyM)" />
        <rect className="ts__sky ts__sky--d" x="70" y="40" width="420" height="250" fill="url(#tsSkyD)" />
        <rect className="ts__sky ts__sky--e" x="70" y="40" width="420" height="250" fill="url(#tsSkyE)" />
        <g className="ts__sun">
          <circle r="34" fill="#fff0b0" opacity="0.35" />
          <circle r="22" fill="#fff2b8" />
        </g>
        <g className="ts__stars" fill="#fff" opacity="0.9">
          <circle cx="130" cy="78" r="1.6" />
          <circle cx="210" cy="64" r="1.2" />
          <circle cx="360" cy="86" r="1.6" />
          <circle cx="440" cy="68" r="1.2" />
        </g>
        {/* облака и птицы за окном: медленно плывут, чтобы сцена жила */}
        <g className="ts__cloud ts__cloud--1" fill="#fff6e6" opacity="0.85">
          <ellipse cx="0" cy="0" rx="34" ry="11" />
          <ellipse cx="22" cy="-8" rx="22" ry="12" />
          <ellipse cx="-18" cy="-6" rx="18" ry="9" />
        </g>
        <g className="ts__cloud ts__cloud--2" fill="#fff6e6" opacity="0.7">
          <ellipse cx="0" cy="0" rx="26" ry="9" />
          <ellipse cx="16" cy="-7" rx="16" ry="9" />
        </g>
        <g className="ts__bird ts__bird--1" fill="none" stroke="#5a3018" strokeWidth="2.2" strokeLinecap="round">
          <path d="M0 0q7-9 14 0q7-9 14 0" />
        </g>
        <g className="ts__bird ts__bird--2" fill="none" stroke="#5a3018" strokeWidth="2" strokeLinecap="round">
          <path d="M0 0q5-7 10 0q5-7 10 0" />
        </g>
        {/* силуэты домов */}
        <g className="ts__city">
          <rect x="70" y="210" width="60" height="80" />
          <rect x="136" y="186" width="48" height="104" />
          <rect x="190" y="224" width="70" height="66" />
          <rect x="268" y="196" width="52" height="94" />
          <rect x="326" y="230" width="64" height="60" />
          <rect x="396" y="204" width="50" height="86" />
          <rect x="446" y="236" width="44" height="54" />
        </g>
        <g className="ts__cityLights" fill="#ffd27a">
          <rect x="146" y="204" width="6" height="8" />
          <rect x="160" y="226" width="6" height="8" />
          <rect x="278" y="214" width="6" height="8" />
          <rect x="296" y="240" width="6" height="8" />
          <rect x="408" y="222" width="6" height="8" />
          <rect x="204" y="244" width="6" height="8" />
        </g>
      </g>
      <g className="ts__hlwindow" fill="none" stroke="#fff6e6" strokeWidth="6" strokeLinejoin="round">
        <rect x="70" y="40" width="420" height="250" rx="10" />
        <path d="M280 40v250M70 165h420" strokeWidth="4" />
      </g>

      {/* вечерний полумрак, который «разгоняет» лампа */}
      <rect className="ts__dusk" width="800" height="460" fill="#2a1424" />

      {/* лампа */}
      <g className="ts__lamp">
        <path className="ts__cone" d="M640 120L520 360h260z" fill="url(#tsLamp)" />
        <path d="M690 360v-8h40v8" fill="none" stroke="#2f1d14" strokeWidth="6" strokeLinecap="round" />
        <path d="M710 352L690 220l-40-70" fill="none" stroke="#2f1d14" strokeWidth="6" strokeLinecap="round" />
        <path d="M600 130l56-26 30 50-58 26z" fill="#ffcf8a" stroke="#2f1d14" strokeWidth="5" strokeLinejoin="round" />
      </g>

      {/* меловая доска с меню на стене */}
      <g className="ts__board">
        <rect x="504" y="96" width="82" height="96" rx="5" fill="#7a4a2a" />
        <rect x="510" y="102" width="70" height="84" rx="3" fill="#2c2622" />
        <g stroke="#f3e6cf" strokeWidth="2.4" strokeLinecap="round" opacity="0.85">
          <path d="M518 116h40" />
          <path d="M518 130h54M518 142h46M518 154h52" opacity="0.6" />
        </g>
        <path d="M556 168c4-6 10-6 14 0" fill="none" stroke="#f3c47a" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* человек за ноутбуком: видна спина, пучок волос и свитер; свет из окна слева подсвечивает левое плечо */}
      <g className="ts__person ts__person--a">
        <path d="M232 352c0-60 24-92 66-92s66 32 66 92z" fill="#b98257" />
        <path d="M232 352c0-60 24-92 66-92 0 24-4 62-12 92z" fill="#cf9a6c" />
        <rect x="288" y="238" width="20" height="26" rx="8" fill="#d9a77f" />
        <circle cx="298" cy="214" r="26" fill="#d9a77f" />
        <path d="M272 214c0-22 12-34 28-34 18 0 28 14 26 34-6-12-14-18-26-18-10 0-20 6-28 18z" fill="#2e1c12" />
        <circle cx="318" cy="186" r="11" fill="#2e1c12" />
        <path d="M274 212c4 18 12 28 24 28" fill="none" stroke="#2e1c12" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
      </g>

      {/* второй человек: сидит справа и читает, в руках чашка */}
      <g className="ts__person ts__person--b">
        <path d="M476 352c0-44 14-70 46-70s46 26 46 70z" fill="#d8cfbd" />
        <path d="M476 352c0-44 14-70 46-70 0 20-4 48-10 70z" fill="#ece4d2" />
        <rect x="514" y="262" width="16" height="22" rx="6" fill="#e0b08a" />
        <circle cx="522" cy="244" r="21" fill="#e0b08a" />
        <path d="M502 244c0-18 8-28 21-28 14 0 22 10 20 28-4-8-10-12-20-12-8 0-14 4-21 12z" fill="#4a2f1d" />
        <path d="M498 316l-22 30M546 316l22 30" stroke="#d8cfbd" strokeWidth="14" strokeLinecap="round" />
      </g>

      {/* стол */}
      <rect x="0" y="352" width="800" height="108" fill="url(#tsWood)" />
      <path d="M0 352h800" stroke="#c98a58" strokeWidth="4" />

      {/* пятно света из окна на столе: днём и утром; свет из окна слева, поэтому оно ложится вперёд и вправо */}
      <path className="ts__sunpatch" d="M120 356h250l70 100H40z" fill="#fff0c0" />

      {/* тени предметов: утром и днём свет из окна слева, значит тени идут вправо; вечером горит лампа справа, тени идут влево */}
      <g className="ts__shadows" filter="url(#tsBlur)">
        <ellipse className="ts__sh" cx="280" cy="359" rx="135" ry="7" />
        <ellipse className="ts__sh" cx="610" cy="360" rx="42" ry="6" />
        <ellipse className="ts__sh" cx="500" cy="359" rx="58" ry="5" />
        <ellipse className="ts__sh" cx="442" cy="357" rx="30" ry="4" />
        <ellipse className="ts__sh" cx="710" cy="358" rx="26" ry="4" />
        <ellipse className="ts__sh" cx="64" cy="358" rx="24" ry="5" />
      </g>

      {/* ноутбук */}
      <g className="ts__laptop">
        <path d="M150 352h260l-22-16H172z" fill="#cfc7bb" />
        <path d="M178 336l14-132h192l14 132z" fill="#2c2622" />
        <path d="M188 326l12-114h172l12 114z" fill="#fff6e6" className="ts__screen" />
        <g stroke="#b97d4a" strokeWidth="5" strokeLinecap="round">
          <path className="ts__ln ts__ln--1" d="M208 236h96" pathLength="1" />
          <path className="ts__ln ts__ln--2" d="M208 258h140" pathLength="1" />
          <path className="ts__ln ts__ln--3" d="M208 280h84" pathLength="1" />
          <path className="ts__ln ts__ln--4" d="M208 302h118" pathLength="1" />
        </g>
      </g>

      {/* книга */}
      <g className="ts__book">
        <path d="M432 352l40-30h86l-10 30z" fill="#e8d9bd" />
        <path d="M472 322c14-8 36-8 50 0" fill="none" stroke="#9c7a52" strokeWidth="3" />
        <path d="M438 346l38-26M452 346l36-26" stroke="#b79a73" strokeWidth="2" opacity="0.7" />
      </g>

      {/* чашка */}
      <g className="ts__cup ts__hlcup">
        <ellipse cx="610" cy="354" rx="40" ry="8" fill="#d4b790" />
        <path d="M578 314h64l-6 34a12 12 0 0 1-12 10h-28a12 12 0 0 1-12-10z" fill="url(#tsCup)" />
        <path d="M642 320h9a10 10 0 0 1 0 20h-12" fill="none" stroke="#d9c7ab" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="610" cy="314" rx="32" ry="7" fill="#9c5a2c" />
        <g fill="none" stroke="#fff6e6" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.85">
          <path className="ts__steam ts__steam--1" d="M598 300c-8-10 8-16 0-28" />
          <path className="ts__steam ts__steam--2" d="M612 300c-8-10 8-16 0-28" />
          <path className="ts__steam ts__steam--3" d="M626 300c-8-10 8-16 0-28" />
        </g>
      </g>

      {/* круассан на тарелке и блокнот с ручкой */}
      <g className="ts__extras ts__hlbakery">
        <ellipse cx="520" cy="354" rx="30" ry="6" fill="#efe4d2" />
        <path d="M502 348c4-14 18-18 32-12 8 4 10 10 6 14z" fill="#d8943f" />
        <path d="M512 344c6-6 14-7 20-4" stroke="#f3c47a" strokeWidth="3" fill="none" strokeLinecap="round" />
        <rect x="420" y="338" width="44" height="14" rx="2" fill="#f7efe0" transform="rotate(-6 442 345)" />
        <path d="M426 345h34" stroke="#c7a57c" strokeWidth="2" transform="rotate(-6 442 345)" />
        <path d="M462 334l24 -4" stroke="#7a3b2a" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* растение у окна: листья слегка покачиваются */}
      <g className="ts__plant">
        <path d="M44 352h40l-6 -40H50z" fill="#c97b4f" />
        <g fill="#4d7a4a">
          <path d="M64 312c-26-6-30-34-24-46 16 6 28 20 24 46z" />
          <path d="M64 312c4-30 22-44 34-46 6 20-6 40-34 46z" fill="#5f9159" />
          <path d="M64 312c-4-26 2-48 8-60 12 14 8 44-8 60z" fill="#3f6b3d" />
        </g>
      </g>

      {/* полка с книгами и гирлянда, которая зажигается к вечеру */}
      <g className="ts__shelf">
        <path d="M530 62h250" stroke="#7a4a2a" strokeWidth="6" strokeLinecap="round" />
        <rect x="540" y="22" width="14" height="40" rx="2" fill="#b4573d" />
        <rect x="558" y="30" width="12" height="32" rx="2" fill="#e0b365" />
        <rect x="574" y="18" width="16" height="44" rx="2" fill="#4f6f8a" />
        <rect x="594" y="34" width="12" height="28" rx="2" fill="#c98f6a" />
        <rect x="700" y="26" width="34" height="36" rx="3" fill="#f3e8d3" />
        <path d="M708 26v-8M726 26v-8" stroke="#7a4a2a" strokeWidth="3" />
      </g>
      <g className="ts__bulbs">
        <path d="M70 14c80 26 160 26 240 0" fill="none" stroke="#2f1d14" strokeWidth="2.5" />
        {[[110, 28], [170, 36], [230, 36], [290, 28]].map(([x, y]) => (
          <g key={x}>
            <circle className="ts__bulb" cx={x} cy={y + 8} r="9" fill="#ffd58a" />
            <circle className="ts__bulbHalo" cx={x} cy={y + 8} r="26" fill="#ffd58a" />
          </g>
        ))}
      </g>

      {/* свет лампы бликует на столе */}
      <ellipse className="ts__tableglow" cx="640" cy="360" rx="150" ry="16" fill="#ffd58a" />
    </svg>
  );
}

export default function TimeScene() {
  const [hl, setHl] = useState(null);

  return (
    <div className="pr-day">
      <div className="pr-day__grid">
        <div className="pr-day__side">
          <div className="pr-day__copy">
            <h3 className="h3">{typo(COPY.title)}</h3>
            <p>{COPY.text}</p>
            <ul className="pr-day__chips">
              {CHIPS.map((c, i) => (
                <li key={c.id} style={{ '--i': i }}>
                  <button
                    type="button"
                    className={`pr-chip pr-chip--${c.tone}${hl === c.id ? ' is-on' : ''}`}
                    aria-pressed={hl === c.id}
                    onClick={() => setHl(hl === c.id ? null : c.id)}
                    onMouseEnter={() => setHl(c.id)}
                    onMouseLeave={() => setHl((h) => (h === c.id ? null : h))}
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pr-day__stage">
          <Scene hl={hl} />
          {CHIPS.filter((c) => c.id === hl).map((c) => (
            <span key={c.id} className={`ts-callout ts-callout--${c.tone}`} style={{ left: `${c.x}%`, top: `${c.y}%` }}>
              <i aria-hidden="true" />
              {c.label}
            </span>
          ))}
        </div>
      </div>

      <div className="pr-float">
        {PHOTOS.map((g, i) => (
          <figure className="pr-float__item" key={g.src} style={{ '--i': i }}>
            <img src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" />
          </figure>
        ))}
      </div>
    </div>
  );
}
