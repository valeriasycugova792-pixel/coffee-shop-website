import { useEffect } from 'react';
import { seo } from '../content/index.js';
import { useContent } from './useContent.js';

function setMeta(attr, name, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

// Меняет заголовок вкладки и описание страницы для поисковиков.
// Тексты из админки (SEO) берутся из Supabase по ключу страницы (home / menu / about),
// а переданные title и description остаются запасными, если в базе пусто.
export function usePageMeta(title, description, pageKey) {
  useContent();
  const remote = pageKey ? seo[pageKey] : null;
  const finalTitle = remote?.title?.trim() || title;
  const finalDescription = remote?.description?.trim() || description;

  useEffect(() => {
    document.title = finalTitle;
    if (finalDescription) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', finalDescription);
    }
    // Open Graph (превью ссылок): ставятся, если заполнены в админке
    setMeta('property', 'og:title', remote?.ogTitle?.trim());
    setMeta('property', 'og:description', remote?.ogDescription?.trim());
    setMeta('property', 'og:image', remote?.ogImage);
  }, [finalTitle, finalDescription, remote?.ogTitle, remote?.ogDescription, remote?.ogImage]);
}
