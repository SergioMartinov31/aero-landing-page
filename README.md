# AERO — лендинг лаборатории

Лендинг на Vite (vanilla JS, без фреймворка).

## Разработка

```bash
npm install
npm run dev
```

Откроется на `http://localhost:5173`.

## Сборка и деплой

```bash
npm install
npm run build
```

Результат — статические файлы в папке `dist/`. Это и есть готовый сайт:
HTML, CSS, JS и картинки, всё заминифицировано и с хэшами в именах.
Просто загрузите содержимое `dist/` на любой статический хостинг.

Проверить сборку локально перед деплоем:

```bash
npm run preview
```

## Структура проекта

- `index.html` — разметка страницы
- `src/style.css` — все стили
- `src/main.js` — точка входа, подключает JS-модули
- `src/js/` — карусель, аккордеоны (deepdive), плавный скролл, форма заявки
- `src/assets/` — картинки и favicon

## Форма заявки

Форма на сайте (`#contact`) отправляет данные в Google Sheets через
Google Apps Script. Эндпоинт уже вписан в `src/js/contactForm.js`
(константа `FORM_ENDPOINT`) и рабочий из коробки.

Если понадобится пересоздать таблицу или скрипт — инструкция в
[`docs/google-sheets-setup.md`](docs/google-sheets-setup.md).

## Домен / SEO-теги

В `index.html` захардкожен домен `https://aero.ru` (canonical, Open Graph).
Если продакшн-домен другой — поправьте эти теги перед деплоем.
