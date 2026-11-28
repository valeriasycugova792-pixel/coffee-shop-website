import { Link } from 'react-router-dom';
import Reveal from '../Reveal.jsx';
import { home } from '../../content/index.js';
import './Benefits.css';

// «Причины заглянуть»: заголовок и кнопка слева, нумерованный список справа — без карточек
export default function Benefits() {
  const b = home.benefits;
  return (
    <section className="surface-dark section benefits">
      <div className="wrap benefits__grid">
        <Reveal className="benefits__aside">
          <span className="eyebrow">Почему MERÀ</span>
          <h2 className="h2">{b.title}</h2>
          <Link className="btn btn--primary benefits__btn" to="/menu">
            {b.button} <span className="btn__arrow">→</span>
          </Link>
        </Reveal>

        <ol className="benefits__list">
          {b.items.map((item, i) => (
            <Reveal as="li" key={item.title} className="benefit" delay={i * 0.12}>
              <span className="benefit__num">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="h3">{item.title}</h3>
              <p className="text-soft">{item.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
