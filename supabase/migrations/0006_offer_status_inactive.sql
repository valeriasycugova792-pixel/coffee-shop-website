-- ============================================================================
--  MERÀ: статус акции «Выключена» (дополнение к 0001_init.sql)
--
--  В админке у акции три состояния: черновик (draft), включена (active), выключена (inactive).
--  Посетители по-прежнему видят только active (политика RLS не меняется).
--
--  Файл можно запускать повторно.
-- ============================================================================

alter table public.offers drop constraint if exists offers_status_check;
alter table public.offers
  add constraint offers_status_check check (status in ('draft', 'active', 'inactive'));
