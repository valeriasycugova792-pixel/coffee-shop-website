// Хранилище админки.
//
// Остальной интерфейс обращается только к load / save / reset (через DataContext), поэтому
// экраны админки про базу данных ничего не знают.
//
// Два режима:
//  • Supabase (ключи заданы в .env.local): данные лежат в базе, фото в Storage.
//  • Запасной (ключей нет): как раньше, данные в localStorage этого браузера.
//
// В режиме Supabase save(next, prev) сравнивает новое состояние со старым и отправляет в базу
// только то, что изменилось (новые и изменённые записи, удалённые, перестановки), а фото,
// выбранные в форме, загружает в Storage и подставляет ссылки.
import { createSeed } from './seed.js';
import { supabase, supabaseReady, IMAGES_BUCKET } from '../../lib/supabase.js';

/* ====================================================================== */
/*  Запасной режим: localStorage                                           */
/* ====================================================================== */

const KEY = 'mera_admin_v1';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function loadLocal() {
  await wait(350);
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data?.version === 2) return data;
    }
  } catch {
    /* повреждённые данные — начинаем с демо-данных */
  }
  const seed = createSeed();
  await saveLocal(seed).catch(() => {});
  return seed;
}

async function saveLocal(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    throw userError('Не удалось сохранить: в браузере закончилось место, удалите ненужные фото и попробуйте ещё раз');
  }
  return state;
}

/* ====================================================================== */
/*  Общие помощники                                                        */
/* ====================================================================== */

// Ошибка с понятным текстом для владельца (его показывает тост)
function userError(message, cause) {
  const e = new Error(message);
  e.userMessage = message;
  if (cause) e.cause = cause;
  return e;
}

// Переводит технические ошибки Supabase в понятные
function friendly(error) {
  const code = error?.code || '';
  const text = `${error?.message || ''}`;
  if (code === '42501' || /row-level security|permission denied|not authorized/i.test(text)) {
    return userError('Нет прав на изменение. Выйдите из админки и войдите снова', error);
  }
  if (code === '23503') return userError('Нельзя удалить: к этой записи привязаны другие данные', error);
  if (code === '23514' || code === '23502') return userError('Данные не прошли проверку. Проверьте, что все поля заполнены правильно', error);
  if (/Failed to fetch|NetworkError|fetch failed/i.test(text)) {
    return userError('Нет связи с сервером. Проверьте интернет и попробуйте ещё раз', error);
  }
  if (/mime|exceeded the maximum allowed size|too large|payload/i.test(text)) {
    return userError('Фото не подошло: допустимы jpg, png или webp до 5 МБ', error);
  }
  return userError('Не удалось сохранить изменения. Попробуйте ещё раз', error);
}

// Проверяет ответ Supabase: если ошибка, бросает её в понятном виде
function must(res) {
  if (res.error) throw friendly(res.error);
  return res.data;
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// Что изменилось в списке: новые/изменённые записи и удалённые
function changes(prev = [], next = []) {
  const before = new Map(prev.map((x) => [x.id, x]));
  const after = new Set(next.map((x) => x.id));
  return {
    upserts: next.filter((x) => !before.has(x.id) || !same(before.get(x.id), x)),
    removed: prev.filter((x) => !after.has(x.id)),
  };
}

/* ====================================================================== */
/*  Фото: Storage                                                          */
/* ====================================================================== */

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

// Общая часть публичной ссылки: по ней отличаем фото из Storage от только что выбранных
const prefixOf = () => supabase.storage.from(IMAGES_BUCKET).getPublicUrl('x').data.publicUrl.slice(0, -1);
const urlOf = (path) => (path ? supabase.storage.from(IMAGES_BUCKET).getPublicUrl(path).data.publicUrl : '');
const pathOf = (img) => {
  const p = prefixOf();
  return img?.src && img.src.startsWith(p) ? decodeURIComponent(img.src.slice(p.length)) : null;
};
const toImage = (path, alt) => (path ? { src: urlOf(path), alt: alt || '' } : null);

// Фото, которое выбрал владелец (только что загруженное или «из фото сайта»), отправляется в Storage.
// Фото, которое уже лежит в Storage, остаётся как есть.
async function resolveImage(img, folder, uploaded) {
  if (!img?.src) return null;
  const alt = img.alt || '';
  if (pathOf(img)) return { src: img.src, alt };

  let blob;
  try {
    const res = await fetch(img.src);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    blob = await res.blob();
  } catch (e) {
    throw userError('Не удалось прочитать выбранное фото. Выберите его ещё раз', e);
  }
  const ext = EXT[blob.type];
  if (!ext) throw userError('Допустимы только фото jpg, png или webp');
  if (blob.size > MAX_IMAGE_BYTES) throw userError('Фото слишком большое: допустимо до 5 МБ');

  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const up = await supabase.storage.from(IMAGES_BUCKET).upload(path, blob, { contentType: blob.type, upsert: false });
  if (up.error) throw friendly(up.error);
  uploaded.push(path);
  return { src: urlOf(path), alt };
}

const imagePaths = (state) =>
  new Set(
    [
      ...state.menuItems.map((x) => pathOf(x.image)),
      ...state.galleryImages.map((x) => pathOf(x.image)),
      ...state.offers.map((x) => pathOf(x.image)),
      pathOf(state.cashback?.image),
    ].filter(Boolean)
  );

const removeFiles = async (paths) => {
  if (!paths.length) return;
  // Лишние файлы удаляются «по возможности»: если не вышло, сохранение от этого не ломается
  await supabase.storage.from(IMAGES_BUCKET).remove(paths).catch(() => {});
};

/* ====================================================================== */
/*  Преобразование: строка базы <-> объект админки                         */
/* ====================================================================== */

const nullableNumber = (v) => (v === '' || v === null || v === undefined ? null : Number(v));

const menuFrom = (r) => ({
  id: r.id,
  categoryId: r.category_id,
  name: r.name,
  description: r.description,
  price: r.price,
  status: r.is_active ? 'active' : 'hidden',
  order: r.sort_order,
  favorite: r.is_favorite,
  favoriteText: r.favorite_text,
  favoriteTitle: r.favorite_title, // админка поле не показывает, но сохраняет его
  image: toImage(r.image_path, r.image_alt),
  allergens: r.allergens,
  diet: r.diet,
  origin: r.origin,
  updatedAt: r.updated_at,
});
const menuTo = (m) => ({
  id: m.id,
  category_id: m.categoryId,
  name: m.name,
  description: m.description || '',
  price: Number(m.price),
  is_active: m.status !== 'hidden',
  sort_order: m.order,
  is_favorite: !!m.favorite,
  favorite_text: m.favorite ? m.favoriteText || '' : '',
  favorite_title: m.favoriteTitle || '',
  image_path: pathOf(m.image),
  image_alt: m.image?.alt || '',
  allergens: m.allergens || [],
  diet: m.diet || [],
  origin: m.origin || '',
});

const photoFrom = (r) => ({
  id: r.id,
  categoryId: r.category_id, // категории галереи в админке пока не показываются, но сохраняются
  image: toImage(r.image_path, r.image_alt),
  caption: r.caption,
  status: r.is_active ? 'active' : 'hidden',
  order: r.sort_order,
});
const photoTo = (p) => ({
  id: p.id,
  category_id: p.categoryId ?? null,
  caption: p.caption || '',
  image_path: pathOf(p.image),
  image_alt: p.image?.alt || '',
  is_active: p.status !== 'hidden',
  sort_order: p.order,
});

const offerFrom = (r) => ({
  id: r.id,
  title: r.title,
  shortText: r.short_text,
  terms: r.terms,
  image: toImage(r.image_path, r.image_alt),
  price: r.price,
  discountPercent: r.discount_percent,
  startDate: r.start_date,
  endDate: r.end_date,
  status: r.status,
  ctaLabel: r.cta_label,
  ctaUrl: r.cta_url,
  order: r.sort_order,
});
const offerTo = (o) => ({
  id: o.id,
  title: o.title,
  short_text: o.shortText,
  terms: o.terms || '',
  image_path: pathOf(o.image),
  image_alt: o.image?.alt || '',
  price: nullableNumber(o.price),
  discount_percent: nullableNumber(o.discountPercent),
  start_date: o.startDate,
  end_date: o.endDate,
  status: o.status,
  cta_label: o.ctaLabel || '',
  cta_url: o.ctaUrl || '',
  sort_order: o.order,
});

const cashbackFrom = (r) => ({
  enabled: r.is_active,
  percent: r.percent,
  title: r.title,
  text: r.text,
  button: r.button,
  image: toImage(r.image_path, r.image_alt),
});
const cashbackTo = (c) => ({
  id: true,
  is_active: !!c.enabled,
  percent: Number(c.percent),
  title: c.title || '',
  text: c.text,
  button: c.button,
  image_path: pathOf(c.image),
  image_alt: c.image?.alt || '',
});

const seoFrom = (r) => ({
  id: r.page_key,
  path: r.path,
  label: r.label,
  title: r.title,
  description: r.description,
  ogTitle: r.og_title,
  ogDescription: r.og_description,
  ogImagePath: r.og_image_path,
});

const logFrom = (r) => ({ id: r.id, at: r.at, entity: r.entity, action: r.action, label: r.label });

/* ====================================================================== */
/*  Supabase: загрузка                                                     */
/* ====================================================================== */

async function loadRemote() {
  const [cats, items, photos, offers, cash, seo, log] = await Promise.all([
    supabase.from('menu_categories').select('*').order('sort_order'),
    supabase.from('menu_items').select('*').order('sort_order'),
    supabase.from('gallery_photos').select('*').order('sort_order'),
    supabase.from('offers').select('*').order('sort_order'),
    supabase.from('cashback').select('*').maybeSingle(),
    supabase.from('seo_pages').select('*').order('created_at'),
    supabase.from('activity_log').select('*').order('at', { ascending: false }).limit(30),
  ]);
  const base = createSeed();
  return {
    version: 2,
    categories: must(cats).map((c) => ({ id: c.id, name: c.name, order: c.sort_order })),
    menuItems: must(items).map(menuFrom),
    galleryImages: must(photos).map(photoFrom),
    offers: must(offers).map(offerFrom),
    cashback: must(cash) ? cashbackFrom(cash.data) : base.cashback,
    seoPages: must(seo).map(seoFrom),
    activity: must(log).map(logFrom),
  };
}

/* ====================================================================== */
/*  Supabase: сохранение                                                   */
/* ====================================================================== */

async function saveRemote(next, prev) {
  const uploaded = []; // файлы, загруженные в этом сохранении (чтобы убрать их, если что-то пойдёт не так)
  try {
    const state = { ...next };

    // 1. Фото: выбранные в формах уходят в Storage, в записях остаются ссылки
    const withImages = async (list, prevList, folder) => {
      const { upserts } = changes(prevList, list);
      const fixed = new Map();
      for (const item of upserts) {
        fixed.set(item.id, { ...item, image: await resolveImage(item.image, folder, uploaded) });
      }
      return list.map((x) => fixed.get(x.id) || x);
    };
    state.menuItems = await withImages(next.menuItems, prev.menuItems, 'menu');
    state.galleryImages = await withImages(next.galleryImages, prev.galleryImages, 'gallery');
    state.offers = await withImages(next.offers, prev.offers, 'offers');
    if (!same(next.cashback, prev.cashback)) {
      state.cashback = { ...next.cashback, image: await resolveImage(next.cashback.image, 'cashback', uploaded) };
    }

    // 2. Записи в базу: новые и изменённые одним запросом на таблицу, затем удаление
    const tables = [
      ['menu_items', 'menuItems', menuTo],
      ['gallery_photos', 'galleryImages', photoTo],
      ['offers', 'offers', offerTo],
    ];
    for (const [table, key, toRow] of tables) {
      const { upserts, removed } = changes(prev[key], state[key]);
      if (upserts.length) must(await supabase.from(table).upsert(upserts.map(toRow), { onConflict: 'id' }));
      if (removed.length) must(await supabase.from(table).delete().in('id', removed.map((x) => x.id)));
    }

    if (!same(state.cashback, prev.cashback)) {
      must(await supabase.from('cashback').upsert(cashbackTo(state.cashback), { onConflict: 'id' }));
    }

    const seoBefore = new Map(prev.seoPages.map((p) => [p.id, p]));
    for (const p of state.seoPages) {
      if (same(seoBefore.get(p.id), p)) continue;
      must(
        await supabase
          .from('seo_pages')
          .update({ title: p.title, description: p.description, og_title: p.ogTitle || '', og_description: p.ogDescription || '' })
          .eq('page_key', p.id)
      );
    }

    // 3. Журнал действий
    const { upserts: newLog, removed: oldLog } = changes(prev.activity, state.activity);
    if (newLog.length) {
      const { data } = await supabase.auth.getSession();
      const userId = data.session?.user?.id ?? null;
      must(await supabase.from('activity_log').insert(newLog.map((a) => ({ ...a, user_id: userId }))));
    }
    if (oldLog.length) await supabase.from('activity_log').delete().in('id', oldLog.map((a) => a.id));

    // 4. Всё записано: удаляем фото, на которые больше никто не ссылается
    const keep = imagePaths(state);
    await removeFiles([...imagePaths(prev)].filter((p) => !keep.has(p)));

    return state;
  } catch (err) {
    await removeFiles(uploaded); // откатываем загруженные в этот раз фото
    throw err.userMessage ? err : friendly(err);
  }
}

/* ====================================================================== */
/*  Что вызывает DataContext                                               */
/* ====================================================================== */

export async function load() {
  if (!supabaseReady) return loadLocal();
  try {
    return await loadRemote();
  } catch (err) {
    throw err.userMessage ? err : friendly(err);
  }
}

// Возвращает сохранённое состояние (в нём у новых фото уже ссылки из Storage)
export async function save(next, prev) {
  if (!supabaseReady) return saveLocal(next);
  return saveRemote(next, prev);
}

// «Вернуть демо-данные» работает только в запасном режиме. С базой Supabase это было бы стиранием настоящих данных.
export async function reset() {
  if (supabaseReady) return loadRemote();
  const seed = createSeed();
  await saveLocal(seed);
  return seed;
}
