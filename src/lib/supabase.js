// Подключение к Supabase. Используется и публичным сайтом, и админкой.
// Здесь только ПУБЛИЧНЫЙ (publishable) ключ: он безопасен для браузера,
// потому что что можно читать и менять, решают правила RLS в самой базе.
// Секретный ключ service_role сюда никогда не добавляется.
import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// Если переменные не заданы, сайт продолжает работать на старых данных
export const supabaseReady = Boolean(url && key);

export const supabase = supabaseReady
  ? createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true } })
  : null;

// Имя bucket с картинками и сборка публичной ссылки из пути в таблице
export const IMAGES_BUCKET = 'site-images';

export function publicImageUrl(path) {
  if (!path) return '';
  if (/^(https?:|data:|\/)/.test(path)) return path; // старые пути вида /images/... и готовые ссылки не трогаем
  return supabase.storage.from(IMAGES_BUCKET).getPublicUrl(path).data.publicUrl;
}
