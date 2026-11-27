import { useEffect } from 'react';

// Меняет заголовок вкладки и описание страницы для поисковиков
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }
  }, [title, description]);
}
