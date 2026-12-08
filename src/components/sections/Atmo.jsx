import { useInView } from '../../hooks/useInView.js';
import { typo } from '../../content/index.js';
import './Atmo.css';

// Широкое атмосферное фото, рядом или поверх него цитата.
// Появление по порядку: сначала проявляется фото, потом всплывает надпись с адресом и в конце сама цитата.
export default function Atmo({ data, id }) {
  const [ref, inView] = useInView({ threshold: 0.3 });

  // цитата по словам, чтобы они выходили на фото по очереди; выделенное слово остаётся курсивом
  const words = [
    ...typo(data.quoteStart).split(' ').map((w) => ({ w })),
    { w: data.quoteAccent, em: true },
    ...typo(data.quoteEnd).split(' ').map((w) => ({ w })),
  ].filter((x) => x.w);

  return (
    <section className={`atmo${inView ? ' is-in' : ''}`} id={id} ref={ref} aria-label={data.imageAlt}>
      <div className="atmo__bg" aria-hidden="true">
        {/* imagePosition — какую часть фото держать в кадре (по умолчанию из CSS) */}
        <picture>
          {data.imageMobile && <source media="(max-width: 700px)" srcSet={data.imageMobile} />}
          <img
            src={data.image}
            alt=""
            loading="lazy"
            decoding="async"
            style={data.imagePosition ? { objectPosition: data.imagePosition } : undefined}
          />
        </picture>
      </div>
      <div className="wrap">
        <span className="eyebrow atmo__eyebrow">{data.eyebrow}</span>
        <p className="atmo__quote" aria-label={`${data.quoteStart} ${data.quoteAccent} ${data.quoteEnd}`}>
          {words.map((x, i) => (
            <span key={i} aria-hidden="true">
              {i > 0 && ' '}
              <span className="atmo__w" style={{ '--i': i }}>
                {x.em ? <em>{x.w}</em> : x.w}
              </span>
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
