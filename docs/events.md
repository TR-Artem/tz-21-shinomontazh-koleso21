# Таблица событий сайта «КОЛЕСО 21»

Ресурс GA4: «КОЛЕСО 21 — сайт». Все программные вызовы `gtag('event', …)` находятся только в `js/analytics.js` (функция `track`, строка 49). Страницы передают параметры через атрибуты `data-*`, а `js/form.js` вызывает `window.k21Track(...)` из `js/analytics.js`. Персональные данные (имя, телефон, e-mail) в параметры событий и адрес страницы не передаются.

Всего событий: **20** (18 обязательных + 2 по выбору). Из них 6 автоматических собирает расширенная статистика (Enhanced Measurement) в потоке GA4, 14 программируются в `js/analytics.js`.

## События

| № | Событие | Тип | Где отправляется (файл : строка) | Когда срабатывает | Параметры и примеры значений |
|---|---|---|---|---|---|
| 1 | `page_view` | авто (Enhanced Measurement) | Поток GA4, тег gtag.js в `<head>` всех страниц (например, `index.html:24`) | Открытие любой страницы | `page_location` = `https://…/index.html?utm_source=…`, `page_title` = `КОЛЕСО 21 — шиномонтаж и запись на зимнюю переобувку в Новоозёрске` |
| 2 | `scroll` | авто (Enhanced Measurement) | Поток GA4, без кода | Прокрутка страницы до 90 % | `percent_scrolled` = `90` |
| 3 | `click` | авто (Enhanced Measurement) | Поток GA4, без кода; внешние ссылки в шапке/подвале/контактах | Переход по ссылке на внешний сайт | `link_url` = `https://instagram.com/koleso21`, `outbound` = `true` |
| 4 | `file_download` | авто (Enhanced Measurement) | Поток GA4, без кода; ссылка `storage.html:105` (`files/storage-contract.pdf`) | Скачивание PDF с сайта | `file_name` = `storage-contract.pdf`, `file_extension` = `pdf` |
| 5 | `form_start` | авто (Enhanced Measurement, Form interactions) | Поток GA4, без кода; форма `contacts.html:62` (`#lead-form`) | Первое взаимодействие с формой заявки | `form_id` = `lead-form` |
| 6 | `form_submit` | авто (Enhanced Measurement, Form interactions) | Поток GA4, без кода; форма `contacts.html:62` | Отправка формы заявки | `form_id` = `lead-form` |
| 7 | `generate_lead` | ключевое, своё | `js/form.js:423` (вызов `window.k21Track`, после ответа приёмника `ok: true`) | Таблица заявок ответила `{"ok": true}` | `lead_rim_size` = `r16_17`, `lead_car_type` = `crossover`, `lead_source` = `instagram` |
| 8 | `cta_click` | своё | `js/analytics.js:285` (общий обработчик `data-event`); разметка: `index.html:59` (`hero_booking`), `index.html:113`, `tires.html:81`, `tires.html:122`, `tires.html:136`, `storage.html:94`, `services.html:111`, `winter-tips.html:106` | Клик по любой кнопке заявки | `button_name` = `hero_booking` / `calc_booking` / `tires_booking` / `services_booking` / `winter_tips_booking`, `page_section` = `hero` / `calculator` / `calculator_tires` / `tires` / `services` / `winter_tips` |
| 9 | `service_view` | своё | `js/analytics.js:285`; разметка: `index.html:127`, `136`, `145`, `154`; `services.html:68`, `76`, `84`, `92` | Клик по карточке услуги | `service_name` = `tire_service` / `tire_storage` / `auto_service` / `winter_tips` / `oil_change` / `suspension_diagnostics` / `wheel_alignment` / `battery_check` |
| 10 | `tire_calc` | своё | `js/analytics.js:149` (калькулятор, `index.html:83`, `tires.html:92`) | Изменение диаметра, типа автомобиля или галочки хранения в калькуляторе | `rim_size` = `r16_17`, `car_type` = `crossover`, `total_price` = `2420` |
| 11 | `storage_select` | своё | `js/analytics.js:285`; разметка: `storage.html:73`, `77`, `85`, `89` | Клик по кнопке «Выбрать» у варианта хранения | `storage_type` = `with_rims` / `without_rims`, `rim_group` = `r13_17` / `r18_plus` |
| 12 | `slot_select` | своё | `js/form.js:157` | Выбор даты и времени записи на `contacts.html` | `slot_date` = `2026-12-19`, `slot_time` = `09:00`, `weekday` = `суббота` |
| 13 | `tread_check` | своё | `js/analytics.js:225` (форма `winter-tips.html:74`) | Нажатие «Проверить» в проверке глубины протектора | `tread_mm` = `3.5`, `tread_result` = `replace` (при глубине < 4 мм, выводится «Шины пора менять») / `ok` |
| 14 | `promo_copy` | своё | `js/analytics.js:285`; разметка: `winter-tips.html:97` | Клик по кнопке «Скопировать промокод» | `promo_code` = `WINTER10` |
| 15 | `contact_click` | ключевое, своё | `js/analytics.js:285`; телефон/email в шапке и подвале всех страниц, `contacts.html:150–151`, `contacts.html:205–206`, `thanks.html:70` | Клик по телефону или e-mail | `contact_type` = `phone` / `email` |
| 16 | `messenger_click` | ключевое, своё | `js/analytics.js:285`; разметка: `contacts.html:157–158` | Клик по кнопке Telegram или WhatsApp | `messenger` = `telegram` / `whatsapp` |
| 17 | `social_click` | своё | `js/analytics.js:285`; иконки соцсетей в подвале всех страниц (например, `index.html:212–215`) и на `thanks.html:72–75` | Клик по иконке соцсети в подвале или на `thanks.html` | `network` = `instagram` / `vk` / `telegram` / `youtube`, `page_section` = `footer` / `thanks` |
| 18 | `form_error` | своё | `js/form.js:369` (ошибки полей), `js/form.js:438` (ошибка приёмника), `js/form.js:442` (сетевая ошибка) | Форма не отправлена из-за ошибки поля или ошибки сервера | `field_name` = `phone` / `name` / `email` / `car_type` / `rim_size` / `slot` / `consent` / `form`, `error_type` = `required` / `format` / `server` |
| 19 | `map_open` | по выбору, своё | `js/analytics.js:285`; разметка: `contacts.html:162` | Клик по схеме проезда | `map_service` = `yandex` |
| 20 | `faq_open` | по выбору, своё | `js/analytics.js:265`; разметка: `storage.html:116`, `120`, `124`, `128`, `132` | Раскрытие вопроса в FAQ на `storage.html` | `question_id` = `faq_1` … `faq_5` |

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

## Ключевые события

Отмечены в GA4 как Key events: `generate_lead`, `contact_click`, `messenger_click`. Других ключевых событий в ресурсе нет.

## Проверка

- Каждое программное событие проверяется в DebugView (расширение Google Analytics Debugger или `debug_mode: true` в `gtag('config', …)` на время проверки, перед сдачей отладочный режим отключается).
- Автоматические события (`page_view`, `scroll`, `click`, `file_download`, `form_start`, `form_submit`) собираются расширенной статистикой потока GA4: в настройках потока включены «Взаимодействия с формами», «Прокрутка», «Исходящие клики», «Скачивание файлов».
- `generate_lead` отправляется только после ответа приёмника `{"ok": true}`. При ошибке приёмника отправляется `form_error` с `error_type = "server"`.
