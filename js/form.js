/* КОЛЕСО 21 — форма записи, слоты, UTM-метки и страница «Спасибо».
   События отправляются только через window.k21Track из js/analytics.js. */
(function () {
  'use strict';

  /* Адрес веб-приложения Apps Script подставляется после публикации (раздел 6 ТЗ). */
  var DEFAULT_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzxvCsQmohXV0fIVfahbVlLWUk_IMKLE7aFp1LCBDZeQMQ1tr2pGthiq-hru5RxEB6i/exec';

  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
  var UTM_DEFAULTS = { utm_source: 'direct', utm_medium: 'none', utm_campaign: 'not_set', utm_content: 'not_set' };

  function getTrack() {
    return window.k21Track || function () {};
  }

  function storageGet(key) {
    try { return JSON.parse(sessionStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* приватный режим */ }
  }

  /* ---------- UTM: читаем из адреса и храним в sessionStorage ---------- */
  function captureUtm() {
    var stored = storageGet('k21_utm') || {};
    var params = new URLSearchParams(window.location.search);
    var changed = false;
    UTM_KEYS.forEach(function (key) {
      var value = params.get(key);
      if (value) {
        value = value.trim().slice(0, 200);
        if (value) { stored[key] = value; changed = true; }
      }
    });
    if (changed) storageSet('k21_utm', stored);
    return stored;
  }

  function effectiveUtm() {
    var stored = captureUtm();
    var result = {};
    UTM_KEYS.forEach(function (key) { result[key] = stored[key] || UTM_DEFAULTS[key]; });
    return result;
  }

  /* ---------- Слоты записи ---------- */
  var SLOT_TIMES = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00'];
  var POSTS_PER_SLOT = 4;
  var DAYS_AHEAD = 14;
  /* Занятость задаётся массивом: dayIndex — день от завтрашнего (0 = завтра), occupied — занято постов из 4. */
  var BUSY_SLOTS = [
    { dayIndex: 0, time: '08:00', occupied: 4 },
    { dayIndex: 0, time: '09:00', occupied: 2 },
    { dayIndex: 1, time: '12:00', occupied: 4 },
    { dayIndex: 2, time: '17:00', occupied: 4 },
    { dayIndex: 3, time: '08:00', occupied: 3 },
    { dayIndex: 3, time: '18:00', occupied: 4 },
    { dayIndex: 4, time: '10:00', occupied: 4 },
    { dayIndex: 5, time: '18:00', occupied: 4 },
    { dayIndex: 6, time: '11:00', occupied: 4 },
    { dayIndex: 8, time: '15:00', occupied: 2 },
    { dayIndex: 9, time: '21:00', occupied: 4 },
    { dayIndex: 10, time: '08:00', occupied: 4 },
    { dayIndex: 12, time: '19:00', occupied: 3 },
    { dayIndex: 13, time: '12:00', occupied: 4 }
  ];
  var WEEKDAYS_FULL = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
  var WEEKDAYS_SHORT = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  var MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  var MONTHS_FULL = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function isoDate(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }

  function occupiedFor(dayIndex, time) {
    for (var i = 0; i < BUSY_SLOTS.length; i++) {
      if (BUSY_SLOTS[i].dayIndex === dayIndex && BUSY_SLOTS[i].time === time) return BUSY_SLOTS[i].occupied;
    }
    return 0;
  }

  function initSlots() {
    var datesEl = document.querySelector('[data-slot-dates]');
    var timesEl = document.querySelector('[data-slot-times]');
    var hidden = document.querySelector('[data-slot-hidden]');
    var chosenEl = document.querySelector('[data-slot-chosen]');
    if (!datesEl || !timesEl || !hidden) return;

    var base = new Date();
    base.setHours(12, 0, 0, 0);
    var days = [];
    for (var i = 1; i <= DAYS_AHEAD; i++) {
      var d = new Date(base.getTime());
      d.setDate(d.getDate() + i);
      days.push(d);
    }
    var selectedDay = 0;

    function renderDates() {
      datesEl.innerHTML = '';
      days.forEach(function (d, index) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'date-chip';
        btn.setAttribute('aria-pressed', index === selectedDay ? 'true' : 'false');
        btn.setAttribute('aria-label', d.getDate() + ' ' + MONTHS_FULL[d.getMonth()] + ', ' + WEEKDAYS_FULL[d.getDay()]);
        var strong = document.createElement('strong');
        strong.textContent = d.getDate() + ' ' + MONTHS_SHORT[d.getMonth()];
        var span = document.createElement('span');
        span.textContent = WEEKDAYS_SHORT[d.getDay()];
        btn.appendChild(strong);
        btn.appendChild(span);
        btn.addEventListener('click', function () {
          selectedDay = index;
          hidden.value = '';
          if (chosenEl) chosenEl.textContent = '';
          clearSlotError();
          renderDates();
          renderTimes();
        });
        datesEl.appendChild(btn);
      });
    }

    function renderTimes() {
      timesEl.innerHTML = '';
      var d = days[selectedDay];
      SLOT_TIMES.forEach(function (time) {
        var occupied = occupiedFor(selectedDay, time);
        var free = POSTS_PER_SLOT - occupied;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'slot-btn';
        btn.setAttribute('aria-pressed', 'false');
        btn.setAttribute('data-time', time);
        var strong = document.createElement('strong');
        strong.textContent = time;
        var small = document.createElement('small');
        small.textContent = free <= 0 ? 'мест нет' : 'свободно ' + free;
        btn.appendChild(strong);
        btn.appendChild(small);
        if (free <= 0) {
          btn.disabled = true;
          btn.setAttribute('aria-label', time + ' — мест нет');
        } else {
          btn.setAttribute('aria-label', time + ' — свободно ' + free + ' из ' + POSTS_PER_SLOT);
          btn.addEventListener('click', function () {
            Array.prototype.forEach.call(timesEl.querySelectorAll('.slot-btn'), function (other) {
              other.setAttribute('aria-pressed', other === btn ? 'true' : 'false');
            });
            var dateStr = isoDate(d);
            hidden.value = dateStr + 'T' + time;
            if (chosenEl) {
              chosenEl.textContent = 'Вы выбрали: ' + d.getDate() + ' ' + MONTHS_FULL[d.getMonth()] + ' (' + WEEKDAYS_FULL[d.getDay()] + '), ' + time;
            }
            clearSlotError();
            getTrack()('slot_select', {
              slot_date: dateStr,
              slot_time: time,
              weekday: WEEKDAYS_FULL[d.getDay()]
            });
          });
        }
        timesEl.appendChild(btn);
      });
    }

    function clearSlotError() {
      var form = document.getElementById('lead-form');
      if (!form) return;
      var wrapper = form.querySelector('[data-field="slot"]');
      if (wrapper) wrapper.classList.remove('has-error');
      var err = form.querySelector('[data-error-for="slot"]');
      if (err) { err.textContent = ''; err.hidden = true; }
    }

    renderDates();
    renderTimes();
  }

  /* ---------- Форма записи ---------- */
  var CAR_LABELS = { car: 'Легковой', crossover: 'Кроссовер', suv: 'Внедорожник / микроавтобус' };
  var RIM_LABELS = { r13_15: 'R13–R15', r16_17: 'R16–R17', r18_19: 'R18–R19', r20_plus: 'R20 и больше' };
  var SERVER_FIELD_BY_ERROR = {
    required_name: 'name', invalid_name: 'name',
    required_phone: 'phone', invalid_phone: 'phone',
    invalid_email: 'email',
    required_car_type: 'car_type', invalid_car_type: 'car_type',
    required_rim_size: 'rim_size', invalid_rim_size: 'rim_size',
    required_slot: 'slot', invalid_slot: 'slot', slot_in_past: 'slot',
    required_consent: 'consent'
  };
  var SERVER_MESSAGE_BY_ERROR = {
    required_name: 'Укажите имя.',
    invalid_name: 'Имя должно быть от 2 до 60 символов.',
    required_phone: 'Укажите телефон.',
    invalid_phone: 'Введите телефон в формате +7 (900) 123-45-67.',
    invalid_email: 'Проверьте формат e-mail.',
    required_car_type: 'Выберите тип автомобиля.',
    invalid_car_type: 'Выберите тип автомобиля из списка.',
    required_rim_size: 'Выберите диаметр колёс.',
    invalid_rim_size: 'Выберите диаметр колёс из списка.',
    required_slot: 'Выберите дату и время записи.',
    invalid_slot: 'Выберите дату и время записи из доступных слотов.',
    slot_in_past: 'Это время уже прошло — выберите другой слот.',
    required_consent: 'Нужно согласие на обработку персональных данных.',
    duplicate_request_id: 'Заявка с таким номером уже отправлена. Обновите страницу и попробуйте снова.'
  };

  function normalizePhone(raw) {
    var digits = String(raw || '').replace(/\D/g, '');
    if (digits.length === 11 && digits.charAt(0) === '8') digits = '7' + digits.slice(1);
    if (digits.length === 10) digits = '7' + digits;
    if (digits.length === 11 && digits.charAt(0) === '7') return '+' + digits;
    return '';
  }

  function makeRequestId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return 'REQ-' + window.crypto.randomUUID().toUpperCase();
    }
    var rnd = '';
    for (var i = 0; i < 32; i++) rnd += Math.floor(Math.random() * 16).toString(16);
    return ('REQ-' + rnd.slice(0, 8) + '-' + rnd.slice(8, 12) + '-' + rnd.slice(12, 16) + '-' + rnd.slice(16, 20) + '-' + rnd.slice(20, 32)).toUpperCase();
  }

  function setFieldError(form, name, message) {
    var wrapper = form.querySelector('[data-field="' + name + '"]');
    var input = form.elements[name];
    var err = form.querySelector('[data-error-for="' + name + '"]');
    if (wrapper) wrapper.classList.add('has-error');
    if (input && input.setAttribute) input.setAttribute('aria-invalid', 'true');
    if (err) { err.textContent = message; err.hidden = false; }
  }

  function clearFieldError(form, name) {
    var wrapper = form.querySelector('[data-field="' + name + '"]');
    var input = form.elements[name];
    var err = form.querySelector('[data-error-for="' + name + '"]');
    if (wrapper) wrapper.classList.remove('has-error');
    if (input && input.removeAttribute) input.removeAttribute('aria-invalid');
    if (err) { err.textContent = ''; err.hidden = true; }
  }

  function clearAllErrors(form) {
    Array.prototype.forEach.call(form.querySelectorAll('.has-error'), function (el) { el.classList.remove('has-error'); });
    Array.prototype.forEach.call(form.querySelectorAll('[aria-invalid]'), function (el) { el.removeAttribute('aria-invalid'); });
    Array.prototype.forEach.call(form.querySelectorAll('.field-error'), function (el) { el.textContent = ''; el.hidden = true; });
    hideGeneralError(form);
  }

  function hideGeneralError(form) {
    var box = form.querySelector('[data-form-error]');
    if (box) { box.hidden = true; box.textContent = ''; }
  }

  function showGeneralError(form, message) {
    var box = form.querySelector('[data-form-error]');
    if (box) { box.textContent = message; box.hidden = false; }
  }

  function validate(form) {
    var errors = [];
    var name = String(form.elements.name.value || '').trim();
    if (!name) errors.push({ field: 'name', type: 'required', message: 'Укажите имя.' });
    else if (name.length < 2 || name.length > 60) errors.push({ field: 'name', type: 'format', message: 'Имя должно быть от 2 до 60 символов.' });

    var phoneRaw = String(form.elements.phone.value || '').trim();
    var phone = normalizePhone(phoneRaw);
    if (!phoneRaw) errors.push({ field: 'phone', type: 'required', message: 'Укажите телефон.' });
    else if (!phone) errors.push({ field: 'phone', type: 'format', message: 'Введите телефон в формате +7 (900) 123-45-67.' });

    var email = String(form.elements.email.value || '').trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      errors.push({ field: 'email', type: 'format', message: 'Проверьте формат e-mail, например student@example.com.' });
    }

    var carType = form.elements.car_type.value;
    if (!CAR_LABELS[carType]) errors.push({ field: 'car_type', type: 'required', message: 'Выберите тип автомобиля.' });

    var rimSize = form.elements.rim_size.value;
    if (!RIM_LABELS[rimSize]) errors.push({ field: 'rim_size', type: 'required', message: 'Выберите диаметр колёс.' });

    var slot = form.elements.slot.value;
    var slotValid = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(slot) && !isNaN(new Date(slot).getTime());
    if (!slot) errors.push({ field: 'slot', type: 'required', message: 'Выберите дату и время записи.' });
    else if (!slotValid) errors.push({ field: 'slot', type: 'format', message: 'Выберите дату и время записи из доступных слотов.' });
    else if (new Date(slot).getTime() < Date.now()) errors.push({ field: 'slot', type: 'format', message: 'Это время уже прошло — выберите другой слот.' });

    if (!form.elements.consent.checked) errors.push({ field: 'consent', type: 'required', message: 'Нужно согласие на обработку персональных данных.' });

    return { errors: errors, values: { name: name, phone: phone, email: email, carType: carType, rimSize: rimSize, slot: slot } };
  }

  function initForm() {
    var form = document.getElementById('lead-form');
    if (!form) return;

    /* request_id и UTM в скрытых полях */
    form.elements.request_id.value = form.elements.request_id.value || makeRequestId();
    function syncHidden() {
      var utm = effectiveUtm();
      UTM_KEYS.forEach(function (key) {
        if (form.elements[key]) form.elements[key].value = utm[key];
      });
    }
    syncHidden();

    /* Перенос результата калькулятора и выбора хранения в форму */
    var calc = storageGet('k21_calc');
    var storageChoice = storageGet('k21_storage');
    var query = new URLSearchParams(window.location.search);
    var qRim = query.get('rim_size');
    var qCar = query.get('car_type');
    if (qRim && RIM_LABELS[qRim] && form.elements.rim_size) form.elements.rim_size.value = qRim;
    if (qCar && CAR_LABELS[qCar] && form.elements.car_type) form.elements.car_type.value = qCar;
    if (calc && !qRim && RIM_LABELS[calc.rim_size]) form.elements.rim_size.value = calc.rim_size;
    if (calc && !qCar && CAR_LABELS[calc.car_type]) form.elements.car_type.value = calc.car_type;

    var summaryEl = form.querySelector('[data-calc-summary]');
    if (summaryEl) {
      var parts = [];
      var rimNow = form.elements.rim_size.value;
      var carNow = form.elements.car_type.value;
      if (rimNow && carNow) {
        if (calc && calc.rim_size === rimNow && calc.car_type === carNow) {
          parts.push('Расчёт из калькулятора: <strong>' + RIM_LABELS[rimNow] + ', ' + CAR_LABELS[carNow].toLowerCase() + ', ' + (calc.storage ? 'с хранением' : 'без хранения') + ' — ' + String(calc.total).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0') + '\u00A0₽</strong>.');
        } else {
          parts.push('Выбрано: <strong>' + RIM_LABELS[rimNow] + ', ' + CAR_LABELS[carNow].toLowerCase() + '</strong>.');
        }
      }
      if (storageChoice && storageChoice.label && !(calc && calc.storage && calc.rim_size === rimNow && calc.car_type === carNow)) {
        parts.push('Хранение: <strong>' + storageChoice.label + '</strong>.');
      }
      if (parts.length) {
        summaryEl.innerHTML = parts.join('<br>');
        summaryEl.hidden = false;
      }
    }

    /* Очистка ошибки поля при вводе */
    Array.prototype.forEach.call(form.querySelectorAll('input, select'), function (input) {
      if (!input.name) return;
      var handler = function () {
        clearFieldError(form, input.name);
        hideGeneralError(form);
      };
      input.addEventListener('input', handler);
      input.addEventListener('change', handler);
    });

    function setSubmitting(busy) {
      var btn = form.querySelector('[data-submit]');
      if (!btn) return;
      btn.disabled = busy;
      btn.setAttribute('aria-busy', busy ? 'true' : 'false');
      btn.textContent = busy ? 'Отправляем…' : 'Записаться на переобувку';
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearAllErrors(form);
      syncHidden();

      var result = validate(form);
      if (result.errors.length) {
        result.errors.forEach(function (err) {
          setFieldError(form, err.field, err.message);
          getTrack()('form_error', { field_name: err.field, error_type: err.type });
        });
        var first = result.errors[0].field;
        var focusEl = form.elements[first];
        if (focusEl && focusEl.type !== 'hidden' && focusEl.focus) {
          focusEl.focus();
        } else {
          var fallback = document.querySelector('[data-slot-dates] button');
          if (fallback) fallback.focus();
        }
        return;
      }

      var payload = {
        request_id: form.elements.request_id.value,
        name: result.values.name,
        phone: result.values.phone,
        email: result.values.email,
        car_type: result.values.carType,
        rim_size: result.values.rimSize,
        slot: result.values.slot,
        utm_source: form.elements.utm_source.value,
        utm_medium: form.elements.utm_medium.value,
        utm_campaign: form.elements.utm_campaign.value,
        utm_content: form.elements.utm_content.value,
        consent: true
      };
      var endpoint = window.K21_LEADS_ENDPOINT || DEFAULT_ENDPOINT;
      getTrack()('form_submit', { form_id: 'lead-form' });
      setSubmitting(true);

      fetch(endpoint, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      }).then(function (response) {
        return response.text().then(function (text) {
          var data = null;
          try { data = JSON.parse(text); } catch (e) { data = null; }
          if (!response.ok || !data) throw new Error('bad_response');
          return data;
        });
      }).then(function (data) {
        if (data && data.ok === true) {
          var booking = {
            request_id: payload.request_id,
            name: payload.name,
            slot: payload.slot,
            car_type: payload.car_type,
            rim_size: payload.rim_size,
            utm_source: payload.utm_source,
            created_at: data.created_at || ''
          };
          storageSet('k21_last_booking', booking);
          getTrack()('generate_lead', {
            lead_rim_size: payload.rim_size,
            lead_car_type: payload.car_type,
            lead_source: payload.utm_source
          }, { beacon: true });
          window.setTimeout(function () {
            window.location.href = 'thanks.html?request_id=' + encodeURIComponent(payload.request_id);
          }, 350);
          return;
        }
        var code = data && data.error ? String(data.error) : 'server_error';
        var field = SERVER_FIELD_BY_ERROR[code];
        var message = SERVER_MESSAGE_BY_ERROR[code] || 'Не удалось отправить заявку. Попробуйте ещё раз чуть позже.';
        if (field) setFieldError(form, field, message);
        else showGeneralError(form, message);
        getTrack()('form_error', { field_name: field || 'form', error_type: 'server' });
        setSubmitting(false);
      }).catch(function () {
        showGeneralError(form, 'Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.');
        getTrack()('form_error', { field_name: 'form', error_type: 'server' });
        setSubmitting(false);
      });
    });
  }

  /* ---------- Страница «Спасибо» ---------- */
  function initThanks() {
    var root = document.querySelector('[data-thanks]');
    if (!root) return;
    var booking = storageGet('k21_last_booking');
    var query = new URLSearchParams(window.location.search);
    var queryRequest = query.get('request_id');
    var requestEl = root.querySelector('[data-thanks-request]');
    if (!booking && queryRequest) booking = { request_id: queryRequest };

    if (requestEl) {
      requestEl.textContent = booking && booking.request_id ? booking.request_id : '—';
    }
    var dtEl = root.querySelector('[data-thanks-datetime]');
    var carEl = root.querySelector('[data-thanks-car]');
    var rimEl = root.querySelector('[data-thanks-rim]');
    var nameEl = root.querySelector('[data-thanks-name]');
    if (booking && booking.slot) {
      var d = new Date(booking.slot);
      if (!isNaN(d.getTime())) {
        if (dtEl) dtEl.textContent = d.getDate() + ' ' + MONTHS_FULL[d.getMonth()] + ' ' + d.getFullYear() + ', ' + WEEKDAYS_FULL[d.getDay()] + ', ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
      }
      if (nameEl && booking.name) nameEl.textContent = booking.name;
      if (carEl) carEl.textContent = CAR_LABELS[booking.car_type] || '—';
      if (rimEl) rimEl.textContent = RIM_LABELS[booking.rim_size] || '—';
    }
    if (!booking || !booking.slot) {
      if (dtEl) dtEl.textContent = 'уточните у администратора';
      if (carEl) carEl.textContent = '—';
      if (rimEl) rimEl.textContent = '—';
    }

    var icsBtn = root.querySelector('[data-ics]');
    if (icsBtn) {
      icsBtn.addEventListener('click', function () {
        if (!booking || !booking.slot) return;
        var start = new Date(booking.slot);
        if (isNaN(start.getTime())) return;
        var end = new Date(start.getTime() + 60 * 60 * 1000);
        function z(n) { return n < 10 ? '0' + n : '' + n; }
        function icsDate(x) {
          return x.getFullYear() + z(x.getMonth() + 1) + z(x.getDate()) + 'T' + z(x.getHours()) + z(x.getMinutes()) + '00';
        }
        var lines = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//Koleso21//Booking//RU',
          'BEGIN:VEVENT',
          'UID:' + (booking.request_id || 'koleso21') + '@koleso21.example',
          'DTSTAMP:' + icsDate(new Date()),
          'DTSTART:' + icsDate(start),
          'DTEND:' + icsDate(end),
          'SUMMARY:КОЛЕСО 21 — шиномонтаж',
          'LOCATION:614 165, г. Новоозёрск, Объездное шоссе, д. 21',
          'DESCRIPTION:Запись ' + (booking.request_id || '') + '. Приходите к выбранному времени.',
          'END:VEVENT',
          'END:VCALENDAR'
        ];
        var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'koleso21-booking.ics';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
    }
  }

  function init() {
    captureUtm();
    initSlots();
    initForm();
    initThanks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
