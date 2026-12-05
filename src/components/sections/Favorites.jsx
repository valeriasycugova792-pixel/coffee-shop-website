import { Link } from 'react-router-dom';
import Reveal from '../Reveal.jsx';
import { home, favorites, formatPrice } from '../../content/index.js';
import './Favorites.css';

// «Наши фавориты»: 3 позиции в ряд. Ключевой контент — на телефоне столбиком, без свайпа.
export default function Favorites() {
  const f = home.favorites;
  return (
    <section className="surface-oat section favorites" id="popular">
      <div className="wrap">
        <Reveal className="section-head">
          <div>
            <span className="eyebrow">{f.eyebrow}</span>
            <h2 className="h2">{f.title}</h2>
          </div>
          <p className="text-soft">{f.text}</p>
        </Reveal>

        {/* карточки выезжают слева направо по порядку: первая, вторая, третья */}
        <div className="fav-grid">
          {favorites.map((item, i) => (
            <Reveal as={Link} to="/menu" variant="left" className="fav" key={item.title} delay={i * 0.22}>
              <div className="photo fav__photo">
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
              </div>
              <h3 className="h3 fav__title">{item.title}</h3>
              <p className="text-soft fav__text">{item.text}</p>
              <div className="fav__meta">
                <span className="fav__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="fav__price">{formatPrice(item.price)}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
