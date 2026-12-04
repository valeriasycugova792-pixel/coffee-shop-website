// Одноразовый перенос данных сайта MERÀ в Supabase.
//
// Запуск (на своём компьютере, из папки проекта):
//   node --env-file=.env.local --env-file=.env.secret.local scripts/migrate-content.mjs           пробный прогон: ничего не записывает, только показывает, что будет сделано
//   node --env-file=.env.local --env-file=.env.secret.local scripts/migrate-content.mjs --apply   настоящий перенос
//
// Скрипт можно запускать повторно: уже перенесённое обновляется, а не дублируется.
// Файлы в public/images он НЕ удаляет и НЕ меняет, а только копирует нужные в Supabase Storage.
// Использует секретный ключ (SUPABASE_SERVICE_ROLE_KEY): он берётся из .env.secret.local и в браузер не попадает.
import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'node:fs';
import { resolve, extname, basename } from 'node:path';

const APPLY = process.argv.includes('--apply');
const URL_ = process.env.VITE_SUPABASE_URL;
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!URL_ || !KEY) {
  console.error('Не найдены VITE_SUPABASE_URL или SUPABASE_SERVICE_ROLE_KEY. Запускайте с --env-file, как указано в начале файла.');
  process.exit(1);
}
const sb = createClient(URL_, KEY, { auth: { persistSession: false, autoRefreshToken: false } });

const root = resolve(import.meta.dirname, '..');
const readJson = (p) => JSON.parse(readFileSync(resolve(root, 'src/content', p), 'utf8'));
const menuRaw = readJson('menu.json');
const favorites = readJson('favorites.json').items;
const galleryRaw = readJson('gallery.json').items;
const home = readJson('home.json');
const settings = readJson('settings.json');

const BUCKET = 'site-images';
const MIME = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const log = (...a) => console.log(...a);
const fail = (what, error) => {
  console.error(`\nОШИБКА: ${what}\n  ${error.message || error}`);
  process.exit(1);
};

// Копирует файл из public/images в Storage. Имя сохраняется (латиница), поэтому повторный запуск перезаписывает тот же файл.
async function uploadImage(publicPath, folder) {
  const file = basename(publicPath);
  const dest = `${folder}/${file}`;
  if (!APPLY) {
    log(`    [пробно] фото ${publicPath} → ${BUCKET}/${dest}`);
    return dest;
  }
  const body = readFileSync(resolve(root, 'public', publicPath.replace(/^\//, '')));
  const { error } = await sb.storage.from(BUCKET).upload(dest, body, {
    contentType: MIME[extname(file).toLowerCase()] || 'application/octet-stream',
    upsert: true,
  });
  if (error) fail(`не удалось загрузить ${publicPath}`, error);
  return dest;
}

log(APPLY ? '=== НАСТОЯЩИЙ ПЕРЕНОС ===' : '=== ПРОБНЫЙ ПРОГОН (ничего не записывается; для переноса добавьте --apply) ===');

/* ---------- 1. Категории меню ---------- */
log('\n1. Категории меню');
const catRows = menuRaw.categories.map((c, i) => ({ name: c.name, slug: c.id, sort_order: i + 1, is_active: true }));
catRows.forEach((c) => log(`  ${c.sort_order}. ${c.name} (${c.slug})`));
const catId = {};
if (APPLY) {
  const { data, error } = await sb.from('menu_categories').upsert(catRows, { onConflict: 'slug' }).select('id, slug');
  if (error) fail('категории меню', error);
  data.forEach((c) => (catId[c.slug] = c.id));
}

/* ---------- 2. Позиции меню (+ избранное) ---------- */
log('\n2. Позиции меню');
const items = [];
for (const cat of menuRaw.categories) {
  cat.items.forEach((it, idx) => {
    // Так же, как в админке (seed.js): избранное связывается с позицией по названию
    const fav = favorites.find((f) => f.title === it.name || f.title.toLowerCase().includes(it.name.toLowerCase()));
    items.push({ catSlug: cat.id, it, idx, fav });
  });
}
const existing = APPLY ? (await sb.from('menu_items').select('id, category_id, name')).data || [] : [];
for (const { catSlug, it, idx, fav } of items) {
  const name = it.name; // название в меню остаётся как на сайте («Круассан»)
  log(`  ${catSlug} #${idx + 1}: ${name} — ${it.price} ₸${fav ? `   ★ избранное, на главной: «${fav.title}»` : ''}`);
  const imagePath = fav ? await uploadImage(fav.image, 'menu') : null;
  if (!APPLY) continue;
  const row = {
    category_id: catId[catSlug],
    name,
    description: it.description || '',
    price: it.price,
    is_active: true,
    sort_order: idx + 1,
    is_favorite: !!fav,
    favorite_title: fav ? fav.title : '', // название на карточке главной («Миндальный круассан»)
    favorite_text: fav ? fav.text : '',
    image_path: imagePath,
    image_alt: fav ? fav.imageAlt : '',
    allergens: it.allergens || [],
    diet: it.diet || [],
    origin: it.origin || '',
  };
  const old = existing.find((e) => e.category_id === row.category_id && e.name === name);
  const { error } = old
    ? await sb.from('menu_items').update(row).eq('id', old.id)
    : await sb.from('menu_items').insert(row);
  if (error) fail(`позиция «${name}»`, error);
}

/* ---------- 3. Фото галереи ---------- */
log('\n3. Галерея');
const existingPhotos = APPLY ? (await sb.from('gallery_photos').select('id, image_path')).data || [] : [];
for (const [i, g] of galleryRaw.entries()) {
  log(`  ${i + 1}. ${g.image}`);
  const imagePath = await uploadImage(g.image, 'gallery');
  if (!APPLY) continue;
  const row = { category_id: null, caption: `Фото ${i + 1}`, image_path: imagePath, image_alt: g.alt, is_active: true, sort_order: i + 1 };
  const old = existingPhotos.find((p) => p.image_path === imagePath);
  const { error } = old
    ? await sb.from('gallery_photos').update(row).eq('id', old.id)
    : await sb.from('gallery_photos').insert(row);
  if (error) fail(`фото галереи ${g.image}`, error);
}

/* ---------- 4. Cashback ---------- */
log('\n4. Cashback');
const c = home.cashback;
log(`  ${c.percent}% — «${c.text}»`);
const cashImage = await uploadImage(c.image, 'cashback');
if (APPLY) {
  const { error } = await sb.from('cashback').upsert({
    id: true,
    is_active: true,
    percent: c.percent,
    title: c.title,
    text: c.text,
    button: c.button,
    image_path: cashImage,
    image_alt: c.imageAlt,
  });
  if (error) fail('cashback', error);
}

/* ---------- 5. SEO страниц ---------- */
// Тексты те же, что сейчас зашиты в страницах сайта (src/pages/*.jsx), чтобы сайт выглядел как раньше
log('\n5. SEO');
const s = settings;
const seo = [
  {
    page_key: 'home',
    path: '/',
    label: 'Главная',
    title: `${s.brand} · кофейня на ${s.address}`,
    description: `${s.brand}: кофейня на ${s.address}. Свежий кофе, матча, выпечка и уютная атмосфера. Ежедневно ${s.hours}.`,
  },
  {
    page_key: 'menu',
    path: '/menu',
    label: 'Меню',
    title: `Меню · ${s.brand}`,
    description: `Меню кофейни ${s.brand}: кофе, чай и матча, другие напитки и десерты. Цены в тенге.`,
  },
  {
    page_key: 'about',
    path: '/about',
    label: 'О кофейне',
    title: `О кофейне · ${s.brand}`,
    description: `История кофейни ${s.brand} на ${s.address}: во что мы верим и какой хотим видеть каждую вашу паузу.`,
  },
];
seo.forEach((p) => log(`  ${p.path}: ${p.title}`));
if (APPLY) {
  const { error } = await sb.from('seo_pages').upsert(seo, { onConflict: 'page_key' });
  if (error) fail('SEO', error);
}

/* ---------- Итог ---------- */
if (!APPLY) {
  log('\nПробный прогон закончен, в Supabase ничего не записано.');
} else {
  const count = async (t) => (await sb.from(t).select('*', { count: 'exact', head: true })).count;
  log('\nГотово. Сейчас в базе:');
  for (const t of ['menu_categories', 'menu_items', 'gallery_categories', 'gallery_photos', 'cashback', 'seo_pages', 'offers']) {
    log(`  ${t}: ${await count(t)}`);
  }
  const { data: files } = await sb.storage.from(BUCKET).list('menu');
  log(`  файлов в ${BUCKET}/menu: ${files?.length ?? '?'}`);
}
