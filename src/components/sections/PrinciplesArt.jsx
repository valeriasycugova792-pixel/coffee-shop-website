/*
  Объёмные иллюстрации шагов «от зерна до чашки» в палитре кофейни: эспрессо, мокко, карамель, сливки.
  Свет один и тот же везде: он падает сверху слева, поэтому блики на верхней-левой стороне предметов,
  а тени падают вниз и вправо: сначала плотная контактная тень, дальше длинная мягкая.
*/

function Defs() {
  return (
    <defs>
      <radialGradient id="aBean" cx="30%" cy="24%" r="85%">
        <stop offset="0" stopColor="#9a6440" />
        <stop offset="0.5" stopColor="#5e351d" />
        <stop offset="1" stopColor="#24130a" />
      </radialGradient>
      <linearGradient id="aPile" x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0" stopColor="#7a4c2e" />
        <stop offset="1" stopColor="#2c170b" />
      </linearGradient>
      <linearGradient id="aSteel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#efe8dc" />
        <stop offset="0.45" stopColor="#b3a998" />
        <stop offset="1" stopColor="#6b6256" />
      </linearGradient>
      <linearGradient id="aPorc" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fffaf0" />
        <stop offset="0.55" stopColor="#ecdfca" />
        <stop offset="1" stopColor="#bba283" />
      </linearGradient>
      <radialGradient id="aCrema" cx="36%" cy="30%" r="80%">
        <stop offset="0" stopColor="#d9a06a" />
        <stop offset="0.6" stopColor="#9a5c30" />
        <stop offset="1" stopColor="#5a3016" />
      </radialGradient>
      <linearGradient id="aStream" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#7a4426" />
        <stop offset="1" stopColor="#2a140a" />
      </linearGradient>
      <filter id="aSoft" x="-60%" y="-300%" width="220%" height="700%">
        <feGaussianBlur stdDeviation="2.6" />
      </filter>
      <filter id="aSoft2" x="-60%" y="-400%" width="220%" height="900%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
    </defs>
  );
}

// тень: плотная у основания и длинная мягкая вправо (свет сверху слева)
function Shadow({ cx = 60, cy = 108, rx = 36, long = 30 }) {
  return (
    <g>
      <ellipse cx={cx + long * 0.5} cy={cy + 2} rx={rx + long * 0.5} ry="5" fill="rgba(20,8,2,0.28)" filter="url(#aSoft2)" />
      <ellipse cx={cx + 4} cy={cy} rx={rx * 0.8} ry="4" fill="rgba(20,8,2,0.5)" filter="url(#aSoft)" />
    </g>
  );
}

function Bean({ x, y, r = 0, s = 1, small }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <ellipse cx="0" cy="0" rx="22" ry="31" fill="url(#aBean)" />
      <path d="M0 -29c-9 18 9 40 0 58" fill="none" stroke="#150a04" strokeWidth={small ? 2.4 : 3.2} strokeLinecap="round" />
      <path d="M2.5 -29c-8 18 8 38 -1 56" fill="none" stroke="#c0895c" strokeOpacity="0.4" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="-9" cy="-11" rx="5.5" ry="11" fill="#fff" opacity="0.15" transform="rotate(12 -9 -11)" />
      <path d="M-15 8c3 6 8 10 14 12" fill="none" stroke="#8a5535" strokeOpacity="0.5" strokeWidth="1" />
    </g>
  );
}

export function Bean3() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <Defs />
      <Shadow cx={54} cy={106} rx={34} long={34} />
      <Bean x={42} y={66} r={-26} s={1.02} />
      <Bean x={80} y={74} r={34} s={0.8} small />
      <Bean x={62} y={34} r={10} s={0.55} small />
    </svg>
  );
}

export function Grind() {
  const grains = [
    [26, 100], [34, 94], [42, 88], [50, 82], [58, 78], [66, 80], [74, 86], [82, 92], [90, 98], [96, 103],
    [46, 100], [58, 96], [70, 98], [80, 102], [38, 104], [64, 90], [52, 91], [74, 94],
  ];
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <Defs />
      <Shadow cx={58} cy={108} rx={42} long={30} />
      {/* воронка кофемолки */}
      <path d="M32 12h56l-10 30H42z" fill="url(#aSteel)" />
      <path d="M32 12h56" stroke="#fffaf0" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
      <path d="M40 18l-4 -6M80 18l4 -6" stroke="#6b6256" strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
      <rect x="50" y="42" width="20" height="13" rx="3" fill="url(#aSteel)" />
      <rect x="50" y="42" width="20" height="3" rx="1.5" fill="#fff" opacity="0.5" />
      {/* струйка помола */}
      <path className="ar-fall" d="M60 56v26" stroke="#5a3018" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="1 5.5" />
      {/* горка помола */}
      <path d="M12 106C26 98 38 68 60 68s34 30 48 38z" fill="url(#aPile)" />
      <path d="M26 98C36 82 46 72 58 70" fill="none" stroke="#d2a074" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
      {grains.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 2.2 : 1.5} fill={i % 3 === 0 ? '#c79a6c' : i % 3 === 1 ? '#2a140a' : '#8a5a38'} />
      ))}
    </svg>
  );
}

export function Brew() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <Defs />
      <Shadow cx={56} cy={110} rx={36} long={34} />
      {/* холдер с корзиной */}
      <rect x="28" y="8" width="62" height="18" rx="7" fill="url(#aSteel)" />
      <rect x="28" y="8" width="62" height="4" rx="2" fill="#fff" opacity="0.5" />
      <path d="M44 26h32l-3 14H47z" fill="#8c8478" />
      <path d="M88 14l24 -4" stroke="#3a2a1d" strokeWidth="6" strokeLinecap="round" />
      <path d="M88 14l24 -4" stroke="#7a5a3e" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      {/* струя эспрессо */}
      <path className="ar-pour" d="M60 40v32" stroke="url(#aStream)" strokeWidth="4" strokeLinecap="round" />
      {/* чашка */}
      <path d="M30 70h60l-6 26a14 14 0 0 1-14 11H50a14 14 0 0 1-14-11z" fill="url(#aPorc)" />
      <ellipse cx="60" cy="70" rx="30" ry="7.5" fill="#f2e7d4" />
      <ellipse cx="60" cy="70.6" rx="26" ry="6" fill="url(#aCrema)" />
      <ellipse cx="50" cy="69" rx="10" ry="2" fill="#fff" opacity="0.25" />
      <path d="M90 76h7a9 9 0 0 1 0 18H86" fill="none" stroke="#d6c3a6" strokeWidth="4.2" strokeLinecap="round" />
      <ellipse cx="40" cy="92" rx="3" ry="9" fill="#fff" opacity="0.35" transform="rotate(8 40 92)" />
    </svg>
  );
}

export function Serve() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <Defs />
      <Shadow cx={60} cy={108} rx={46} long={30} />
      {/* блюдце */}
      <ellipse cx="60" cy="100" rx="48" ry="9" fill="url(#aPorc)" />
      <ellipse cx="60" cy="98.5" rx="36" ry="5.4" fill="#e3d4ba" />
      {/* ложечка */}
      <path d="M92 98l14 -6" stroke="#b3a998" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="90" cy="99" rx="5" ry="2.4" fill="#c9bfae" />
      {/* чашка */}
      <path d="M26 52h68l-7 36a15 15 0 0 1-15 12H48a15 15 0 0 1-15-12z" fill="url(#aPorc)" />
      <path d="M94 58h8a10 10 0 0 1 0 20H90" fill="none" stroke="#d6c3a6" strokeWidth="4.5" strokeLinecap="round" />
      <ellipse cx="60" cy="52" rx="34" ry="8.5" fill="#f4ebdb" />
      <ellipse cx="60" cy="52.6" rx="29.5" ry="6.6" fill="url(#aCrema)" />
      {/* розетта латте-арта */}
      <g fill="none" stroke="#fff5e2" strokeWidth="1.8" strokeLinecap="round" opacity="0.92">
        <path d="M60 57.5V47" />
        <path d="M60 55c-5-1-8-2.4-9-4.4M60 55c5-1 8-2.4 9-4.4" />
        <path d="M60 52.4c-4-1-6.4-2-7.4-3.6M60 52.4c4-1 6.4-2 7.4-3.6" />
        <path d="M60 49.8c-3-.8-4.6-1.5-5.4-2.7M60 49.8c3-.8 4.6-1.5 5.4-2.7" />
      </g>
      <ellipse cx="40" cy="72" rx="4.5" ry="13" fill="#fff" opacity="0.4" transform="rotate(8 40 72)" />
      {/* пар */}
      <g fill="none" stroke="#fff5e2" strokeOpacity="0.8" strokeWidth="3" strokeLinecap="round">
        <path className="ar-steam ar-steam--1" d="M48 36c-6-7 6-12 0-20" />
        <path className="ar-steam ar-steam--2" d="M62 36c-6-7 6-12 0-20" />
        <path className="ar-steam ar-steam--3" d="M76 36c-6-7 6-12 0-20" />
      </g>
    </svg>
  );
}

export { Bean3 as Bean };

/* ---------- молекула кофеина: тонкий фоновый рисунок раскрытых экранов ---------- */
export function Caffeine() {
  return (
    <svg className="pr-molecule" viewBox="0 0 420 380" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        {/* шестичленное кольцо */}
        <path d="M200 140l52 30v60l-52 30-52-30v-60z" />
        {/* пятичленное кольцо */}
        <path d="M252 170l58-20 35 50-35 50-58-20" />
        {/* заместители */}
        <path d="M196 140V86M206 140V86" />
        <path d="M196 260v54M206 260v54" />
        <path d="M148 170l-54-30M148 230l-54 30" />
        <path d="M310 150v-56" />
        <path d="M345 200h46" />
      </g>
      <g fill="currentColor" fontFamily="Manrope, sans-serif" fontSize="22" fontWeight="600">
        <text x="190" y="76">O</text>
        <text x="190" y="340">O</text>
        <text x="66" y="136">N</text>
        <text x="66" y="276">N</text>
        <text x="300" y="86">N</text>
        <text x="394" y="206">N</text>
      </g>
    </svg>
  );
}

/* ---------- плавающие кофейные зёрна: фон экрана с отзывами; разные размеры и скорости создают глубину ---------- */
const FIELD = [
  { x: 6, y: 18, s: 54, r: -20, d: 26, b: 0 },
  { x: 88, y: 12, s: 86, r: 30, d: 34, b: 3 },
  { x: 18, y: 70, s: 120, r: 12, d: 40, b: 5 },
  { x: 74, y: 62, s: 60, r: -34, d: 30, b: 1 },
  { x: 50, y: 6, s: 34, r: 50, d: 22, b: 0 },
  { x: 92, y: 86, s: 110, r: -8, d: 38, b: 4 },
  { x: 40, y: 88, s: 44, r: 24, d: 28, b: 1 },
  { x: 62, y: 38, s: 28, r: -50, d: 20, b: 0 },
];

export function BeanField() {
  return (
    <div className="pr-beans">
      {FIELD.map((b, i) => (
        <svg
          key={i}
          className="pr-beans__b"
          viewBox="-30 -36 60 72"
          style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.s, '--r': `${b.r}deg`, '--d': `${b.d}s`, '--bl': `${b.b}px`, '--k': i }}
        >
          <defs>
            <radialGradient id={`bf${i}`} cx="30%" cy="24%" r="85%">
              <stop offset="0" stopColor="#a8714b" />
              <stop offset="0.55" stopColor="#5e351d" />
              <stop offset="1" stopColor="#24130a" />
            </radialGradient>
          </defs>
          <ellipse cx="0" cy="0" rx="22" ry="31" fill={`url(#bf${i})`} />
          <path d="M0 -29c-9 18 9 40 0 58" fill="none" stroke="#150a04" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="-9" cy="-11" rx="5" ry="10" fill="#fff" opacity="0.14" />
        </svg>
      ))}
    </div>
  );
}
