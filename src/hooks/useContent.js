import { useSyncExternalStore } from 'react';
import { subscribeContent, getContentVersion } from '../content/index.js';

// Подписывает блок на обновление данных сайта из Supabase: когда данные пришли, блок перерисуется сам.
// Вызывается одной строкой в компонентах, которые показывают меню, галерею, избранное, cashback или SEO.
export function useContent() {
  return useSyncExternalStore(subscribeContent, getContentVersion);
}
