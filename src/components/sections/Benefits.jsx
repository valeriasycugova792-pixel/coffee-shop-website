import { Link } from 'react-router-dom';
import Reveal from '../Reveal.jsx';
import { BENEFIT_ICONS } from '../Icons.jsx';
import { home } from '../../content/index.js';
import './Benefits.css';

// «Причины заглянуть к нам»: тёмная скруглённая карточка на светлой странице
export default function Benefits() {
  const b = home.benefits;
  return (
    <section className="benefits">
      <div className="benefits__panel">
        <div className="wrap">
          <Reveal as="h2" className="h2 h2--center">
            {b.title}
          </Reveal>

          <div className="benefits__grid">
            {b.items.map((item, i) => {
              const Icon = BENEFIT_ICONS[item.icon] || BENEFIT_ICONS.star;
              return (
                <Reveal key={item.title} delay={i * 0.14}>
                  <div className="benefit">
                    <span className="benefit__icon">
                      <Icon />
                    </span>
                    <h3 className="h3">{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <Link className="btn btn--primary" to="/menu">
              {b.button}
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
