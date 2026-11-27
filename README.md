# MERÀ — сайт кофейни

Сайт современной кофейни с акцентом на эстетику, атмосферу и удобство. Продуманный дизайн, стильная подача меню и интуитивная навигация помогают познакомиться с брендом и вдохновляют заглянуть за любимым напитком


React + Vite, три страницы (главная, «Меню», «О нас») + страница 404, админка Decap CMS.

## Как запустить на компьютере

1. Один раз установите **Node.js LTS**: https://nodejs.org → большая зелёная кнопка «LTS» → установщик → «Далее» до конца. После установки **перезапустите VS Code**.
2. Откройте терминал в VS Code (`Ctrl + ~`) и выполните:
   ```
   npm install
   ```
   Команда скачает React и Vite в папку `node_modules` (1–2 минуты, нужно сделать один раз).
3. Запуск сайта:
   ```
   npm run dev
   ```
   Сайт откроется по адресу **http://localhost:5173**. Изменения в коде видны сразу, без перезагрузки.
   Остановить — `Ctrl + C` в терминале.

## Где что лежит

| Папка / файл | Что внутри |
|---|---|
| `src/content/*.json` | **Все тексты, цены, фото, контакты** — это и редактирует админка |
| `src/components/sections/` | Блоки главной: Hero, About, Favorites, Gallery, Reviews, Cashback, Contacts… |
| `src/components/menu/` | Вкладки меню и список позиций |
| `src/pages/` | Страницы: Home, MenuPage, AboutPage, NotFound |
| `src/styles/global.css` | Цвета, шрифты, кнопки, анимации появления — общие для всего сайта |
| `public/images/` | Все фотографии |
| `public/admin/` | Админка (Decap CMS) |
| `api/` | Вход в админку через GitHub (работает на Vercel) |

Цвета и отступы меняются в одном месте — в начале `src/styles/global.css` (`--cof`, `--gold`, `--pad` и т.д.).

## Админка

**На своём компьютере** (без GitHub): в одном терминале `npm run dev`, во втором `npm run cms`, затем откройте http://localhost:5173/admin/ → «Войти».

**На опубликованном сайте** (`ваш-сайт.vercel.app/admin`) — после публикации нужно один раз:
1. GitHub → Settings → Developer settings → OAuth Apps → New OAuth App:
   - Homepage URL: `https://ваш-сайт.vercel.app`
   - Authorization callback URL: `https://ваш-сайт.vercel.app/api/callback`
2. Скопировать **Client ID** и создать **Client Secret**.
3. Vercel → проект → Settings → Environment Variables: добавить `GITHUB_CLIENT_ID` и `GITHUB_CLIENT_SECRET`, затем Redeploy.
4. В `public/admin/config.yml` заменить `repo` и `base_url` на свои.

После сохранения в админке GitHub получает изменения, Vercel сам пересобирает сайт (≈1 минута).

## Публикация

GitHub → Vercel: Vercel сам определит Vite (команда сборки `npm run build`, папка `dist`). Файл `vercel.json` уже настроен, чтобы адреса `/menu` и `/about` открывались напрямую.
