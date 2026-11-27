import { Link } from 'react-router-dom';
import { settings } from '../content/index.js';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './Icons.jsx';
import { NAV } from './Header.jsx';
import './Footer.css';

// Номер WhatsApp можно указать цифрами — ссылка соберётся сама
const whatsappUrl = (v) => (!v ? '' : /^https?:/.test(v) ? v : `https://wa.me/${v.replace(/\D/g, '')}`);

export default function Footer() {
  const socials = [
    { label: 'Instagram', href: settings.instagram, Icon: InstagramIcon },
    { label: 'TikTok', href: settings.tiktok, Icon: TikTokIcon },
    { label: 'WhatsApp', href: whatsappUrl(settings.whatsapp), Icon: WhatsAppIcon },
  ];

  return (
    <footer className="footer">
      <div className="wrap">
        <h3 className="footer__title">{settings.footerTitle}</h3>
        <p className="footer__text">{settings.footerText}</p>

        <div className="soc">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href || '#'}
              aria-label={label}
              {...(href ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <Icon />
            </a>
          ))}
        </div>

        <div className="sign">{settings.tagline}</div>

        <div className="footer__bottom">
          <Link className="logo footer__logo" to="/">
            {settings.brand}
          </Link>
          <nav className="footer__nav" aria-label="Навигация в подвале">
            {NAV.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
          <span>
            © {new Date().getFullYear()} {settings.brand}. Все права защищены
          </span>
        </div>
      </div>
    </footer>
  );
}
