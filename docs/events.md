# Таблица событий сайта «КОЛЕСО 21»

Ресурс GA4: «КОЛЕСО 21 — сайт» (`properties/570820026`), поток «КОЛЕСО 21 — сайт на GitHub Pages», Measurement ID `G-JJ572KR78W`.

Все программные вызовы `gtag('event', …)` находятся только в `js/analytics.js` (функция `track`, строка 42). Страницы передают параметры через атрибуты `data-*`; `js/form.js` вызывает `window.k21Track(...)` из `js/analytics.js`. Персональные данные (имя, телефон, e-mail) в параметры событий и адрес страницы не передаются.

Всего событий: **20** (18 обязательных + 2 по выбору). Расширенная статистика (Enhanced Measurement) включена в потоке: `scrollsEnabled`, `outboundClicksEnabled`, `fileDownloadsEnabled`, `formInteractionsEnabled`, `streamEnabled`.

## События

| № | Событие | Тип | Где отправляется (файл : строка) | Когда срабатывает | Параметры и примеры значений |
|---|---|---|---|---|---|
| 1 | `page_view` | авто (Enhanced Measurement) | Поток GA4, тег gtag.js в `<head>` всех страниц (например, `index.html:26`) | Открытие любой страницы | `page_location` = `https://…/index.html?utm_source=instagram&utm_medium=social&utm_campaign=winter_tires_2026&utm_content=bio`, `page_title` = `КОЛЕСО 21 — шиномонтаж и запись на зимнюю переобувку в Новоозёрске` |
| 2 | `scroll` | авто (Enhanced Measurement) | Поток GA4, без кода | Прокрутка страницы до 90 % | `percent_scrolled` = `90` |
| 3 | `click` | авто (Enhanced Measurement) | Поток GA4, без кода; внешние ссылки в шапке/подвале/контактах | Переход по ссылке на внешний сайт | `link_url` = `https://instagram.com/koleso21`, `outbound` = `true` |
| 4 | `file_download` | авто (Enhanced Measurement) | Поток GA4, без кода; ссылка `storage.html:111` (`files/storage-contract.pdf`) | Скачивание PDF с сайта | `file_name` = `storage-contract.pdf`, `file_extension` = `pdf` |
| 5 | `form_start` | авто (Enhanced Measurement, Form interactions) | Поток GA4, без кода; форма `contacts.html:68` (`#lead-form`) | Первое взаимодействие с полем формы заявки | `form_id` = `lead-form`, `form_destination` = `https://tr-artem.github.io/tz-21-shinomontazh-koleso21/contacts.html`, `first_field_name` = `name` / `car_type` |
| 6 | `form_submit` | авто (Enhanced Measurement) + страховочный вызов для AJAX-формы | `js/form.js:397` (`window.k21Track`, после успешной клиентской валидации перед `fetch`); авто-событие Enhanced Measurement не срабатывает из-за `preventDefault()` | Отправка формы заявки | `form_id` = `lead-form` |
| 7 | `generate_lead` | ключевое, своё | `js/form.js:424` (вызов `window.k21Track`, после ответа приёмника `ok: true`) | Таблица заявок ответила `{"ok": true}` | `lead_rim_size` = `r16_17`, `lead_car_type` = `crossover`, `lead_source` = `instagram` |
| 8 | `cta_click` | своё | `js/analytics.js:42` (вызов `gtag` внутри `track`), обработчик `data-event` — `js/analytics.js:265–283`; разметка: `index.html:65` (`hero_booking`), `index.html:119` (`calc_booking`), `tires.html:87` (`tires_booking`), `tires.html:128` (`calc_booking`), `tires.html:142` (`tires_booking_bottom`), `storage.html:100` (`storage_booking`), `services.html:117` (`services_booking`), `winter-tips.html:112` (`winter_tips_booking`) | Клик по любой кнопке заявки | `button_name` = `hero_booking` / `calc_booking` / `tires_booking` / `services_booking` / `winter_tips_booking`, `page_section` = `hero` / `calculator` / `calculator_tires` / `tires` / `tires_bottom` / `storage` / `services` / `winter_tips` |
| 9 | `service_view` | своё | `js/analytics.js:42`, обработчик `js/analytics.js:265–283`; разметка: `index.html:133`, `142`, `151`, `160`; `services.html:74`, `82`, `90`, `98` | Клик по карточке услуги | `service_name` = `tire_service` / `tire_storage` / `auto_service` / `winter_tips` / `oil_change` / `suspension_diagnostics` / `wheel_alignment` / `battery_check` |
| 10 | `tire_calc` | своё | `js/analytics.js:142` (калькулятор, `index.html:89`, `tires.html:98`) | Изменение диаметра, типа автомобиля или галочки хранения в калькуляторе | `rim_size` = `r16_17`, `car_type` = `crossover`, `total_price` = `2420` |
| 11 | `storage_select` | своё | `js/analytics.js:42`, обработчик `js/analytics.js:265–283`; разметка: `storage.html:79`, `83`, `91`, `95` | Клик по кнопке «Выбрать» у варианта хранения | `storage_type` = `with_rims` / `without_rims`, `rim_group` = `r13_17` / `r18_plus` |
| 12 | `slot_select` | своё | `js/form.js:157` | Выбор даты и времени записи на `contacts.html` | `slot_date` = `2026-12-19`, `slot_time` = `09:00`, `weekday` = `суббота` |
| 13 | `tread_check` | своё | `js/analytics.js:218` (форма `winter-tips.html:80`) | Нажатие «Проверить» в проверке глубины протектора | `tread_mm` = `3.5`, `tread_result` = `replace` (при глубине < 4 мм, выводится «Шины пора менять») / `ok` |
| 14 | `promo_copy` | своё | `js/analytics.js:42`, обработчик `js/analytics.js:265–283`; разметка: `winter-tips.html:103` | Клик по кнопке «Скопировать промокод» | `promo_code` = `WINTER10` |
| 15 | `contact_click` | ключевое, своё | `js/analytics.js:42`, обработчик `js/analytics.js:265–283`; телефон/email в шапке и подвале всех страниц, `contacts.html:156–157`, `contacts.html:211–212`, `thanks.html:70` | Клик по телефону или e-mail | `contact_type` = `phone` / `email` |
| 16 | `messenger_click` | ключевое, своё | `js/analytics.js:42`, обработчик `js/analytics.js:265–283`; разметка: `contacts.html:163–164` | Клик по кнопке Telegram или WhatsApp | `messenger` = `telegram` / `whatsapp` |
| 17 | `social_click` | своё | `js/analytics.js:42`, обработчик `js/analytics.js:265–283`; иконки соцсетей в подвале всех страниц (например, `index.html:218–221`) и на `thanks.html:78–81` | Клик по иконке соцсети в подвале или на `thanks.html` | `network` = `instagram` / `vk` / `telegram` / `youtube`, `page_section` = `footer` / `thanks` |
| 18 | `form_error` | своё | `js/form.js:369` (ошибки полей), `js/form.js:439` (ошибка приёмника), `js/form.js:443` (сетевая ошибка) | Форма не отправлена из-за ошибки поля или ошибки сервера | `field_name` = `phone` / `name` / `email` / `car_type` / `rim_size` / `slot` / `consent` / `form`, `error_type` = `required` / `format` / `server` |
| 19 | `map_open` | по выбору, своё | `js/analytics.js:42`, обработчик `js/analytics.js:265–283`; разметка: `contacts.html:168` | Клик по схеме проезда | `map_service` = `yandex` |
| 20 | `faq_open` | по выбору, своё | `js/analytics.js:258`; разметка: `storage.html:122`, `126`, `130`, `134`, `138` | Раскрытие вопроса в FAQ на `storage.html` | `question_id` = `faq_1` … `faq_5` |

> Номера строк указаны по состоянию файлов на 18.12.2026. Если строки сдвинутся после правок, актуальные номера находятся поиском по имени события в `js/analytics.js` и `js/form.js`.

## Пользовательские параметры (Event scope)

| Параметр | Событие | Пример значения | Какой вопрос отчёта закрывает |
|---|---|---|---|
| `button_name` | `cta_click` | `hero_booking` | Какая кнопка заявки сработала |
| `page_section` | `cta_click`, `social_click` | `hero`, `footer` | В каком блоке страницы был клик |
| `rim_size` | `tire_calc` | `r16_17` | Какие диаметры колёс у клиентов |
| `car_type` | `tire_calc` | `crossover` | Легковые, кроссоверы или внедорожники |
| `weekday` | `slot_select` | `суббота` | На какие дни записываются |
| `tread_result` | `tread_check` | `replace` | Сколько людей узнают, что шины пора менять |
| `messenger` | `messenger_click` | `telegram` | Какой мессенджер выбирают |

Все 7 параметров зарегистрированы в Admin → Custom definitions (Event scope) 18.12.2026.

## Ключевые события

Отмечены в GA4 как Key events: `generate_lead`, `contact_click`, `messenger_click`. В новом ресурсе GA4 автоматически создаётся системное ключевое событие `purchase`; через API его нельзя удалить/снять (оно не используется на сайте и не считается событием сайта).

## Проверка

- 18.12.2026 все 20 событий проверены в **GA4 DebugView** ресурса «КОЛЕСО 21 — сайт» (`admin/debugview/overview`): для каждого события снят скриншот с названием события, списком параметров и значением ключевого параметра. Файлы — `screens/ga4/<event>.png` (например, `screens/ga4/service_view.png`, `screens/ga4/tire_calc.png`, `screens/ga4/generate_lead.png`).
- Дополнительно все 20 событий перехвачены на живом сайте как запросы к `google-analytics.com/g/collect` (ответ HTTP 204); карточки перехвата — в `screens/ga4/collect/<event>.png`, сводка — `screens/ga4/collect/summary.png`.
- Отладочный режим (`debug_mode`) был включён только на время съёмки DebugView и удалён из итогового кода перед сдачей (в `index.html` и остальных страницах — `gtag('config', 'G-JJ572KR78W');` без `debug_mode`).
- Автоматические события (`page_view`, `scroll`, `click`, `file_download`, `form_start`) собираются расширенной статистикой потока GA4. `form_submit` дополнительно отправляется из `js/form.js` после успешной валидации, так как форма отправляется через `fetch` с `event.preventDefault()` и Enhanced Measurement его не фиксирует.
- `generate_lead` отправляется только после ответа приёмника `{"ok": true}`. При ошибке приёмника отправляется `form_error` с `error_type = "server"`.
