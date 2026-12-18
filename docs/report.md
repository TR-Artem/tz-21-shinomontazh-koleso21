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

*На скриншоте: главная страница сайта при ширине 1280 px — меню, первый экран «Переобувка без очереди: запись на время», кнопки «Записаться на переобувку» и «Рассчитать стоимость», цифры 4 поста / 1 800 комплектов / 30–50 минут и начало блока «Рассчитайте стоимость комплекта».*

![Страница «Запись и контакты» на телефоне, 375 px](../screens/lighthouse/contacts-375.png)

*На скриншоте: страница «Запись и контакты» на телефоне (375 px) — шапка с бургер-меню, заголовок и выбор даты: выбрана дата 19 декабря (сб), далее сетка дат; форма записи ниже.*

![Мобильное меню, ширина 375 px](../screens/lighthouse/menu-375.png)

*На скриншоте: открытое мобильное меню на 375 px — пункты «Главная», «Шиномонтаж», «Хранение шин», «Автосервис», «Когда переобуваться», «Запись и контакты» и телефон +7 (900) 121-21-21.*

Отчёт Lighthouse (мобильный режим): [lighthouse-index.report.html](../screens/lighthouse/lighthouse-index.report.html) — Performance 91, Accessibility 100, Best Practices 100, SEO 100.

### Путь заявки: форма, страница «Спасибо», строка в таблице

![Заполненная форма записи на телефоне](../screens/utm/form-filled-375.png)

*На скриншоте: мобильная страница «Запись и контакты» (375 px): выбран слот 19 декабря 09:00, заполнена форма «Приёмка ТЗ-21/2026» (телефон +7 (900) 000-00-22, student@example.com, кроссовер, R16–R17, согласие); ниже — контакты, мессенджеры и схема проезда.*

![Страница «Спасибо! Заявка принята» с номером записи](../screens/utm/thanks.png)

*На скриншоте: страница «Спасибо! Заявка принята»: номер записи REQ-165148BB-9F24-442F-8CFE-B7B120638DD0, имя «Приёмка ТЗ-21/2026», 19 декабря 2026, 09:00, кроссовер, R16–R17, кнопки «Добавить в календарь (.ics)» и «На главную», иконки соцсетей.*

![Проверка U-01: UTM в адресе, скрытые поля формы и строки листа leads](../screens/utm/u01-check.png)

*На скриншоте: карточка проверки строки U-01 — полная ссылка из реестра, подтверждение чтения UTM из адреса и скрытых полей формы (instagram / social / winter_tires_2026 / bio) и таблица строк листа leads: «Приёмка ТЗ-21/2026» — visited, «Тест U-05» — no_show, «Тест приёмника» и «Тест событий» — new.*

### GA4: 20 событий — DebugView и перехват collect

![Сводка перехвата всех 20 событий: запросы collect, HTTP 204](../screens/ga4/collect/summary.png)

*На скриншоте: сводная таблица перехвата всех 20 событий — название, тип (авто / своё) и пример параметров; каждый запрос к google-analytics.com/g/collect получил HTTP 204.*

Ключевые события:

![generate_lead — DebugView](../screens/ga4/generate_lead.png)

*На скриншоте: GA4 DebugView, событие generate_lead; раскрыты параметры lead_rim_size = r16_17, lead_car_type = crossover, lead_source = instagram; справа — список основных событий за 30 минут.*

![contact_click — DebugView](../screens/ga4/contact_click.png)

*На скриншоте: GA4 DebugView, событие contact_click с параметром contact_type (клик по телефону или e-mail).*

![messenger_click — DebugView](../screens/ga4/messenger_click.png)

*На скриншоте: GA4 DebugView, событие messenger_click с параметром messenger = telegram (клик по кнопке мессенджера).*

Остальные события сайта (DebugView):

![page_view — Открытие страницы](../screens/ga4/page_view.png)

*На скриншоте: GA4 DebugView, событие page_view: page_location с UTM-метками и page_title открытой страницы.*

![scroll — Прокрутка до 90 %](../screens/ga4/scroll.png)

*На скриншоте: GA4 DebugView, событие scroll с параметром percent_scrolled = 90 (прокрутка страницы до 90 %).*

![click — Клик по внешней ссылке](../screens/ga4/click.png)

*На скриншоте: GA4 DebugView, событие click: клик по внешней ссылке, параметры link_url и outbound = true.*

![file_download — Скачивание PDF договора](../screens/ga4/file_download.png)

*На скриншоте: GA4 DebugView, событие file_download: скачивание договора storage-contract.pdf (file_extension = pdf).*

![form_start — Начало заполнения формы](../screens/ga4/form_start.png)

*На скриншоте: GA4 DebugView, событие form_start: первое взаимодействие с полем формы lead-form (form_id, first_field_name).*

![form_submit — Отправка формы (после клиентской валидации)](../screens/ga4/form_submit.png)

*На скриншоте: GA4 DebugView, событие form_submit: отправка формы lead-form после успешной клиентской валидации (form_id = lead-form).*

![cta_click — Клик по кнопке записи](../screens/ga4/cta_click.png)

*На скриншоте: GA4 DebugView, событие cta_click: клик по кнопке записи, параметры button_name и page_section (например tires_booking / tires).*

![service_view — Клик по карточке услуги](../screens/ga4/service_view.png)

*На скриншоте: GA4 DebugView, событие service_view: клик по карточке услуги, service_name = tire_service.*

![tire_calc — Расчёт в калькуляторе](../screens/ga4/tire_calc.png)

*На скриншоте: GA4 DebugView, событие tire_calc: расчёт в калькуляторе, параметры rim_size, car_type и total_price.*

![storage_select — Выбор варианта хранения](../screens/ga4/storage_select.png)

*На скриншоте: GA4 DebugView, событие storage_select: выбор варианта хранения, параметры storage_type и rim_group.*

![slot_select — Выбор слота записи](../screens/ga4/slot_select.png)

*На скриншоте: GA4 DebugView, событие slot_select: выбор слота записи, параметры slot_date, slot_time и weekday.*

![tread_check — Проверка глубины протектора](../screens/ga4/tread_check.png)

*На скриншоте: GA4 DebugView, событие tread_check: проверка глубины протектора, параметры tread_mm и tread_result.*

![promo_copy — Копирование промокода WINTER10](../screens/ga4/promo_copy.png)

*На скриншоте: GA4 DebugView, событие promo_copy: копирование промокода, promo_code = WINTER10.*

![social_click — Клик по иконке соцсети](../screens/ga4/social_click.png)

*На скриншоте: GA4 DebugView, событие social_click: клик по иконке соцсети в подвале или на thanks.html, параметры network и page_section.*

![form_error — Ошибка формы или приёмника](../screens/ga4/form_error.png)

*На скриншоте: GA4 DebugView, событие form_error: ошибка формы или приёмника, параметры field_name и error_type (required / format / server).*

![map_open — Клик по схеме проезда (по выбору)](../screens/ga4/map_open.png)

*На скриншоте: GA4 DebugView, событие map_open: клик по схеме проезда, map_service = yandex.*

![faq_open — Раскрытие вопроса FAQ (по выбору)](../screens/ga4/faq_open.png)

*На скриншоте: GA4 DebugView, событие faq_open: раскрытие вопроса FAQ на странице хранения, question_id = faq_1 … faq_5.*

Карточки перехвата `collect` по каждому событию (включая отдельный снимок ошибки сервера `form_error-server.png`) лежат в `screens/ga4/collect/`.

### UTM и соцсети

#### ВКонтакте

![Пост U-05 в сообществе «КОЛЕСО 21»](../screens/utm/vk-u05-post.png)

*На скриншоте: страница сообщества «КОЛЕСО 21» во ВКонтакте с постом U-05 «Зимняя переобувка без очереди в „КОЛЕСО 21“»: цены за комплект и короткая ссылка clck.ru/3XiTBq.*

![Проверка перехода U-05 по короткой ссылке и заявка «Тест U-05»](../screens/utm/u05-vk-check.png)

*На скриншоте: карточка проверки строки U-05 — адрес после клика по короткой ссылке из поста (tires.html с utm_source=vk, utm_medium=social, utm_campaign=winter_tires_2026, utm_content=post_01) и строка заявки «Тест U-05» в листе leads (статус new).*

![Пост U-06 в сообществе проекта](../screens/utm/vk-u06-post.png)

*На скриншоте: пост U-06 в сообществе проекта «КОЛЕСО 21» с текстом для автомобилистов Новоозёрска и короткой ссылкой clck.ru/3XiTCj.*

![Проверка перехода U-06 по короткой ссылке](../screens/utm/u06-vk-check.png)

*На скриншоте: карточка проверки U-06 — адрес после клика по короткой ссылке (tires.html?utm_source=vk&utm_medium=social&utm_campaign=winter_tires_2026&utm_content=auto_group); отмечено, что публикация в стороннем автосообществе невозможна.*

#### Pinterest — замена Instagram по п. 5.4 ТЗ

![Профиль «КОЛЕСО 21 — шиномонтаж, Новоозёрск» в Pinterest](../screens/utm/pinterest-profile.png)

*На скриншоте: публичный профиль Pinterest «КОЛЕСО 21 — шиномонтаж, Новоозёрск» (@koleso21_novoozyorsk): аватар К21, описание, ссылка в профиле clck.ru/3XiTQY, доска «КОЛЕСО 21 — шиномонтаж и хранение шин» с тремя пинами.*

![Проверка U-01: профиль → clck.ru/3XiTQY → index.html с UTM → заявка «Тест U-01»](../screens/utm/pinterest-u01-check.png)

*На скриншоте: карточка проверки U-01 — профиль Pinterest → clck.ru/3XiTQY → index.html с UTM (pinterest / social / winter_tires_2026 / bio), скрытые поля формы и строка заявки «Тест U-01» в leads (статус new).*

![Проверка U-02: пин «Когда переобуваться» → winter-tips.html](../screens/utm/pin-u02-check.png)

*На скриншоте: карточка проверки U-02 — пин «Когда переобуваться: правило +7 °C и проверка протектора», ссылка в пине и адрес после клика winter-tips.html с UTM (utm_content=pin_tread_01).*

![Проверка U-03: пин «Сезонное хранение шин» → storage.html](../screens/utm/pin-u03-check.png)

*На скриншоте: карточка проверки U-03 — пин «Сезонное хранение шин: 3 000 ₽ за комплект R13–R17» → storage.html с UTM (utm_campaign=tire_storage_2026, utm_content=pin_storage_01).*

![Проверка U-04: пин «Свободные слоты» → contacts.html](../screens/utm/pin-u04-check.png)

*На скриншоте: карточка проверки U-04 — пин «Свободные слоты на шиномонтаж: запись онлайн в „КОЛЕСО 21“» → contacts.html с UTM (utm_content=pin_slots_01).*

### ManyChat — макет автоматизации (раздел 7 ТЗ)

> Доступ к Instagram и ManyChat отсутствует, поэтому автоматизация не создавалась и в Live не переводилась. Изображения ниже — макеты, а не реальные скриншоты ManyChat/Instagram.

![Схема автоматизации IG · Winter Tires 2026 · Tread Reel — макет](../screens/instagram/mock-manychat-flow.png)

*На макете: схема автоматизации ManyChat «IG · Winter Tires 2026 · Tread Reel» — триггер-комментарий к Reel, ключевые слова ШИНЫ и ХРАНЕНИЕ, 3 варианта публичного ответа, Direct с кнопками «Открыть памятку» (U-02) и «Хранение шин» (U-03), чек-лист проверки 7.2.*

![Обложка Reel «Проверка протектора монетой за 10 секунд» — макет](../screens/instagram/mock-reel-cover.png)

*На макете: обложка Reel «Проверка протектора монетой за 10 секунд» — логотип «КОЛЕСО 21», заголовок, монета 1 ₽, призыв написать «ШИНЫ» в комментариях и промокод WINTER10.*

![Пост-Reel с комментариями ШИНЫ / ХРАНЕНИЕ и ответом бота — макет](../screens/instagram/mock-instagram-post.png)

*На макете: пост-Reel в Instagram с комментариями student_test «ШИНЫ» и «ХРАНЕНИЕ» и публичным ответом бота «Отправили памятку в личные сообщения 🚗».*

![Direct после ключевого слова ШИНЫ, кнопка «Открыть памятку» — макет](../screens/instagram/mock-direct-shiny.png)

*На макете: сообщение в Direct после ключевого слова ШИНЫ («Здравствуйте! Это „Колесо 21“…») и кнопка «Открыть памятку» со ссылкой U-02 (winter-tips.html с UTM).*

![Direct после ключевого слова ХРАНЕНИЕ, кнопка «Хранение шин» — макет](../screens/instagram/mock-direct-storage.png)

*На макете: сообщение в Direct после ключевого слова ХРАНЕНИЕ («Сезонное хранение шин: цены и условия — по кнопке ниже.») и кнопка «Хранение шин» со ссылкой U-03 (storage.html с UTM).*

### Чего пока нет

Скриншоты стандартных отчётов GA4 (`screens/reports/`), исследований Explore (`screens/explore/`) и дашборда DataLens (`screens/datalens/`) не добавлены: отчёты требуют 24–48 часов обработки данных после проверок 18.12.2026, доступ к DataLens отсутствует. Это этап 5 ТЗ — после его выполнения снимки будут вставлены в начало `docs/report.md` вместе с заполненными пунктами 1–8.
