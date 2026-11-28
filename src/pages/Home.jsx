import Hero from '../components/sections/Hero.jsx';
import About from '../components/sections/About.jsx';
import Atmo from '../components/sections/Atmo.jsx';
import MenuSection from '../components/menu/MenuSection.jsx';
import Favorites from '../components/sections/Favorites.jsx';
import Benefits from '../components/sections/Benefits.jsx';
import Gallery from '../components/sections/Gallery.jsx';
import Reviews from '../components/sections/Reviews.jsx';
import Cashback from '../components/sections/Cashback.jsx';
import Contacts from '../components/sections/Contacts.jsx';
import { home, gallery, settings } from '../content/index.js';
import { usePageMeta } from '../hooks/usePageMeta.js';

// Главная страница: блоки идут в том же порядке, что и в макете
export default function Home() {
  usePageMeta(
    `${settings.brand} — кофейня на ${settings.address}`,
    `${settings.brand} — кофейня на ${settings.address}. Свежий кофе, матча, выпечка и уютная атмосфера. Ежедневно ${settings.hours}.`
  );

  return (
    <>
      <Hero />
      <About id="about" data={{ ...home.about, sign: settings.tagline }} linkTo="/about" />
      <Atmo id="pause" data={home.atmo} />
      <MenuSection />
      <Favorites />
      <Benefits />
      <Gallery id="gallery" title={home.gallery.title} images={gallery} />
      <Cashback />
      <Reviews />
      <Contacts />
    </>
  );
}
