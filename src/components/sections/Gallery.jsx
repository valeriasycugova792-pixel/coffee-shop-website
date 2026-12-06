import { useEffect, useRef } from 'react';
import Reveal from '../Reveal.jsx';
import { prefersReducedMotion } from '../../hooks/useInView.js';
import './Gallery.css';

/*
  Галерея-лента: фото в форме арок.
  Лента медленно едет сама (туда и обратно). Когда человек наводит мышь, касается или листает, она останавливается
  и снова трогается через пару секунд. Мышью ленту можно «тянуть» (с инерцией), пальцем — свайпать.
  При включённом «уменьшении движения» в системе автоскролла нет.
  Это второстепенный контент «полистать», поэтому горизонтальная прокрутка уместна на всех экранах.
*/
export default function Gallery({ id, title, images, className = "" }) {
  const stripRef = useRef(null);
  const trackRef = useRef(null);

  // лента всё время едет вперёд, у края сразу разворачивается и едет назад, без остановок
  useEffect(() => {
    const st = stripRef.current;
    const tr = trackRef.current;
    if (!st || !tr || prefersReducedMotion()) return undefined;
    let raf = 0;
    let visible = false;
    let x = 0;
    let dir = 1;
    let last = performance.now();
    const speed = 60; // пикселей в секунду
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.05 });
    io.observe(st);
    const tick = (now) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      if (visible) {
        const max = Math.max(0, tr.scrollWidth - st.clientWidth);
        x += dir * speed * dt;
        if (x >= max) { x = max; dir = -1; }
        else if (x <= 0) { x = 0; dir = 1; }
        tr.style.transform = `translate3d(${-x}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  return (
    <section className={`light gallery ${className}`} id={id}>
      <div className="wrap">
        <Reveal as="h2" className="h2 h2--center">
          {title}
        </Reveal>
      </div>

      <div className="strip" ref={stripRef} aria-label="Галерея фотографий">
        <div className="strip__track" ref={trackRef}>
        {images.map((img, i) => (
          <div className="strip__item" key={img.image + i}>
            <img src={img.image} alt={img.alt} loading="lazy" draggable="false" />
          </div>
        ))}
        </div>
      </div>

    </section>
  );
}
