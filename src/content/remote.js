// Публичное чтение данных сайта из Supabase.
// Работает без входа: посетитель получает только опубликованное (скрытое и черновики отсекает RLS в самой базе).
// Если Supabase недоступен или не настроен, возвращается null, и сайт остаётся на данных из файлов src/content/*.json.
import { supabase, supabaseReady, publicImageUrl } from '../lib/supabase.js';

// фраза «уточните у бариста» на сайте не показывается
const cleanBarista = (v) => (v && /бариста/i.test(v) ? '' : v);
// у «Десерта дня» нет своего описания, поэтому подставляем подпись
const descFor = (name, v) => cleanBarista(v) || (/десерт дня/i.test(name) ? 'Каждый день новый десерт от нашего кондитера' : '');

export async function fetchRemoteContent() {
  if (!supabaseReady) return null;
  try {
    const [cats, items, photos, cash, seo] = await Promise.all([
      supabase.from('menu_categories').select('id, slug, name, sort_order').order('sort_order'),
      supabase
        .from('menu_items')
        .select('category_id, name, description, price, sort_order, is_favorite, favorite_title, favorite_text, image_path, image_alt, allergens, diet, origin')
        .order('sort_order'),
      supabase.from('gallery_photos').select('image_path, image_alt, sort_order').order('sort_order'),
      supabase.from('cashback').select('percent, title, text, button, image_path, image_alt').maybeSingle(),
      supabase.from('seo_pages').select('page_key, title, description, og_title, og_description, og_image_path'),
    ]);
    if ([cats, items, photos, cash, seo].some((r) => r.error)) return null;

    // позиции по категориям, пустые категории на сайте не показываются
    const categories = cats.data
      .map((c) => ({
        slug: c.slug,
        name: c.name,
        items: items.data
          .filter((i) => i.category_id === c.id)
          .map((i) => ({
            name: i.name,
            description: descFor(i.name, i.description),
            price: i.price,
            allergens: i.allergens,
            diet: i.diet,
            origin: cleanBarista(i.origin),
          })),
      }))
      .filter((c) => c.items.length > 0);

    // «Избранное» на главной: в порядке категорий и позиций
    const favorites = [];
    for (const c of cats.data) {
      for (const i of items.data.filter((x) => x.category_id === c.id && x.is_favorite && x.image_path)) {
        favorites.push({
          title: i.favorite_title || i.name,
          text: i.favorite_text,
          price: i.price,
          image: publicImageUrl(i.image_path),
          imageAlt: i.image_alt,
        });
      }
    }

    const gallery = photos.data.map((p) => ({ image: publicImageUrl(p.image_path), alt: p.image_alt }));

    const cashback = cash.data
      ? {
          percent: cash.data.percent,
          title: cash.data.title,
          text: cash.data.text,
          button: cash.data.button,
          image: publicImageUrl(cash.data.image_path),
          imageAlt: cash.data.image_alt,
        }
      : null;

    const seoPages = {};
    for (const s of seo.data) {
      seoPages[s.page_key] = {
        title: s.title,
        description: s.description,
        ogTitle: s.og_title,
        ogDescription: s.og_description,
        ogImage: s.og_image_path ? publicImageUrl(s.og_image_path) : '',
      };
    }

    return { categories, favorites, gallery, cashback, seo: seoPages };
  } catch {
    return null;
  }
}
