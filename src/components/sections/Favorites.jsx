import { Link } from 'react-router-dom';
import Reveal from '../Reveal.jsx';
import { home, favorites, formatPrice } from '../../content/index.js';
import './Favorites.css';

// «Наши фавориты»: 3 карточки в ряд. Это ключевые позиции,
// поэтому на телефоне они идут столбиком — все видны сразу, без свайпа.
export default function Favorites() {
  const f = home.favorites;
  return (
    <section className="light2 section" id="popular">
      <div className="wrap">
        <Reveal className="fav-head">
          <div>
            <span className="eyebrow">{f.eyebrow}</span>
            <h2 className="h2 h2--caps">{f.title}</h2>
          </div>
          <p className="sub">{f.text}</p>
        </Reveal>

        <div className="fav-grid">
          {favorites.map((item, i) => (
            <Reveal as={Link} to="/menu" className="fav" key={item.title} delay={i * 0.14}>
              <div className="fav__media">
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
              </div>
              <div className="fav__body">
                <span className="fav__num">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3 fav__title">{item.title}</h3>
                <p className="fav__text">{item.text}</p>
                <span className="fav__price">{formatPrice(item.price)}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
