import Reveal from '../Reveal.jsx';
import { typo } from '../../content/index.js';
import './Atmo.css';

// Широкое атмосферное фото фоном, поверх него — цитата
export default function Atmo({ data, id }) {
  return (
    <section className="atmo" id={id} aria-label={data.imageAlt}>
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
        <Reveal>
          <span className="eyebrow atmo__eyebrow">{data.eyebrow}</span>
          <p className="atmo__quote">
            {typo(`${data.quoteStart} `)}
            <em>{data.quoteAccent}</em> {data.quoteEnd}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
