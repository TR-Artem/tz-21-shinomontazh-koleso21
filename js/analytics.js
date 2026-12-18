/* КОЛЕСО 21 — единый файл веб-аналитики и интерактивных блоков.
   Все вызовы gtag('event', ...) находятся только здесь (требование п. 4.3 ТЗ). */
(function () {
  'use strict';

  /* Инициализация тега (gtag('js'), gtag('config')) — в <head> каждой страницы. */

  var ALLOWED_EVENTS = [
    'generate_lead', 'cta_click', 'service_view', 'tire_calc', 'storage_select',
    'slot_select', 'tread_check', 'promo_copy', 'contact_click', 'messenger_click',
    'social_click', 'form_error', 'map_open', 'faq_open', 'form_submit'
  ];
  var CLICK_EVENTS = [
    'cta_click', 'service_view', 'storage_select', 'promo_copy',
    'contact_click', 'messenger_click', 'social_click', 'map_open'
  ];

  function toSnake(name) {
    return String(name).replace(/^data-/, '').replace(/-/g, '_');
  }

  function cleanValue(value) {
    if (typeof value === 'number' && isFinite(value)) return value;
    return String(value == null ? '' : value).slice(0, 100);
  }

  function cleanParams(params) {
    var out = {};
    if (!params) return out;
    Object.keys(params).forEach(function (key) {
      var value = params[key];
      if (value === undefined || value === null || value === '') return;
      var name = String(key).slice(0, 40);
      out[name] = cleanValue(value);
    });
    return out;
  }

  function track(eventName, params) {
    if (ALLOWED_EVENTS.indexOf(eventName) === -1) return;
    var data = cleanParams(params);
    data.debug_mode = true; /* TEMP: DebugView capture */
    if (typeof window.gtag === 'function') window.gtag('event', eventName, data);
  }
  window.k21Track = track;

  function dataParams(el) {
    var params = {};
    Array.prototype.forEach.call(el.attributes, function (attr) {
      if (attr.name.indexOf('data-') !== 0) return;
      var key = toSnake(attr.name);
      if (key === 'event') return;
      params[key] = attr.value;
    });
    return params;
  }

  function formatNumber(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  }

  function storageGet(key) {
    try { return JSON.parse(sessionStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* приватный режим */ }
  }

  /* ---------- Калькулятор шиномонтажа ---------- */
  var RIM_PRICES = {
    r13_15: { price: 1600, label: 'R13–R15' },
    r16_17: { price: 2200, label: 'R16–R17' },
    r18_19: { price: 2900, label: 'R18–R19' },
    r20_plus: { price: 3600, label: 'R20 и больше' }
  };
  var CAR_TYPES = {
    car: { markup: 0, label: 'Легковой' },
    crossover: { markup: 10, label: 'Кроссовер' },
    suv: { markup: 20, label: 'Внедорожник / микроавтобус' }
  };
  var STORAGE_PRICE_SMALL = 3000; /* R13–R17 */
  var STORAGE_PRICE_LARGE = 3800; /* R18 и больше */

  function calcStoragePrice(rim) {
    return (rim === 'r18_19' || rim === 'r20_plus') ? STORAGE_PRICE_LARGE : STORAGE_PRICE_SMALL;
  }

  function initCalculators() {
    var calculators = document.querySelectorAll('[data-calculator]');
    if (!calculators.length) return;
    Array.prototype.forEach.call(calculators, function (root) {
      var rimSel = root.querySelector('[data-calc-rim]');
      var carSel = root.querySelector('[data-calc-car]');
      var storageChk = root.querySelector('[data-calc-storage]');
      var priceEl = root.querySelector('[data-calc-price]');
      var formulaEl = root.querySelector('[data-calc-formula]');
      var breakdownEl = root.querySelector('[data-calc-breakdown]');
      var ctaEl = root.querySelector('[data-calc-cta]');
      if (!rimSel || !carSel || !priceEl) return;

      function render(emitEvent) {
        var rim = RIM_PRICES[rimSel.value] || RIM_PRICES.r13_15;
        var car = CAR_TYPES[carSel.value] || CAR_TYPES.car;
        var base = rim.price;
        var markupSum = Math.round(base * car.markup / 100);
        var tiresTotal = base + markupSum;
        var withStorage = !!(storageChk && storageChk.checked);
        var storagePrice = withStorage ? calcStoragePrice(rimSel.value) : 0;
        var total = tiresTotal + storagePrice;

        var formula = formatNumber(base);
        if (car.markup > 0) formula += ' + ' + car.markup + '\u00A0% (' + formatNumber(markupSum) + '\u00A0₽)';
        if (withStorage) formula += ' + ' + formatNumber(storagePrice) + '\u00A0₽ (хранение)';
        formula += ' = ' + formatNumber(total) + '\u00A0₽';

        priceEl.textContent = formatNumber(total) + '\u00A0₽';
        if (formulaEl) formulaEl.textContent = formula;
        if (breakdownEl) {
          var items = ['Комплект ' + rim.label + ': ' + formatNumber(base) + '\u00A0₽'];
          if (car.markup > 0) items.push(car.label + ': +' + car.markup + '\u00A0% (' + formatNumber(markupSum) + '\u00A0₽)');
          if (withStorage) items.push('Хранение (' + (calcStoragePrice(rimSel.value) === STORAGE_PRICE_SMALL ? 'R13–R17' : 'R18 и больше') + '): ' + formatNumber(storagePrice) + '\u00A0₽');
          breakdownEl.innerHTML = '';
          items.forEach(function (text) {
            var li = document.createElement('li');
            li.textContent = text;
            breakdownEl.appendChild(li);
          });
        }
        if (ctaEl) {
          ctaEl.href = 'contacts.html?rim_size=' + encodeURIComponent(rimSel.value) + '&car_type=' + encodeURIComponent(carSel.value) + (withStorage ? '&storage=1' : '');
        }
        if (emitEvent) {
          storageSet('k21_calc', {
            rim_size: rimSel.value,
            rim_label: rim.label,
            car_type: carSel.value,
            car_label: car.label,
            storage: withStorage,
            storage_price: storagePrice,
            tires_total: tiresTotal,
            total: total
          });
          track('tire_calc', {
            rim_size: rimSel.value,
            car_type: carSel.value,
            total_price: total
          });
        }
      }

      [rimSel, carSel, storageChk].forEach(function (field) {
        if (!field) return;
        field.addEventListener('change', function () { render(true); });
      });
      render(false);
    });
  }

  /* ---------- Выбор хранения ---------- */
  var STORAGE_LABELS = {
    with_rims: 'Шины на дисках',
    without_rims: 'Шины без дисков'
  };
  var RIM_GROUP_LABELS = {
    r13_17: 'R13–R17',
    r18_plus: 'R18 и больше'
  };
  var STORAGE_PRICES = { r13_17: 3000, r18_plus: 3800 };

  function initStorageSelect() {
    var buttons = document.querySelectorAll('[data-event="storage_select"]');
    if (!buttons.length) return;
    var statusEl = document.querySelector('[data-storage-status]');
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener('click', function () {
        var type = btn.getAttribute('data-storage-type');
        var group = btn.getAttribute('data-rim-group');
        var label = (STORAGE_LABELS[type] || type) + ', ' + (RIM_GROUP_LABELS[group] || group) + ' — ' + formatNumber(STORAGE_PRICES[group] || 0) + '\u00A0₽';
        storageSet('k21_storage', { storage_type: type, rim_group: group, label: label, price: STORAGE_PRICES[group] || 0 });
        Array.prototype.forEach.call(document.querySelectorAll('.storage-card'), function (card) {
          card.classList.toggle('is-selected', card.contains(btn));
        });
        Array.prototype.forEach.call(buttons, function (other) {
          other.setAttribute('aria-pressed', other === btn ? 'true' : 'false');
        });
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.innerHTML = 'Выбрано: <strong>' + label + '</strong>. <a href="contacts.html">Перейти к записи →</a>';
        }
      });
    });
  }

  /* ---------- Проверка протектора ---------- */
  function initTreadChecker() {
    var form = document.querySelector('[data-tread-checker]');
    if (!form) return;
    var input = form.querySelector('[data-tread-input]');
    var resultEl = document.querySelector('[data-tread-result]');
    if (!input || !resultEl) return;
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var raw = String(input.value || '').replace(',', '.').trim();
      var depth = Number(raw);
      if (!raw || !isFinite(depth) || depth < 0 || depth > 20) {
        resultEl.hidden = false;
        resultEl.className = 'tread-result is-alert';
        resultEl.textContent = 'Введите глубину протектора числом от 0 до 20 мм.';
        input.focus();
        return;
      }
      var rounded = Math.round(depth * 10) / 10;
      var replace = rounded < 4;
      resultEl.hidden = false;
      resultEl.className = 'tread-result ' + (replace ? 'is-alert' : 'is-ok');
      resultEl.textContent = replace
        ? 'Шины пора менять: глубина ' + String(rounded).replace('.', ',') + ' мм меньше 4 мм. Для зимних шин минимальная остаточная глубина протектора — 4 мм.'
        : 'Глубина ' + String(rounded).replace('.', ',') + ' мм — достаточно: для зимних шин минимум 4 мм. Следите за износом.';
      track('tread_check', { tread_mm: rounded, tread_result: replace ? 'replace' : 'ok' });
    });
  }

  /* ---------- Промокод ---------- */
  function initPromoCopy() {
    var buttons = document.querySelectorAll('[data-event="promo_copy"]');
    if (!buttons.length) return;
    Array.prototype.forEach.call(buttons, function (btn) {
      btn.addEventListener('click', function () {
        var code = btn.getAttribute('data-promo-code') || 'WINTER10';
        var statusEl = document.querySelector('[data-promo-status]');
        function done() {
          if (statusEl) statusEl.textContent = 'Промокод ' + code + ' скопирован.';
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(done, function () { done(); });
        } else {
          var tmp = document.createElement('textarea');
          tmp.value = code;
          tmp.setAttribute('readonly', '');
          tmp.style.position = 'fixed';
          tmp.style.opacity = '0';
          document.body.appendChild(tmp);
          tmp.select();
          try { document.execCommand('copy'); } catch (e) { /* игнорируем */ }
          document.body.removeChild(tmp);
          done();
        }
      });
    });
  }

  /* ---------- FAQ (по выбору) ---------- */
  function initFaq() {
    var items = document.querySelectorAll('details[data-event="faq_open"]');
    Array.prototype.forEach.call(items, function (item) {
      item.addEventListener('toggle', function () {
        if (item.open && !item.getAttribute('data-faq-sent')) {
          item.setAttribute('data-faq-sent', '1');
          track('faq_open', { question_id: item.getAttribute('data-question-id') || 'faq' });
        }
      });
    });
  }

  /* ---------- Клики по элементам с data-event ---------- */
  function initDataEventClicks() {
    document.addEventListener('click', function (event) {
      var el = event.target.closest ? event.target.closest('[data-event]') : null;
      if (!el) return;
      var name = el.getAttribute('data-event');
      if (CLICK_EVENTS.indexOf(name) === -1) return;
      var params = dataParams(el);
      if (el.tagName === 'A' && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
        var href = el.getAttribute('href') || '';
        var target = el.getAttribute('target') || '';
        var isHttpNav = /^(https?:)?\/\//.test(href) || /\.html(?:[?#]|$)/.test(href);
        if (isHttpNav && target !== '_blank') {
          track(name, params);
          try { window.dispatchEvent(new Event('pagehide')); } catch (e) { /* старый браузер */ }
          return;
        }
      }
      track(name, params);
    });
  }

  /* ---------- Мобильное меню ---------- */
  function initMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;
    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
      toggle.textContent = open ? '✕' : '☰';
    }
    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'));
    });
    nav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') setOpen(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });
  }

  function init() {
    initMenu();
    initDataEventClicks();
    initCalculators();
    initStorageSelect();
    initTreadChecker();
    initPromoCopy();
    initFaq();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
