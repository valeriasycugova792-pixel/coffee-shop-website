-- ============================================================================
--  MERÀ: стартовая схема базы данных (Supabase / PostgreSQL)
--
--  Как использовать: Supabase → SQL Editor → New query → вставить весь файл → Run.
--  Файл можно запускать повторно: он не ломает уже созданное (if not exists / or replace).
--  Данные (меню, фото, SEO) сюда НЕ входят: их зальёт отдельный скрипт миграции.
-- ============================================================================


-- ---------------------------------------------------------------------------
-- 1. Общие функции
-- ---------------------------------------------------------------------------

-- Автоматически обновляет поле updated_at при любом изменении строки
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;


-- ---------------------------------------------------------------------------
-- 2. Администраторы
--    Админ = пользователь Supabase Auth, чей id записан в таблице admins.
--    Регистрацию новых пользователей лучше выключить (Authentication → Sign In / Providers),
--    а единственного админа создать вручную.
-- ---------------------------------------------------------------------------

create table if not exists public.admins (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

-- security definer: функция читает admins в обход RLS, а наружу отдаёт только «да/нет»
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;


-- ---------------------------------------------------------------------------
-- 3. Меню
-- ---------------------------------------------------------------------------

create table if not exists public.menu_categories (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(btrim(name)) between 1 and 60),
  slug       text not null unique check (slug ~ '^[a-z0-9-]+$'),
  sort_order int  not null default 0,
  is_active  boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.menu_items (
  id            uuid primary key default gen_random_uuid(),
  -- нельзя удалить категорию, пока в ней есть позиции (чтобы ничего не пропало случайно)
  category_id   uuid not null references public.menu_categories (id) on delete restrict,
  name          text not null check (char_length(btrim(name)) between 1 and 60),
  description   text not null default '' check (char_length(description) <= 120),
  price         integer not null check (price >= 0),
  is_active     boolean not null default true,
  sort_order    int  not null default 0,
  is_favorite   boolean not null default false,
  favorite_text text not null default '' check (char_length(favorite_text) <= 140),
  image_path    text,
  image_alt     text not null default '',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  -- избранная позиция показывается на главной: ей нужны фото и текст
  constraint menu_items_favorite_needs_content check (
    not is_favorite or (image_path is not null and char_length(btrim(favorite_text)) > 0)
  )
);
create index if not exists menu_items_category_sort_idx on public.menu_items (category_id, sort_order);
create index if not exists menu_items_favorite_idx on public.menu_items (is_favorite) where is_favorite;


-- ---------------------------------------------------------------------------
-- 4. Галерея
-- ---------------------------------------------------------------------------

create table if not exists public.gallery_categories (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(btrim(name)) between 1 and 60),
  slug       text not null unique check (slug ~ '^[a-z0-9-]+$'),
  sort_order int  not null default 0,
  is_active  boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gallery_photos (
  id          uuid primary key default gen_random_uuid(),
  -- категория необязательна; при удалении категории фото остаются «без категории»
  category_id uuid references public.gallery_categories (id) on delete set null,
  caption     text not null default '' check (char_length(caption) <= 120),
  image_path  text not null,
  image_alt   text not null default '',
  is_active   boolean not null default true,
  sort_order  int  not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists gallery_photos_sort_idx on public.gallery_photos (sort_order);
create index if not exists gallery_photos_category_idx on public.gallery_photos (category_id);


-- ---------------------------------------------------------------------------
-- 5. Акции
-- ---------------------------------------------------------------------------

create table if not exists public.offers (
  id               uuid primary key default gen_random_uuid(),
  title            text not null check (char_length(btrim(title)) between 1 and 80),
  short_text       text not null check (char_length(btrim(short_text)) between 1 and 140),
  terms            text not null default '',
  image_path       text not null,
  image_alt        text not null default '',
  price            integer check (price is null or price >= 0),
  discount_percent integer check (discount_percent is null or discount_percent between 1 and 99),
  start_date       date not null,
  end_date         date not null,
  status           text not null default 'draft' check (status in ('draft', 'active')),
  cta_label        text not null default '',
  cta_url          text not null default '',
  sort_order       int  not null default 0,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint offers_dates_order check (end_date >= start_date),
  -- кнопка без ссылки не имеет смысла
  constraint offers_cta_needs_url check (btrim(cta_label) = '' or btrim(cta_url) <> '')
);
create index if not exists offers_status_sort_idx on public.offers (status, sort_order);


-- ---------------------------------------------------------------------------
-- 6. Cashback: всегда ровно одна строка
-- ---------------------------------------------------------------------------

create table if not exists public.cashback (
  id         boolean primary key default true check (id), -- единственное допустимое значение: true
  is_active  boolean not null default true,
  percent    integer not null check (percent between 1 and 100),
  title      text not null default '',
  text       text not null check (char_length(btrim(text)) > 0),
  button     text not null check (char_length(btrim(button)) > 0),
  image_path text,
  image_alt  text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);


-- ---------------------------------------------------------------------------
-- 7. SEO страниц (+ поля Open Graph для этапа 2)
-- ---------------------------------------------------------------------------

create table if not exists public.seo_pages (
  id             uuid primary key default gen_random_uuid(),
  page_key       text not null unique check (page_key in ('home', 'menu', 'about')),
  path           text not null unique,
  label          text not null,
  title          text not null default '' check (char_length(title) <= 120),
  description    text not null default '' check (char_length(description) <= 320),
  og_title       text not null default '' check (char_length(og_title) <= 120),
  og_description text not null default '' check (char_length(og_description) <= 320),
  og_image_path  text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);


-- ---------------------------------------------------------------------------
-- 8. Журнал действий в админке (блок «Последние действия» на дашборде)
-- ---------------------------------------------------------------------------

create table if not exists public.activity_log (
  id      uuid primary key default gen_random_uuid(),
  at      timestamptz not null default now(),
  entity  text not null,
  action  text not null,
  label   text not null default '',
  user_id uuid references auth.users (id) on delete set null
);
create index if not exists activity_log_at_idx on public.activity_log (at desc);


-- ---------------------------------------------------------------------------
-- 9. Триггеры updated_at
-- ---------------------------------------------------------------------------

do $$
declare t text;
begin
  foreach t in array array[
    'menu_categories', 'menu_items', 'gallery_categories', 'gallery_photos',
    'offers', 'cashback', 'seo_pages'
  ] loop
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format(
      'create trigger set_updated_at before update on public.%I
         for each row execute function public.set_updated_at()', t);
  end loop;
end $$;


-- ---------------------------------------------------------------------------
-- 10. Безопасная перестановка (стрелки вверх/вниз и перетаскивание в админке)
--     Принимает список id в новом порядке и атомарно проставляет sort_order 1, 2, 3…
--     Таблицы допускаются только из белого списка, вызвать может только админ.
-- ---------------------------------------------------------------------------

create or replace function public.reorder_items(p_table text, p_ids uuid[])
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Недостаточно прав' using errcode = '42501';
  end if;
  if p_table not in ('menu_categories', 'menu_items', 'gallery_categories', 'gallery_photos', 'offers') then
    raise exception 'Эту таблицу нельзя переупорядочить';
  end if;
  execute format(
    'update public.%I t set sort_order = x.n
       from (select id, ord::int as n from unnest($1) with ordinality as u(id, ord)) x
      where t.id = x.id', p_table)
  using p_ids;
end;
$$;

revoke all on function public.reorder_items(text, uuid[]) from public, anon;
grant execute on function public.reorder_items(text, uuid[]) to authenticated;


-- ---------------------------------------------------------------------------
-- 11. Row Level Security: «кто что может»
--     Посетители (anon): только читать опубликованное.
--     Админ: читать всё и менять всё.
-- ---------------------------------------------------------------------------

alter table public.admins             enable row level security;
alter table public.menu_categories    enable row level security;
alter table public.menu_items         enable row level security;
alter table public.gallery_categories enable row level security;
alter table public.gallery_photos     enable row level security;
alter table public.offers             enable row level security;
alter table public.cashback           enable row level security;
alter table public.seo_pages          enable row level security;
alter table public.activity_log       enable row level security;

-- admins: каждый может увидеть только собственную строку; менять нельзя никому через API
drop policy if exists admins_select_self on public.admins;
create policy admins_select_self on public.admins
  for select to authenticated using (user_id = auth.uid());

-- Публичное чтение (только активное)
drop policy if exists menu_categories_public_read on public.menu_categories;
create policy menu_categories_public_read on public.menu_categories
  for select to anon, authenticated using (is_active);

drop policy if exists menu_items_public_read on public.menu_items;
create policy menu_items_public_read on public.menu_items
  for select to anon, authenticated using (is_active);

drop policy if exists gallery_categories_public_read on public.gallery_categories;
create policy gallery_categories_public_read on public.gallery_categories
  for select to anon, authenticated using (is_active);

drop policy if exists gallery_photos_public_read on public.gallery_photos;
create policy gallery_photos_public_read on public.gallery_photos
  for select to anon, authenticated using (is_active);

drop policy if exists offers_public_read on public.offers;
create policy offers_public_read on public.offers
  for select to anon, authenticated
  using (status = 'active' and current_date between start_date and end_date);

drop policy if exists cashback_public_read on public.cashback;
create policy cashback_public_read on public.cashback
  for select to anon, authenticated using (is_active);

drop policy if exists seo_pages_public_read on public.seo_pages;
create policy seo_pages_public_read on public.seo_pages
  for select to anon, authenticated using (true);

-- Админ: полный доступ (включая чтение скрытого и черновиков)
do $$
declare t text;
begin
  foreach t in array array[
    'menu_categories', 'menu_items', 'gallery_categories', 'gallery_photos',
    'offers', 'cashback', 'seo_pages', 'activity_log'
  ] loop
    execute format('drop policy if exists %I on public.%I', t || '_admin_all', t);
    execute format(
      'create policy %I on public.%I for all to authenticated
         using (public.is_admin()) with check (public.is_admin())',
      t || '_admin_all', t);
  end loop;
end $$;


-- ---------------------------------------------------------------------------
-- 12. Storage: один публичный bucket для всех картинок сайта
--     Папки (создаются автоматически при загрузке): menu/, gallery/, offers/, cashback/, seo/
--     Имена файлов: <папка>/<uuid>.<jpg|png|webp>. До 5 МБ.
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-images', 'site-images', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Читать файлы по прямой ссылке может любой (bucket публичный).
-- Писать, заменять и удалять: только админ.
drop policy if exists site_images_admin_insert on storage.objects;
create policy site_images_admin_insert on storage.objects
  for insert to authenticated
  with check (bucket_id = 'site-images' and public.is_admin());

drop policy if exists site_images_admin_update on storage.objects;
create policy site_images_admin_update on storage.objects
  for update to authenticated
  using (bucket_id = 'site-images' and public.is_admin())
  with check (bucket_id = 'site-images' and public.is_admin());

drop policy if exists site_images_admin_delete on storage.objects;
create policy site_images_admin_delete on storage.objects
  for delete to authenticated
  using (bucket_id = 'site-images' and public.is_admin());

-- Админ видит список файлов (нужно для поиска «сирот»); посетителям список не нужен,
-- картинки открываются по прямой публичной ссылке.
drop policy if exists site_images_admin_select on storage.objects;
create policy site_images_admin_select on storage.objects
  for select to authenticated
  using (bucket_id = 'site-images' and public.is_admin());


-- ---------------------------------------------------------------------------
-- 13. Стартовые категории галереи (фото в них раскладываются позже, из админки)
-- ---------------------------------------------------------------------------

insert into public.gallery_categories (name, slug, sort_order) values
  ('Интерьер', 'interior', 1),
  ('Десерты',  'desserts', 2),
  ('Гости',    'guests',   3)
on conflict (slug) do nothing;


-- ---------------------------------------------------------------------------
-- После запуска вручную (один раз):
--   1. Authentication → Users → Add user: email и пароль администратора.
--   2. SQL Editor:
--        insert into public.admins (user_id)
--        select id from auth.users where email = 'ВАШ_EMAIL';
--   3. Authentication → Sign In / Providers: выключить «Allow new users to sign up».
-- ---------------------------------------------------------------------------
