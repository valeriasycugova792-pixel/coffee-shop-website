import { useEffect, useRef } from 'react';
import Reveal from '../Reveal.jsx';
import { prefersReducedMotion } from '../../hooks/useInView.js';
import './Gallery.css';

/*
  Галерея-лента: фото в форме арок.
  Мышью ленту можно «тянуть» (с инерцией), пальцем — свайпать.
  Пока пользователь её не трогает, лента медленно едет сама.
  Это второстепенный контент «полистать», поэтому горизонтальная прокрутка уместна на всех экранах.
*/
export default function Gallery({ id, title, images, className = "" }) {
  const stripRef = useRef(null);

  useEffect(() => {
    const st = stripRef.current;
    if (!st) return;
    const reduce = prefersReducedMotion();
    let down = false;
    let startX = 0;
    let startLeft = 0;
    let lastX = 0;
    let velocity = 0;
    let inertiaRaf = 0;
    let autoRaf = 0;
    let paused = false;
    let visible = false;
    let acc = 0;
    let resumeTimer = 0;

    const inertia = () => {
      if (Math.abs(velocity) > 0.3 && !down) {
        st.scrollLeft -= velocity;
        velocity *= 0.94;
        inertiaRaf = requestAnimationFrame(inertia);
      }
    };
    // после касания, колеса или перетаскивания лента замирает и через 3 секунды снова едет сама
    const pause = () => {
      paused = true;
      clearTimeout(resumeTimer);
    };
    const resumeLater = () => {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        if (!down) paused = false;
      }, 3000);
    };
    const pauseBriefly = () => {
      pause();
      resumeLater();
    };
    // касание пальцем тоже даёт ленте фокус — останавливаем её по фокусу только при навигации с клавиатуры
    const onFocus = () => {
      if (st.matches(':focus-visible')) pause();
    };

    const onDown = (e) => {
      if (e.pointerType !== 'mouse') return;
      down = true;
      pause();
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
      resumeLater();
    };

    // автопрокрутка: копим доли пикселя, чтобы движение было плавным в любом браузере
    const auto = () => {
      if (!reduce && !paused && visible && !document.hidden) {
        acc += 0.4;
        if (acc >= 1) {
          const step = Math.floor(acc);
          st.scrollLeft += step;
          acc -= step;
        }
        if (st.scrollLeft + st.clientWidth >= st.scrollWidth - 2) st.scrollLeft = 0;
      }
      autoRaf = requestAnimationFrame(auto);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(st);

    st.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    st.addEventListener('touchstart', pause, { passive: true });
    st.addEventListener('touchend', resumeLater, { passive: true });
    st.addEventListener('wheel', pauseBriefly, { passive: true });
    st.addEventListener('focusin', onFocus);
    st.addEventListener('focusout', resumeLater);
    autoRaf = requestAnimationFrame(auto);

    return () => {
      io.disconnect();
      cancelAnimationFrame(autoRaf);
      cancelAnimationFrame(inertiaRaf);
      clearTimeout(resumeTimer);
      st.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      st.removeEventListener('touchstart', pause);
      st.removeEventListener('touchend', resumeLater);
      st.removeEventListener('wheel', pauseBriefly);
      st.removeEventListener('focusin', onFocus);
      st.removeEventListener('focusout', resumeLater);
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
