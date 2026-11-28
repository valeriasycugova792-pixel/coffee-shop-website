import Reveal from '../Reveal.jsx';
import { home, settings } from '../../content/index.js';
import './Contacts.css';

// Контакты: список «подпись — значение» с тонкими линиями слева, карта-схема справа
export default function Contacts() {
  const c = home.contacts;
  const tel = `tel:${settings.phone.replace(/[^\d+]/g, '')}`;
  const info = [
    { label: 'Адрес', value: settings.address },
    { label: 'Часы работы', value: `Ежедневно, ${settings.hours}` },
    { label: 'Телефон', value: settings.phone, href: tel },
  ];

  return (
    <section className="surface-dark section contacts" id="contacts">
      <div className="wrap contacts__grid">
        <Reveal className="contacts__text">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2 className="h2">{c.title}</h2>
          <p className="text-soft contacts__lead">{c.text}</p>

          <dl className="info">
            {info.map(({ label, value, href }) => (
              <div className="info__row" key={label}>
                <dt>{label}</dt>
                <dd>{href ? <a href={href}>{value}</a> : value}</dd>
              </div>
            ))}
          </dl>

          <a className="btn btn--primary" href={settings.routeUrl} target="_blank" rel="noopener noreferrer">
            {c.button} <span className="btn__arrow">→</span>
          </a>
        </Reveal>

        <Reveal variant="right" className="map-wrap">
          <a
            className="map"
            href={settings.routeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Открыть ${settings.address} на карте`}
          >
            <svg viewBox="0 0 400 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <g stroke="rgba(244,237,227,0.16)" strokeWidth="10" fill="none">
                <path d="M-10 90L410 140M-10 250L410 220M120-10L170 350M300-10L260 350" />
              </g>
              <g stroke="rgba(244,237,227,0.08)" strokeWidth="4">
                <path d="M-10 170L410 180M60-10L40 350M220-10L230 350" />
              </g>
            </svg>
            <span className="map__pin" />
            <span className="map__label">
              MERÀ · {settings.address} <span aria-hidden="true">→</span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
