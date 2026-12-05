import './PageHero.css';

// Первый экран внутренних страниц: однотонный тёмный фон, надзаголовок, заголовок и текст.
// children — необязательный блок под текстом (например, вкладки категорий на странице «Меню»).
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
        </div>
      )}
    </section>
  );
}
