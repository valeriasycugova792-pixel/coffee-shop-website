import { useRef } from 'react';
import Reveal from '../Reveal.jsx';
import Cashback from './Cashback.jsx';
import { home, reviews } from '../../content/index.js';
import { prefersReducedMotion } from '../../hooks/useInView.js';
import './Reviews.css';

/*
  Сначала плашка кешбэка, под ней — отзывы.
  Отзывы — лента карточек: на ПК листается стрелками, на телефоне — свайпом,
  следующая карточка видна краем. Отзывов может быть много, это дополнительный контент.
*/
export default function Reviews() {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !card) return;
    track.scrollBy({
      left: dir * (card.offsetWidth + 20),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="light reviews" id="reviews">
      <div className="wrap">
        <Cashback />

        <Reveal className="reviews__head">
          <h2 className="h2 h2--center">{home.reviews.title}</h2>
          <p className="sub">{home.reviews.text}</p>
        </Reveal>

        <div className="reviews__nav reviews__nav--mobile">
          <button type="button" onClick={() => scroll(-1)} aria-label="Предыдущие отзывы">
            ←
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label="Следующие отзывы">
            →
          </button>
        </div>

        <div className="reviews__track" ref={trackRef}>
          {reviews.map((r, i) => {
            const rating = Math.max(1, Math.min(5, Math.round(Number(r.rating) || 5)));
            return (
              <Reveal key={r.name + i} className="reviews__slot" variant={i % 2 ? 'right' : 'left'} delay={Math.min(i, 3) * 0.14}>
                <article className="review">
                  <header className="review__who">
                    <img className="review__avatar" src={r.avatar} alt={r.name} width="56" height="56" loading="lazy" />
                    <span className="review__meta">
                      <b className="review__name">{r.name}</b>
                      <small className="review__note">{r.note}</small>
                    </span>
                  </header>
                  {/* кавычки «» вокруг текста убираются, даже если их впишут в админке */}
                  <p className="review__text">{r.text.replace(/^[s«"„“]+|[s»"“”]+$/g, '')}</p>
                  <div className="review__stars" aria-label={`Оценка ${rating} из 5`}>
                    {'★'.repeat(rating)}
                    {'☆'.repeat(5 - rating)}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
