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

  // программу выключили в админке: блок не показываем
  if (c.enabled === false) return null;

  return (
    <Reveal variant="scale" className="cashback">
      <div className="cashback__text">
        <span className="eyebrow">{c.eyebrow}</span>
        <h2 className="h2">{c.title}</h2>
        <div className="cashback__big" ref={numRef} aria-label={`${c.percent}%`}>
          {value}%
        </div>
        <p>{c.text}</p>
        <Link className="btn btn--olive" to="/#contacts">
          {c.button}
        </Link>
      </div>
      <div className="cashback__visual">
        <img src={c.image} alt={c.imageAlt} loading="lazy" />
      </div>
    </Reveal>
  );
}
