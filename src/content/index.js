// Здесь собираются все данные сайта из JSON-файлов.
// Тексты автоматически «причёсываются»: короткие слова (в, на, и…) не остаются
// в конце строки, а цена не отрывается от знака ₸.
import settingsRaw from './settings.json';
import homeRaw from './home.json';
import menuRaw from './menu.json';
import favoritesRaw from './favorites.json';
import reviewsRaw from './reviews.json';
import galleryRaw from './gallery.json';
import aboutRaw from './about.json';

const NBSP = '\u00a0';

// предлоги, союзы, частицы и местоимения: не остаются в конце строки, переносятся вместе со следующим словом
export const SHORT_WORDS =
  /(?<![\p{L}\p{N}])(в|во|к|ко|с|со|у|о|об|от|до|из|за|на|по|при|про|над|под|без|для|и|а|но|или|да|не|ни|что|как|где|чтобы|если|это|мы|вы|же|ли|бы|то|ещё|уже|так|тут|там|его|её|их|им|ей|нам|вам|мне|меня|тебя|через|между|перед|около|после|вокруг|против|тоже|также|даже|только|лишь|всё|все|вот)[ \t]+/giu;

export function typo(text) {
  if (typeof text !== 'string' || /^(\/|https?:)/.test(text)) return text;
  return text
    .replace(SHORT_WORDS, (m, w) => w + NBSP)
    .replace(/[ \t]+—/g, NBSP + '—')
    .replace(/(\d)[ \t]+(%|₸|–)/g, '$1' + NBSP + '$2')
    .replace(/–[ \t]+(\d)/g, '–' + NBSP + '$1');
}

function deepTypo(value) {
  if (Array.isArray(value)) return value.map(deepTypo);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deepTypo(v)]));
  }
  return typo(value);
}

// 1400 → «1 400 ₸»
export function formatPrice(value) {
  const num = Number(value) || 0;
  return `${num.toLocaleString('ru-RU').replace(/\s/g, NBSP)}${NBSP}₸`;
}

export const settings = deepTypo(settingsRaw);
export const home = deepTypo(homeRaw);
export const menu = deepTypo(menuRaw);
export const favorites = deepTypo(favoritesRaw).items;
export const reviews = deepTypo(reviewsRaw).items;
export const gallery = deepTypo(galleryRaw).items;
export const about = deepTypo(aboutRaw);
