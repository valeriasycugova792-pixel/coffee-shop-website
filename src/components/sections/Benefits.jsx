import { Link } from 'react-router-dom';
import Reveal from '../Reveal.jsx';
import { useInView } from '../../hooks/useInView.js';
import { home, settings, typo } from '../../content/index.js';
import './Benefits.css';

/*
  «Повод остаться подольше»: редакционная композиция вместо трёх одинаковых карточек.
  Фото и список лежат в одной сетке: фото начинается на первой линии списка и заканчивается
  на последней, а подпись к фото стоит на одном уровне со строкой «адрес + кнопка».
  Появление запускается один раз, когда секция в кадре.
*/
export default function Benefits() {
  const b = home.benefits;
  const [ref, inView] = useInView({ threshold: 0.16 });
  const rows = b.items.length;

  return (
    <section className={`benefits${inView ? ' is-in' : ''}`} ref={ref} aria-labelledby="benefits-title">
      <div className="wrap benefits__grid" style={{ '--rows': rows }}>
        <header className="benefits__head">
          {b.eyebrow && <span className="eyebrow benefits__eyebrow">{b.eyebrow}</span>}
          <h2 className="h2 benefits__title" id="benefits-title">
            <span className="benefits__line">
              <span>{typo(b.title)}</span>
            </span>
            {b.titleAccent && (
              <span className="benefits__line">
                <em>{b.titleAccent}</em>
              </span>
            )}
          </h2>
          {b.intro && <p className="benefits__intro">{typo(b.intro)}</p>}
        </header>

        {b.image && (
          <div className="benefits__frame">
            <img src={b.image} alt={b.imageAlt || ''} loading="lazy" decoding="async" />
          </div>
        )}
        {b.imageCaption && <p className="benefits__caption">{b.imageCaption}</p>}

        <ol className="benefits__list" role="list">
          {b.items.map((item, i) => (
            <Reveal as="li" className="benefit" key={item.title} style={{ '--i': i, '--row': i + 2 }}>
              <span className="benefit__num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="h3 benefit__title">{item.title}</h3>
              <p className="benefit__text">{item.text}</p>
            </Reveal>
          ))}

          {/* финал списка: где нас найти и главное действие */}
          <li className="benefits__cta" style={{ '--i': rows, '--row': rows + 2 }}>
            <span className="benefits__where">
              {settings.address}, {settings.city}
            </span>
            <Link className="btn btn--primary" to="/menu">
              {b.button}
            </Link>
          </li>
        </ol>
      </div>
    </section>
  );
}
