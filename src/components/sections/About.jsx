import { Link } from 'react-router-dom';
import Reveal from '../Reveal.jsx';
import './About.css';

// «Фото + текст»: крупное фото слева, текст справа прижат к нижнему краю фото.
// Используется на главной и на странице «О нас» (reverse — фото справа).
export default function About({ data, id, linkTo, reverse = false }) {
  const [first, ...rest] = data.paragraphs;
  return (
    <section className={`about surface-milk section${reverse ? ' about--reverse' : ''}`} id={id}>
      <div className="wrap about__grid">
        <Reveal variant={reverse ? 'right' : 'left'} className="photo about__photo">
          <img src={data.imageMain} alt={data.imageMainAlt} loading="lazy" />
        </Reveal>

        <Reveal className="about__text">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="h2 about__title">{data.title}</h2>
          <p className="lead">{first}</p>
          {rest.map((p, i) => (
            <p key={i} className="text-soft about__p">
              {p}
            </p>
          ))}
          <div className="about__foot">
            {data.sign && <span className="about__sign">{data.sign}</span>}
            {linkTo && data.link && (
              <Link className="lnk" to={linkTo}>
                {data.link.replace(/\s*→\s*$/, '')} <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
