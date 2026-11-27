import { useRef } from 'react';
import Reveal from '../Reveal.jsx';
import Cashback from './Cashback.jsx';
import { home, reviews } from '../../content/index.js';
import { prefersReducedMotion } from '../../hooks/useInView.js';
import './Reviews.css';

/*
  Отзывы — лента карточек. Отзывов может быть много, это дополнительный контент,
  поэтому горизонтальная прокрутка: на ПК — стрелками, на телефоне — свайпом,
  следующая карточка видна краем. Ниже в той же секции — плашка кешбэка (как в макете).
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
        <Reveal className="reviews__head">
          <h2 className="h2 h2--line h2--center">{home.reviews.title}</h2>
          <p className="sub">{home.reviews.text}</p>
        </Reveal>

        <div className="reviews__nav">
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
                <img className="review__avatar" src={r.avatar} alt={r.name} width="60" height="60" loading="lazy" />
                <b className="review__name">{r.name}</b>
                <small className="review__note">{r.note}</small>
                <div className="review__stars" aria-label={`Оценка ${rating} из 5`}>
                  {'★'.repeat(rating)}
                  {'☆'.repeat(5 - rating)}
                </div>
                <p className="review__text">{r.text}</p>
              </article>
            </Reveal>
            );
          })}
        </div>

        <Cashback />
      </div>
    </section>
  );
}
