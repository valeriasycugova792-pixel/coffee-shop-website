-- ============================================================================
--  MERÀ: права для роли service_role (дополнение к 0002_grants.sql)
--
--  service_role используется только одноразовым локальным скриптом переноса данных
--  (ключ лежит в .env.secret.local и в браузер никогда не попадает).
--  В новых проектах Supabase этой роли тоже нужно явно выдать доступ к таблицам.
--
--  Файл можно запускать повторно.
-- ============================================================================

grant usage on schema public to service_role;

grant select, insert, update, delete on
  public.menu_categories,
  public.menu_items,
  public.gallery_categories,
  public.gallery_photos,
  public.offers,
  public.cashback,
  public.seo_pages,
  public.activity_log,
  public.admins
to service_role;
