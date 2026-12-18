# ТЗ-21 · Шиномонтаж «Колесо 21»

Период: ___ — ___  
1. Traffic acquisition: сеансов всего ___, из Instagram ___, по кампании winter_tires_2026 ___  
Чем User acquisition отличается от Traffic acquisition на моих данных: ___  
2. Landing page: главная страница входа из Instagram — ___ (___ сеансов)  
3. Events: service_view ___ раз / ___ пользователей; cta_click ___; form_start ___; generate_lead ___  
4. Свободная форма: размещение (utm_content) с наибольшим числом ключевых событий — ___  
Instagram и Direct: Engagement rate ___ % и ___ %  
5. Воронка (открытая): наибольшая потеря между ___ и ___ (теряется ___ %)  
В закрытой воронке на последнем шаге ___, в открытой ___. Причина разницы: ___  
6. Разбивка: на телефоне доля дошедших до заявки ___ %, на компьютере ___ %  
7. Путь: после winter-tips.html чаще всего открывают ___  
8. Обратный путь: перед generate_lead чаще всего было событие ___  
Атрибуция: модель ___, окно ___ дней; самая частая цепочка ___  
Заявок в таблице ___, generate_lead в GA4 ___. Причина расхождения: ___  
Вывод: ___  
Гипотеза и как её проверить: ___

Заявок на 100 сеансов по каналам и кампаниям — ___
Заявок в статусе visited — ___

---

## Статус на 18.12.2026 (день 03)

Шаблон скачан с сайта курса для темы ТЗ-21 (Шиномонтаж «Колесо 21», целевой статус `visited`, кампания `winter_tires_2026`). Аналитическая записка заполняется на этапе 5 ТЗ после накопления данных проверок разделов 5–7 (не раньше чем через 24–48 часов). По состоянию на 18.12.2026 подготовлено и проверено:

- сайт на GitHub Pages: <https://tr-artem.github.io/tz-21-shinomontazh-koleso21/> (9 страниц, тег GA4 `G-JJ572KR78W` на всех страницах);
- ресурс GA4 «КОЛЕСО 21 — сайт» (`properties/570820026`), поток «КОЛЕСО 21 — сайт на GitHub Pages», Enhanced Measurement; 7 параметров Event scope; ключевые события `generate_lead`, `contact_click`, `messenger_click`;
- 20 событий из таблицы 4.2 проверены в GA4 DebugView (скриншоты `screens/ga4/<event>.png`) и дополнительно перехвачены на живом сайте (HTTP 204; `screens/ga4/collect/`), см. `docs/events.md`;
- Google Таблица «Koleso21 — Bookings», лист `leads`: <https://docs.google.com/spreadsheets/d/12siFvnawMS2MqMbbiRX3APw8syveHvH1baGr2FEY_-0/edit>;
- ВКонтакте: сообщество создано, посты U-05 (https://vk.ru/wall-244328393_1, https://clck.ru/3XiTBq) и U-06 (https://vk.ru/wall-244328393_2, https://clck.ru/3XiTCj; размещён в сообществе проекта, так как публикация в стороннем автосообществе невозможна) опубликованы; переходы из публикаций и заявка «Тест U-05» с метками vk/social/winter_tires_2026/post_01 проверены;
- Instagram заменён на Pinterest по п. 5.4 ТЗ: доступа к Instagram нет, замена зафиксирована в `docs/utm.csv` (строки U-01–U-04: `utm_source=pinterest`, `pin_tread_01`, `pin_storage_01`, `pin_slots_01`). Профиль проекта <https://ru.pinterest.com/koleso21_novoozyorsk/> оформлен, ссылка в профиле — `https://clck.ru/3XiTQY` (U-01); опубликованы 3 пина: U-02 <https://ru.pinterest.com/pin/275212227374845656/> (winter-tips.html), U-03 <https://ru.pinterest.com/pin/275212227374845710/> (storage.html), U-04 <https://ru.pinterest.com/pin/275212227374845746/> (contacts.html). Переходы из публикаций проверены, метки сохраняются; из U-01 отправлена заявка «Тест U-01» (`REQ-E556F606-91A7-414F-B120-9C5B8ABC00D8`, pinterest/social/winter_tires_2026/bio);
- ManyChat (раздел 7 ТЗ) не выполнен из-за отсутствия доступа к Instagram и ManyChat; подготовлен макет автоматизации `IG · Winter Tires 2026 · Tread Reel` с ветками `ШИНЫ`/`ХРАНЕНИЕ` — `docs/manychat.md` и `screens/instagram/mock-*.png` (обложка Reel, пост с комментариями, Direct, схема);
- тестовые заявки: `Приёмка ТЗ-21/2026` (U-01: instagram/social/winter_tires_2026/bio, статус `visited`; заявка сделана до замены Instagram на Pinterest), `Тест U-01` (pinterest/social/winter_tires_2026/bio, статус `new`), `Тест U-05` (vk/social/winter_tires_2026/post_01, статус `no_show`), а также технические строки `Тест приёмника` и `Тест событий` (статус `new`).

Не заполнено (требует 24–48 часов обработки GA4 и этапа 5 ТЗ): стандартные отчёты и исследования GA4, атрибуция, пользовательские оповещения, дашборд DataLens, воронки, путь и обратный путь, сверка числа заявок и `generate_lead` за период проверок. Ограничения: публикации в Telegram, YouTube и у блогеров, QR/афиша не выполнены из-за отсутствия доступа к аккаунтам соцсетей; ManyChat не выполнен из-за отсутствия Instagram и ManyChat (оформлен макет); DataLens недоступен. Отладочный режим после съёмки DebugView отключён.

---

## Скриншоты проверок (18.12.2026)

Ниже — снимки, подтверждающие проверки этапов 3–5 ТЗ на 18.12.2026. Скриншоты стандартных отчётов GA4 (`screens/reports/`), исследований (`screens/explore/`) и дашборда DataLens (`screens/datalens/`) будут добавлены на этапе 5 — после 24–48 часов накопления данных и получения доступа к DataLens.

### Сайт и Lighthouse

![Главная страница сайта, ширина 1280 px](../screens/lighthouse/index-1280.png)

![Страница «Запись и контакты» на телефоне, 375 px](../screens/lighthouse/contacts-375.png)

![Мобильное меню, ширина 375 px](../screens/lighthouse/menu-375.png)

Отчёт Lighthouse (мобильный режим): [lighthouse-index.report.html](../screens/lighthouse/lighthouse-index.report.html) — Performance 91, Accessibility 100, Best Practices 100, SEO 100.

### Путь заявки: форма, страница «Спасибо», строка в таблице

![Заполненная форма записи на телефоне](../screens/utm/form-filled-375.png)

![Страница «Спасибо! Заявка принята» с номером записи](../screens/utm/thanks.png)

![Проверка U-01: UTM в адресе, скрытые поля формы и строки листа leads](../screens/utm/u01-check.png)

### GA4: 20 событий — DebugView и перехват collect

![Сводка перехвата всех 20 событий: запросы collect, HTTP 204](../screens/ga4/collect/summary.png)

Ключевые события:

![generate_lead — DebugView](../screens/ga4/generate_lead.png)

![contact_click — DebugView](../screens/ga4/contact_click.png)

![messenger_click — DebugView](../screens/ga4/messenger_click.png)

Остальные события сайта (DebugView):

![page_view — Открытие страницы](../screens/ga4/page_view.png)

![scroll — Прокрутка до 90 %](../screens/ga4/scroll.png)

![click — Клик по внешней ссылке](../screens/ga4/click.png)

![file_download — Скачивание PDF договора](../screens/ga4/file_download.png)

![form_start — Начало заполнения формы](../screens/ga4/form_start.png)

![form_submit — Отправка формы (после клиентской валидации)](../screens/ga4/form_submit.png)

![cta_click — Клик по кнопке записи](../screens/ga4/cta_click.png)

![service_view — Клик по карточке услуги](../screens/ga4/service_view.png)

![tire_calc — Расчёт в калькуляторе](../screens/ga4/tire_calc.png)

![storage_select — Выбор варианта хранения](../screens/ga4/storage_select.png)

![slot_select — Выбор слота записи](../screens/ga4/slot_select.png)

![tread_check — Проверка глубины протектора](../screens/ga4/tread_check.png)

![promo_copy — Копирование промокода WINTER10](../screens/ga4/promo_copy.png)

![social_click — Клик по иконке соцсети](../screens/ga4/social_click.png)

![form_error — Ошибка формы или приёмника](../screens/ga4/form_error.png)

![map_open — Клик по схеме проезда (по выбору)](../screens/ga4/map_open.png)

![faq_open — Раскрытие вопроса FAQ (по выбору)](../screens/ga4/faq_open.png)

Карточки перехвата `collect` по каждому событию (включая отдельный снимок ошибки сервера `form_error-server.png`) лежат в `screens/ga4/collect/`.

### UTM и соцсети

#### ВКонтакте

![Пост U-05 в сообществе «КОЛЕСО 21»](../screens/utm/vk-u05-post.png)

![Проверка перехода U-05 по короткой ссылке и заявка «Тест U-05»](../screens/utm/u05-vk-check.png)

![Пост U-06 в сообществе проекта](../screens/utm/vk-u06-post.png)

![Проверка перехода U-06 по короткой ссылке](../screens/utm/u06-vk-check.png)

#### Pinterest — замена Instagram по п. 5.4 ТЗ

![Профиль «КОЛЕСО 21 — шиномонтаж, Новоозёрск» в Pinterest](../screens/utm/pinterest-profile.png)

![Проверка U-01: профиль → clck.ru/3XiTQY → index.html с UTM → заявка «Тест U-01»](../screens/utm/pinterest-u01-check.png)

![Проверка U-02: пин «Когда переобуваться» → winter-tips.html](../screens/utm/pin-u02-check.png)

![Проверка U-03: пин «Сезонное хранение шин» → storage.html](../screens/utm/pin-u03-check.png)

![Проверка U-04: пин «Свободные слоты» → contacts.html](../screens/utm/pin-u04-check.png)

### ManyChat — макет автоматизации (раздел 7 ТЗ)

> Доступ к Instagram и ManyChat отсутствует, поэтому автоматизация не создавалась и в Live не переводилась. Изображения ниже — макеты, а не реальные скриншоты ManyChat/Instagram.

![Схема автоматизации IG · Winter Tires 2026 · Tread Reel — макет](../screens/instagram/mock-manychat-flow.png)

![Обложка Reel «Проверка протектора монетой за 10 секунд» — макет](../screens/instagram/mock-reel-cover.png)

![Пост-Reel с комментариями ШИНЫ / ХРАНЕНИЕ и ответом бота — макет](../screens/instagram/mock-instagram-post.png)

![Direct после ключевого слова ШИНЫ, кнопка «Открыть памятку» — макет](../screens/instagram/mock-direct-shiny.png)

![Direct после ключевого слова ХРАНЕНИЕ, кнопка «Хранение шин» — макет](../screens/instagram/mock-direct-storage.png)

### Чего пока нет

Скриншоты стандартных отчётов GA4 (`screens/reports/`), исследований Explore (`screens/explore/`) и дашборда DataLens (`screens/datalens/`) не добавлены: отчёты требуют 24–48 часов обработки данных после проверок 18.12.2026, доступ к DataLens отсутствует. Это этап 5 ТЗ — после его выполнения снимки будут вставлены в начало `docs/report.md` вместе с заполненными пунктами 1–8.
