import Reveal from '../Reveal.jsx';
import { PinIcon, ClockIcon, PhoneIcon } from '../Icons.jsx';
import { home, settings } from '../../content/index.js';
import './Contacts.css';

export default function Contacts() {
  const c = home.contacts;
  const tel = `tel:${settings.phone.replace(/[^\d+]/g, '')}`;
  const info = [
    { Icon: PinIcon, label: 'Наш адрес', value: settings.address },
    { Icon: ClockIcon, label: 'Время работы', value: settings.hours },
    { Icon: PhoneIcon, label: 'Контакты', value: settings.phone, href: tel },
  ];

  return (
    <section className="contacts section" id="contacts">
      <div className="wrap contacts__grid">
        <Reveal className="contacts__text">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2 className="h2 h2--line">{c.title}</h2>
          <p className="contacts__lead">{c.text}</p>

          <div className="info">
            {info.map(({ Icon, label, value, href }, i) => (
              <Reveal key={label} delay={i * 0.12}>
                <div className="info__card">
                  <Icon />
                  <b className="info__label">{label}</b>
                  <span className="info__value">{href ? <a href={href}>{value}</a> : value}</span>
                </div>
              </Reveal>
            ))}
          </div>

          <a className="btn btn--primary contacts__btn" href={settings.routeUrl} target="_blank" rel="noopener noreferrer">
            {c.button}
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
              <g stroke="#f4f2ec" strokeWidth="10" fill="none">
                <path d="M-10 90L410 140M-10 250L410 220M120-10L170 350M300-10L260 350" />
              </g>
              <g stroke="#e9e6de" strokeWidth="4">
                <path d="M-10 170L410 180M60-10L40 350M220-10L230 350" />
              </g>
            </svg>
            <span className="map__pin" />
            <span className="map__label">{settings.address}</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
