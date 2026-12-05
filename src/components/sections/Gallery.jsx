import { useEffect, useRef } from 'react';
import Reveal from '../Reveal.jsx';
import './Gallery.css';

/*
  Галерея-лента: фото в форме арок.
  Лента НЕ едет сама: она стоит на месте и двигается только тогда, когда человек листает её сам.
  Мышью ленту можно «тянуть» (с инерцией), пальцем — свайпать, колесом мыши и стрелками клавиатуры — прокручивать.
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
