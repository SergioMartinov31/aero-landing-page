# Приём заявок с сайта в Google Sheets

Форма на сайте (`#contact`) отправляет `POST` с полями `contact` и `message`
на URL Google Apps Script Web App. Ниже — как его развернуть.

## 1. Создать таблицу

1. Откройте [sheets.google.com](https://sheets.google.com), создайте новую таблицу.
2. Назовите первый лист, например, `Заявки`.
3. В первой строке — заголовки: `Дата`, `Контакт`, `Сообщение`.

## 2. Добавить Apps Script

1. В таблице: `Расширения → Apps Script`.
2. Удалите содержимое `Code.gs`, вставьте:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Заявки');
  var params = e.parameter;

  sheet.appendRow([
    new Date(),
    params.contact || '',
    params.message || ''
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok' }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Сохраните проект (например, назовите «AERO contact form»).

## 3. Опубликовать как Web App

1. `Развернуть → Новое развёртывание`.
2. Тип: `Веб-приложение`.
3. Кто имеет доступ к выполнению: **Все** (Anyone) — иначе браузер не сможет
   отправить запрос без авторизации.
4. Нажмите «Развернуть», разрешите доступ от своего аккаунта.
5. Скопируйте выданный URL вида
   `https://script.google.com/macros/s/XXXXXXXX/exec`.

## 4. Подключить к сайту

Вставьте этот URL в `src/js/contactForm.js`, в константу `FORM_ENDPOINT`.

## Примечания

- Если после правки самого скрипта форма перестала работать — нужно сделать
  **новое** развёртывание (Deploy → Manage deployments → Edit → New version),
  простое сохранение файла URL не обновляет.
- Проверить приём можно, открыв URL Web App в браузере с `?contact=test` —
  но `doGet` не реализован специально, чтобы эндпоинт не отвечал на GET;
  для проверки используйте саму форму на сайте.
- Google Apps Script имеет квоты (лимит запросов в день на бесплатном
  аккаунте) — для лендинга с невысоким трафиком этого более чем достаточно.
