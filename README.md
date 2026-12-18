# ТЗ-21/2026 · Шиномонтаж «Колесо 21»

Учебный проект по дисциплине ОП.03: сайт шиномонтажа, сезонного хранения шин и автосервиса «КОЛЕСО 21» (ООО «Колесо Двадцать Один», г. Новоозёрск), онлайн-запись на зимнюю переобувку, веб-аналитика GA4, UTM-разметка и приём заявок в Google Таблицу.

## Ссылки проекта

| Что | Ссылка |
|---|---|
| Сайт (GitHub Pages) | <https://tr-artem.github.io/tz-21-shinomontazh-koleso21/> |
| Таблица заявок «Koleso21 — Bookings» | <https://docs.google.com/spreadsheets/d/12siFvnawMS2MqMbbiRX3APw8syveHvH1baGr2FEY_-0/edit> (просмотр по ссылке) |
| Приёмник заявок Apps Script (веб-приложение) | <https://script.google.com/macros/s/AKfycbzxvCsQmohXV0fIVfahbVlLWUk_IMKLE7aFp1LCBDZeQMQ1tr2pGthiq-hru5RxEB6i/exec> |
| Дашборд Yandex DataLens | не создан (этап 5 ТЗ; доступ к DataLens отсутствует) |
| Публикация в Instagram | заменена на Pinterest по п. 5.4 ТЗ (нет доступа к Instagram; строки U-01–U-04 в `docs/utm.csv` переведены на Pinterest) |
| Профиль Pinterest (U-01) | <https://ru.pinterest.com/koleso21_novoozyorsk/> — «КОЛЕСО 21 — шиномонтаж, Новоозёрск»; ссылка в профиле: <https://clck.ru/3XiTQY> |
| Пин Pinterest (U-02) | <https://ru.pinterest.com/pin/275212227374845656/> — «Когда переобуваться: правило +7 °C и проверка протектора» |
| Пин Pinterest (U-03) | <https://ru.pinterest.com/pin/275212227374845710/> — «Сезонное хранение шин: 3 000 ₽ за комплект R13–R17» |
| Пин Pinterest (U-04) | <https://ru.pinterest.com/pin/275212227374845746/> — «Свободные слоты на шиномонтаж: запись онлайн в «КОЛЕСО 21»» |
| Сообщество ВКонтакте | <https://vk.ru/club244328393> |
| Публикация во ВКонтакте (U-05) | <https://vk.ru/wall-244328393_1> (короткая ссылка: <https://clck.ru/3XiTBq>) |
| Публикация во ВКонтакте (U-06) | <https://vk.ru/wall-244328393_2> (короткая ссылка: <https://clck.ru/3XiTCj>; размещено в сообществе проекта — публикация в стороннем автосообществе невозможна) |
| Публикация в Telegram | не опубликована (нет доступа к каналу) |
| Публикация в YouTube (Shorts) | не опубликована (нет доступа к каналу) |
| Reel с автоответами ManyChat | не выполнен (нет доступа к Instagram и ManyChat); подготовлен макет — `docs/manychat.md`, `screens/instagram/mock-*.png` |

**Идентификатор ресурса GA4:** `G-JJ572KR78W` (ресурс «КОЛЕСО 21 — сайт», `properties/570820026`, часовой пояс Europe/Moscow (GMT+03:00), валюта — российский рубль; поток «КОЛЕСО 21 — сайт на GitHub Pages», `dataStreams/16574440952`, адрес `https://tr-artem.github.io/tz-21-shinomontazh-koleso21/`).

**Доступ Viewer к ресурсу GA4 выдан:** не выдан (учебный проект; e-mail Заказчика не указан в задании — нужно выдать в GA4 Admin → Access Management).

## Кто приходит на сайт, что делает и как узнать, что заказчик получил результат

- **Кто приходит:** автовладельцы из Новоозёрска и окрестностей, которым нужна сезонная переобувка (с 20 октября 2026 года), хранение шин или услуги автосервиса. Переходят из Pinterest (замена Instagram по п. 5.4 ТЗ; в перспективе — из Instagram и автоответов ManyChat), ВКонтакте, Telegram, YouTube, от блогеров-партнёров и по QR-коду на бирке хранения.
- **Что делает посетитель:** смотрит цены и калькулятор, при необходимости выбирает вариант хранения или проверяет глубину протектора, переходит к записи, выбирает дату и свободный слот на `contacts.html`, заполняет форму (имя, телефон, e-mail при желании, тип автомобиля, диаметр колёс, согласие), отправляет её и попадает на `thanks.html` с номером заявки.
- **По какому статусу видно, что заказчик получил результат:** в листе `leads` таблицы «Koleso21 — Bookings» заявка проходит статусы `new` → `confirmed` → `reminded` → `visited` / `no_show`. Целевой статус — **`visited`** («Клиент приехал»): по нему видно, что клиент дошёл до шиномонтажа и получил услугу. Статус меняет сотрудник вручную; приёмник ставит только `new`.

## Испытание И-13 (калькулятор)

| Поле | Значение |
|---|---|
| Входные данные | диаметр колёс **R17** (вариант `r16_17`, цена комплекта 2 200 ₽), тип автомобиля **кроссовер** (наценка +10 %), хранение **не отмечено** |
| Ожидаемый ответ на экране | **2 200 + 10 % = 2 420 ₽** (итоговая цена комплекта 2 420 ₽) |
| Ожидаемое событие GA4 | `tire_calc` с параметрами `rim_size = r16_17`, `car_type = crossover`, `total_price = 2420` |

## Структура репозитория

```
tz-21-shinomontazh-koleso21/
├── index.html  tires.html  storage.html  services.html  winter-tips.html
├── contacts.html  thanks.html  privacy.html  404.html
├── css/style.css
├── js/analytics.js  js/form.js
├── img/  files/storage-contract.pdf
├── apps-script/Code.gs  apps-script/appsscript.json
├── docs/
│   ├── prompts.md      журнал запросов к нейросети
│   ├── events.md       таблица событий
│   ├── utm.csv         реестр ссылок
│   ├── images.md       источники изображений
│   ├── manychat.md     макет автоматизации ManyChat (раздел 7 ТЗ)
│   ├── presentation-day03.pptx  презентация к защите дня 3 (12 слайдов, заметки)
│   ├── presentation-day03.pdf   презентация для просмотра/печати
│   ├── presentation-day03.md    план слайдов, текст доклада и ответы на вопросы
│   └── report.md       аналитическая записка (шаблон темы)
├── screens/ga4/  screens/utm/  screens/instagram/  screens/reports/  screens/explore/  screens/datalens/  screens/lighthouse/
└── README.md
```

## Страницы сайта

| Файл | Назначение | Основные события |
|---|---|---|
| `index.html` | Главная: сезонное предложение, калькулятор, услуги, как проходит визит | `cta_click`, `tire_calc`, `service_view`, `contact_click`, `social_click` |
| `tires.html` | Шиномонтаж: цены по диаметрам, калькулятор, кнопка «Записаться» | `tire_calc`, `cta_click` |
| `storage.html` | Хранение шин: варианты и цены, договор PDF, FAQ из 5 вопросов | `storage_select`, `file_download`, `faq_open` |
| `services.html` | Автосервис: карточки услуг, кнопка «Записаться» | `service_view`, `cta_click` |
| `winter-tips.html` | Когда переобуваться: правило +7 °C, проверка протектора, промокод WINTER10 | `tread_check`, `promo_copy`, `cta_click` |
| `contacts.html` | Запись и контакты: слоты на 14 дней, форма, мессенджеры, схема проезда | `slot_select`, `generate_lead`, `form_start`, `form_submit`, `form_error`, `messenger_click`, `map_open` |
| `thanks.html` | Спасибо: номер записи, дата и время, добавление в календарь (.ics), соцсети | `social_click` |
| `privacy.html` | Политика конфиденциальности (152-ФЗ) | — |
| `404.html` | Страница не найдена | `page_view` |

Все страницы содержат тег Google Analytics 4 `G-JJ572KR78W` в `<head>` (стандартный сниппет gtag.js + `js/analytics.js`, все вызовы `gtag('event', …)` — в `js/analytics.js`), уникальные `<title>` и `<meta name="description">`, Open Graph (включая `og:image` 1200×630), favicon.

## Как запустить и проверить

Статические файлы не требуют сборки. Для локального просмотра:

```bash
python3 -m http.server 8080
# открыть http://localhost:8080/index.html
```

Проверка адаптивности: ширины 375, 768 и 1280 px — горизонтальной прокрутки нет, бургер-меню работает на ширине до 1120 px.

Проверка калькулятора (И-13): на главной или `tires.html` выбрать «R16–R17» и «Кроссовер (+10 %)», хранение не отмечать — на экране появится «2 200 + 10 % (220 ₽) = 2 420 ₽», в `dataLayer`/DebugView уйдёт `tire_calc` с `total_price: 2420`.

Проверка формы: открыть размеченную ссылку (например, U-01), перейти в «Запись и контакты», выбрать слот, заполнить форму тестовыми данными (`Тест`, `+7 (900) 000-00-00`, `student@example.com`), отметить согласие. После ответа приёмника `{"ok": true}` происходит переход на `thanks.html`, отправляется `generate_lead`. При ошибке поля или сервера отправляется `form_error`.

## Статус выполнения (день 03, 18.12.2026)

- **Пара 1:** изучено ТЗ-21, создан публичный репозиторий `TR-Artem/tz-21-shinomontazh-koleso21`, README описывает аудиторию, действие посетителя, целевой статус `visited`, входные данные и ожидаемый ответ И-13. Первый коммит — исходный результат нейросети, далее отдельные коммиты с исправлениями и документацией (всего более 10 коммитов).
- **Пара 2:** собраны все 9 страниц по Приложению А, стили и скрипты без сборки, журнал запросов `docs/prompts.md`, проверка 375/768/1280 px. Сайт опубликован на GitHub Pages: <https://tr-artem.github.io/tz-21-shinomontazh-koleso21/> (по решению пользователя вместо Vercel; обновляется автоматически после каждого push в `main`). Lighthouse (мобильный режим, главная): Performance 91, Accessibility 100, Best Practices 100, SEO 100 — отчёты в `screens/lighthouse/`.
- **Пара 3:** создан отдельный ресурс GA4 «КОЛЕСО 21 — сайт» с часовым поясом Europe/Moscow и валютой RUB, веб-поток с адресом сайта и расширенной статистикой (включая взаимодействия с формами), тег установлен на все 9 страниц. Заполнен `docs/utm.csv` (12 строк реестра; U-01 изначально — ссылка в шапке профиля Instagram, позже строки U-01–U-04 переведены на Pinterest по п. 5.4 ТЗ). В `docs/events.md` выписаны все 20 событий; все 20 событий проверены в **GA4 DebugView** — скриншоты с событием и раскрытыми параметрами лежат в `screens/ga4/<event>.png`; дополнительно все 20 событий перехвачены на живом сайте (HTTP 204 от `google-analytics.com/g/collect`), карточки перехвата — в `screens/ga4/collect/`, проверка UTM — `screens/utm/u01-check.png`. Зарегистрированы 7 параметров Event scope (`button_name`, `page_section`, `rim_size`, `car_type`, `weekday`, `tread_result`, `messenger`), ключевые события `generate_lead`, `contact_click`, `messenger_click`. Отладочный режим `debug_mode` после съёмки DebugView отключён.
- **Пара 4:** создана Google Таблица «Koleso21 — Bookings» с листом `leads` (13 столбцов, выпадающий список статусов `new/confirmed/reminded/visited/no_show`, условное форматирование пустых обязательных ячеек и дублей `request_id`), доступ на просмотр по ссылке. Код приёмника — `apps-script/Code.gs` (версия 2), развёрнут как веб-приложение. Проведены тестовые заявки через живой сайт по ссылке U-01 (`Приёмка ТЗ-21/2026`, `REQ-165148BB-9F24-442F-8CFE-B7B120638DD0`: `instagram / social / winter_tires_2026 / bio`, статус `new` → переведена в `visited`; `Тест U-05`, `REQ-55555555-AAAA-4BBB-8CCC-DDDDDDDDDDDD`: `vk / social / winter_tires_2026 / post_01`, статус `no_show`; также техническая строка `Тест приёмника`). Метки из адреса сохраняются в `sessionStorage` и переносятся в скрытые поля формы при переходе на `contacts.html` без меток в URL. После ответа `{"ok": true}` отправляется `generate_lead`, при ошибке поля — `form_error` (`required`/`format`), при ошибке приёмника или сети — `form_error` с `error_type = "server"`. Повторная отправка с тем же `request_id` возвращает `{"ok": false, "error": "duplicate_request_id"}` и вторую строку не создаёт.

### Ограничения и что осталось

- **DebugView:** все 20 событий проверены в GA4 DebugView, скриншоты с событием и параметрами — `screens/ga4/<event>.png`; карточки перехваченных collect-запросов перенесены в `screens/ga4/collect/`. Отладочный режим в итоговом коде отключён. В DebugView дополнительно присутствуют служебные тестовые события (`probe_dbg3`, `manual_x`) — они не являются событиями сайта и в итоговом коде не отправляются.
- **Системное ключевое событие `purchase`:** GA4 автоматически создаёт его в новом ресурсе; через API оно не удаляется. На сайте `purchase` не отправляется; ключевые события сайта — только `generate_lead`, `contact_click`, `messenger_click`.
- **Событие `form_submit`:** Enhanced Measurement не отправляет его из-за `preventDefault()` в AJAX-форме, поэтому после успешной клиентской валидации оно дополнительно отправляется через `js/form.js` (`form_id = lead-form`).
- **Соцсети (этап 4 ТЗ, выполняется):** ВКонтакте — сообщество «КОЛЕСО 21» создано (<https://vk.ru/club244328393>), пост U-05 опубликован (<https://vk.ru/wall-244328393_1>), короткая ссылка `https://clck.ru/3XiTBq` проверена: переход из публикации открывает `tires.html` со всеми метками `utm_source=vk&utm_medium=social&utm_campaign=winter_tires_2026&utm_content=post_01`; тестовая заявка «Тест U-05» (`REQ-A350D630-FC05-4C0B-977D-52C28FEB8E6C`) записана в `leads` с метками `vk / social / winter_tires_2026 / post_01` (подтверждение — `screens/utm/u05-vk-check.png`, скриншот поста — `screens/utm/vk-u05-post.png`). Пост U-06 опубликован в сообществе проекта «КОЛЕСО 21» (<https://vk.ru/wall-244328393_2>, короткая ссылка `https://clck.ru/3XiTCj`): публикация в стороннем автосообществе города невозможна, фактическое место зафиксировано в реестре; переход из публикации ведёт на `tires.html?utm_source=vk&utm_medium=social&utm_campaign=winter_tires_2026&utm_content=auto_group` (подтверждение — `screens/utm/u06-vk-check.png`, скриншот поста — `screens/utm/vk-u06-post.png`).
- **Instagram → Pinterest (п. 5.4 ТЗ, выполнено):** доступа к Instagram нет, поэтому канал Instagram заменён на Pinterest; замена указана в `docs/utm.csv` в строках U-01–U-04 (`utm_source=pinterest`, размещения — ссылка в профиле и пины `pin_tread_01`, `pin_storage_01`, `pin_slots_01`). Профиль проекта «КОЛЕСО 21 — шиномонтаж, Новоозёрск» (<https://ru.pinterest.com/koleso21_novoozyorsk/>) оформлен: аватар, название, описание, ссылка на сайт `https://clck.ru/3XiTQY` (короткая ссылка на U-01, т. к. Pinterest не сохраняет query-параметры в поле Website), доска «КОЛЕСО 21 — шиномонтаж и хранение шин» и 3 пина: U-02 <https://ru.pinterest.com/pin/275212227374845656/>, U-03 <https://ru.pinterest.com/pin/275212227374845710/>, U-04 <https://ru.pinterest.com/pin/275212227374845746/>. Переходы из каждой публикации проверены нажатием в Chrome: U-01 → `index.html?utm_source=pinterest&utm_medium=social&utm_campaign=winter_tires_2026&utm_content=bio` (через `clck.ru/3XiTQY`), U-02 → `winter-tips.html?...pin_tread_01`, U-03 → `storage.html?...tire_storage_2026&utm_content=pin_storage_01`, U-04 → `contacts.html?...pin_slots_01` — все метки сохраняются. Из перехода U-01 отправлена заявка «Тест U-01» (`REQ-E556F606-91A7-414F-B120-9C5B8ABC00D8`) с метками `pinterest / social / winter_tires_2026 / bio`, статус `new`. Подтверждения: `screens/utm/pinterest-profile.png`, `screens/utm/pinterest-u01-check.png`, `screens/utm/pin-u02-check.png`, `pin-u03-check.png`, `pin-u04-check.png`, креативы пинов `pin-u02-creative.png` … `pin-u04-creative.png`.
- **ManyChat (раздел 7 ТЗ):** не выполнен из-за отсутствия доступа к Instagram и ManyChat (живой проверки `ШИНЫ`/`ХРАНЕНИЕ` нет). Подготовлен макет: тексты, триггер, ключевые слова, кнопки и ссылки — `docs/manychat.md`; обложка Reel, пост с комментариями, Direct и схема автоматизации — `screens/instagram/mock-reel-cover.png`, `mock-instagram-post.png`, `mock-direct-shiny.png`, `mock-direct-storage.png`, `mock-manychat-flow.png` (все помечены как макет).
- **Не выполнено (этапы 4–5 ТЗ и отсутствие доступов):** публикации в Telegram (U-07/U-08), YouTube (U-09), у блогеров (U-10/U-11), QR/афиша (U-12), живая автоматизация ManyChat, отчёты и исследования GA4 (нужны 24–48 часов на обработку данных), дашборд DataLens, доступ Viewer, финальная аналитическая записка `docs/report.md`.
- **Временные данные:** `utm_source` для U-10 и U-11 (`bloger_avto`, `partner_avto`) — учебные заглушки, заменить на реальные ники блогеров-партнёров; ссылки на соцсети в подвале (`instagram.com/koleso21` и др.) — заглушки до создания страниц компании.
- **Аналитика:** данные проверок 18.12.2026 появятся в стандартных отчётах GA4 не раньше чем через 24–48 часов; аналитическая записка заполняется на этапе 5 ТЗ.

## Что нужно заменить после публикации/получения доступов

- Ссылки на соцсети в подвале и на `thanks.html` — на реальные страницы компании.
- `utm_source` для U-10 и U-11 в `docs/utm.csv` — на реальные ники блогеров-партнёров.
- При необходимости удалить/пометить тестовые строки в листе `leads` (`Тест приёмника`, `Тест событий`, `Тест DebugView`, `Тест U-05`) и выдать доступ Viewer к GA4 на e-mail Заказчика.
- URL сайта при переносе на Vercel — заменить в `og:url`, `og:image`, `docs/utm.csv` (сейчас указан GitHub Pages).

Не получилось: опубликовать сайт на Vercel (по решению пользователя сайт размещён на GitHub Pages вместо Vercel), выдать доступ Viewer к GA4 (e-mail Заказчика не указан в задании), опубликовать ссылки в Instagram (канал заменён на Pinterest по п. 5.4 ТЗ), Telegram, YouTube и у блогеров (для U-06 использовано сообщество проекта, так как публикация в стороннем автосообществе невозможна), сделать QR/афишу и настроить живую автоматизацию ManyChat (подготовлен макет) — нет доступа к аккаунтам соцсетей и ManyChat; сделать дашборд DataLens и отчёты GA4 — этап 5 ТЗ, нужны 24–48 часов на обработку данных и доступ к DataLens.
Нейросеть использовалась для: генерации структуры сайта, HTML-страниц, CSS, JavaScript (аналитика и форма), текстов по данным раздела 2 ТЗ, фирменных изображений и OG-картинок, PDF договора хранения, таблицы событий, журнала запросов `docs/prompts.md`, а также для подготовки кода приёмника Apps Script.


https://docs.google.com/presentation/d/1rM2RsQPy9dfetbsmgl82V5hWfgIM1jJnCiL11wkJNRQ/edit?usp=sharing
