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

  useEffect(() => {
    const st = stripRef.current;
    if (!st) return;
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let lastX = 0;
    let velocity = 0;
    let inertiaRaf = 0;

    // автоскролл
    const auto = !prefersReducedMotion();
    let pos = st.scrollLeft;
    let dir = 1;
    let paused = false;
    let visible = false;
    let resumeTimer = 0;
    let autoRaf = 0;

    const pause = () => {
      paused = true;
      clearTimeout(resumeTimer);
    };
    const resumeLater = (ms = 2200) => {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        paused = false;
        pos = st.scrollLeft;
      }, ms);
    };

    const tick = () => {
      if (auto && visible && !paused && !down) {
        const max = st.scrollWidth - st.clientWidth;
        if (Math.abs(st.scrollLeft - pos) > 2) pos = st.scrollLeft; // человек сдвинул сам
        pos += dir * 0.55;
        if (pos >= max) {
          pos = max;
          dir = -1;
        } else if (pos <= 0) {
          pos = 0;
          dir = 1;
        }
        st.scrollLeft = pos;
      }
      autoRaf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.2 });
    io.observe(st);
    const onEnter = () => pause();
    const onLeave = () => resumeLater(1200);
    const onTouch = () => {
      pause();
      resumeLater(3000);
    };
    st.addEventListener('mouseenter', onEnter);
    st.addEventListener('mouseleave', onLeave);
    st.addEventListener('touchstart', onTouch, { passive: true });
    st.addEventListener('touchend', onTouch, { passive: true });
    st.addEventListener('wheel', onTouch, { passive: true });
    st.addEventListener('focus', onEnter);
    st.addEventListener('blur', onLeave);
    if (auto) autoRaf = requestAnimationFrame(tick);

    // после отпускания мыши лента ещё немного «доезжает» по инерции
    const inertia = () => {
      if (Math.abs(velocity) > 0.3 && !down) {
        st.scrollLeft -= velocity;
        velocity *= 0.94;
        inertiaRaf = requestAnimationFrame(inertia);
      }
    };

    const onDown = (e) => {
      if (e.pointerType !== 'mouse') return;
      down = true;
      startX = lastX = e.clientX;
      startLeft = st.scrollLeft;
      velocity = 0;
      cancelAnimationFrame(inertiaRaf);
      st.classList.add('is-dragging');
    };
    const onMove = (e) => {
      if (!down) return;
      st.scrollLeft = startLeft - (e.clientX - startX);
      velocity = e.clientX - lastX;
      lastX = e.clientX;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      st.classList.remove('is-dragging');
      inertia();
    };

    st.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    return () => {
      cancelAnimationFrame(inertiaRaf);
      cancelAnimationFrame(autoRaf);
      clearTimeout(resumeTimer);
      io.disconnect();
      st.removeEventListener('mouseenter', onEnter);
      st.removeEventListener('mouseleave', onLeave);
      st.removeEventListener('touchstart', onTouch);
      st.removeEventListener('touchend', onTouch);
      st.removeEventListener('wheel', onTouch);
      st.removeEventListener('focus', onEnter);
      st.removeEventListener('blur', onLeave);
      st.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <section className={`light gallery ${className}`} id={id}>
      <div className="wrap">
        <Reveal as="h2" className="h2 h2--center">
          {title}
        </Reveal>
      </div>

      <div className="strip" ref={stripRef} tabIndex={0} aria-label="Галерея фотографий, прокручивается горизонтально">
        {images.map((img, i) => (
          <div className="strip__item" key={img.image + i}>
            <img src={img.image} alt={img.alt} loading="lazy" draggable="false" />
          </div>
        ))}
      </div>

    </section>
  );
}
