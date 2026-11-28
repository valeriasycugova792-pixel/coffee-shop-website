import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from '../Reveal.jsx';
import { useInView, prefersReducedMotion } from '../../hooks/useInView.js';
import { home } from '../../content/index.js';
import './Cashback.css';

export default function Cashback() {
  const c = home.cashback;
  const [numRef, inView] = useInView({ threshold: 0.5 });
  const [value, setValue] = useState(() => (prefersReducedMotion() ? c.percent : 0));

  // счётчик 0 → 10% при появлении блока
  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    const start = performance.now();
    let raf;
    const step = (t) => {
      const k = Math.min((t - start) / 1400, 1);
      setValue(Math.round(c.percent * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, c.percent]);

  // отдельная полоса: картинка слева, крупная цифра и текст справа
  return (
    <section className="surface-oat cashback">
      <div className="wrap cashback__grid">
        <Reveal variant="left" className="cashback__visual">
          <img src={c.image} alt={c.imageAlt} loading="lazy" />
        </Reveal>
        <Reveal className="cashback__text">
          <span className="eyebrow">{c.eyebrow}</span>
          <div className="cashback__row">
            <div className="cashback__big" ref={numRef} aria-label={`${c.percent}%`}>
              {value}%
            </div>
            <h2 className="cashback__title">{c.title}</h2>
          </div>
          <p className="lead">{c.text}</p>
          <Link className="btn btn--olive" to="/#contacts">
            {c.button} <span className="btn__arrow">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
