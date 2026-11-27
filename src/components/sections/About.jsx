import { Link } from 'react-router-dom';
import Reveal from '../Reveal.jsx';
import './About.css';

// Блок «фото + текст». Фото показывается целиком, в своих пропорциях.
// Используется на главной и на странице «О нас».
export default function About({ data, id, linkTo }) {
  return (
    <section className="about section" id={id}>
      <div className="wrap about__grid">
        <Reveal variant="left" className="about__media">
          <img src={data.imageMain} alt={data.imageMainAlt} loading="lazy" />
        </Reveal>

        <Reveal variant="right" className="about__text">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="h2 h2--line">{data.title}</h2>
          {data.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {data.sign && <div className="sign about__sign">{data.sign}</div>}
          {linkTo && data.link && (
            <Link className="lnk" to={linkTo}>
              {data.link}
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}
