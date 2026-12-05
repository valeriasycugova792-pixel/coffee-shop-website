import { useInView } from '../../hooks/useInView.js';
import { typo } from '../../content/index.js';
import './Atmo.css';

// Широкое атмосферное фото, рядом или поверх него цитата.
// Появление по порядку: сначала проявляется фото, потом всплывает надпись с адресом и в конце сама цитата.
export default function Atmo({ data, id }) {
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <section className={`atmo${inView ? ' is-in' : ''}`} id={id} ref={ref} aria-label={data.imageAlt}>
      <div className="atmo__bg" aria-hidden="true">
        {/* imagePosition — какую часть фото держать в кадре (по умолчанию из CSS) */}
        <img
          src={data.image}
          alt=""
          loading="lazy"
          decoding="async"
          style={data.imagePosition ? { objectPosition: data.imagePosition } : undefined}
        />
      </div>
      <div className="wrap">
        <span className="eyebrow atmo__eyebrow">{data.eyebrow}</span>
        <p className="atmo__quote">
          {typo(`${data.quoteStart} `)}
          <em>{data.quoteAccent}</em> {data.quoteEnd}
        </p>
      </div>
    </section>
  );
}
