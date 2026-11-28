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
  const tel = `tel:${settings.phone.replace(/[^\d+]/g, '')}`;

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          {/* слева — бренд и приглашение */}
          <div className="footer__brand">
            <Link className="logo footer__logo" to="/">
              {settings.brand}
            </Link>
            <p className="footer__title">{settings.footerTitle}</p>
            <p className="footer__text">{settings.footerText}</p>
          </div>

          {/* навигация */}
          <nav className="footer__col" aria-label="Навигация в подвале">
            <span className="footer__label">Сайт</span>
            {NAV.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>

          {/* контакты и соцсети */}
          <div className="footer__col">
            <span className="footer__label">Кофейня</span>
            <span>{settings.address}</span>
            <span>Ежедневно {settings.hours}</span>
            <a href={tel}>{settings.phone}</a>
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
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {settings.brand}. Все права защищены
          </span>
          <span className="footer__tagline">{settings.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
