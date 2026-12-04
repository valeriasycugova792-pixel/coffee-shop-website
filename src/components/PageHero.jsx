import './PageHero.css';

// Первый экран внутренних страниц: однотонный тёмный фон, надзаголовок, заголовок и текст.
// children — необязательный блок под текстом (например, вкладки категорий на странице «Меню»).
// капли кофе, стекающие с нижнего края шапки: положение, ширина, длина и задержка у каждой свои
const DRIPS = [
  { x: 6, w: 22, h: 54, d: 0 },
  { x: 17, w: 14, h: 84, d: 1.8 },
  { x: 29, w: 26, h: 46, d: 0.9 },
  { x: 41, w: 16, h: 96, d: 2.6 },
  { x: 53, w: 24, h: 60, d: 0.4 },
  { x: 64, w: 14, h: 78, d: 3.2 },
  { x: 75, w: 28, h: 50, d: 1.3 },
  { x: 87, w: 16, h: 90, d: 2.2 },
  { x: 95, w: 20, h: 58, d: 0.7 },
];

export default function PageHero({ eyebrow, title, text, children, drips, className = '' }) {
  return (
    <section className={`page-hero${className ? ` ${className}` : ''}`}>
      <div className="wrap page-hero__inner">
        {eyebrow && <span className="eyebrow page-hero__eyebrow">{eyebrow}</span>}
        <h1 className="page-hero__title">{title}</h1>
        {text && <p className="page-hero__text">{text}</p>}
        {children && <div className="page-hero__extra">{children}</div>}
      </div>
      {drips && (
        <div className="page-hero__drips" aria-hidden="true">
          {/* волнистый край: кофе разливается неровной линией */}
          <svg className="page-hero__wave" viewBox="0 0 1440 44" preserveAspectRatio="none">
            <path d="M0 0H1440V14C1370 36 1300 34 1220 18S1070 4 990 20 850 40 770 22 630 6 550 24 410 40 330 20 170 8 90 26 20 30 0 20Z" />
          </svg>
          {DRIPS.map((d, i) => (
            <span key={i} style={{ '--x': d.x + '%', '--w': d.w + 'px', '--h': d.h + 'px', '--d': d.d + 's' }}>
              <svg viewBox="0 0 40 120" preserveAspectRatio="none">
                <path d="M0 0C12 0 16 10 17 30L17 70C17 76 12 82 12 92C12 104 16 112 20 112C24 112 28 104 28 92C28 82 23 76 23 70L23 30C24 10 28 0 40 0Z" />
              </svg>
              <i />
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
