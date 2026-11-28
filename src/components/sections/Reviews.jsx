import { useRef } from 'react';
import Reveal from '../Reveal.jsx';
import { home, reviews } from '../../content/index.js';
import { prefersReducedMotion } from '../../hooks/useInView.js';
import './Reviews.css';

/*
  Отзывы — лента цитат без карточек: на ПК листается стрелками, на телефоне — свайпом,
  следующий отзыв виден краем. Отзывов может быть много, это дополнительный контент.
*/
export default function Reviews() {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    const track = trackRef.current;
    const item = track?.firstElementChild;
    if (!track || !item) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: dir * (item.offsetWidth + gap),
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="surface-milk section reviews" id="reviews">
      <div className="wrap">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">Отзывы</span>
            <h2 className="h2">{home.reviews.title}</h2>
          </div>
          <div className="reviews__side">
            <p className="text-soft">{home.reviews.text}</p>
            <div className="reviews__nav">
              <button type="button" onClick={() => scroll(-1)} aria-label="Предыдущие отзывы">
                ←
              </button>
              <button type="button" onClick={() => scroll(1)} aria-label="Следующие отзывы">
                →
              </button>
            </div>
          </div>
        </Reveal>

        <div className="reviews__track" ref={trackRef}>
          {reviews.map((r, i) => {
            const rating = Math.max(1, Math.min(5, Math.round(Number(r.rating) || 5)));
            return (
              <Reveal as="figure" key={r.name + i} className="review" delay={Math.min(i, 3) * 0.1}>
                {/* кавычки «» вокруг текста убираются, даже если их впишут в админке */}
                <blockquote className="review__text">{r.text.replace(/^[\s«"„“]+|[\s»"“”]+$/g, '')}</blockquote>
                <figcaption className="review__author">
                  <img className="review__avatar" src={r.avatar} alt="" width="48" height="48" loading="lazy" />
                  <span>
                    <b className="review__name">{r.name}</b>
                    <small className="review__note">{r.note}</small>
                  </span>
                  <span className="review__stars" aria-label={`Оценка ${rating} из 5`}>
                    {'★'.repeat(rating)}
                    {'☆'.repeat(5 - rating)}
                  </span>
                </figcaption>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
