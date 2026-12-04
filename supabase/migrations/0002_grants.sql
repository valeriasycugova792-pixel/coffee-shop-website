-- ============================================================================
--  MERÀ: права доступа к таблицам (дополнение к 0001_init.sql)
--
--  В новых проектах Supabase таблицам, созданным через SQL, права для ролей
--  anon (посетители) и authenticated (вошедшие) не выдаются автоматически.
--  RLS-политики из 0001 решают, КАКИЕ СТРОКИ видны, а здесь выдаётся доступ к самим таблицам.
--  Итоговая защита = права (GRANT) + RLS: если в RLS нет разрешающей политики, строки не пройдут.
--
--  Файл можно запускать повторно.
-- ============================================================================

grant usage on schema public to anon, authenticated;

-- Посетители: только чтение публичных таблиц (скрытое отсекает RLS)
grant select on
  public.menu_categories,
  public.menu_items,
  public.gallery_categories,
  public.gallery_photos,
  public.offers,
  public.cashback,
  public.seo_pages
to anon;

-- Вошедшие пользователи: права на таблицы админки.
-- Менять данные сможет только админ (is_admin() в RLS), остальные вошедшие получат отказ.
grant select, insert, update, delete on
  public.menu_categories,
  public.menu_items,
  public.gallery_categories,
  public.gallery_photos,
  public.offers,
  public.cashback,
  public.seo_pages,
  public.activity_log
to authenticated;

-- admins: вошедший пользователь может только прочитать свою строку; записи через сайт нет ни у кого
grant select on public.admins to authenticated;
