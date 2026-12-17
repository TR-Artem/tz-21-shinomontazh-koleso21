/**
 * КОЛЕСО 21 — приёмник заявок для Google Таблицы «Koleso21 — Bookings».
 * Веб-приложение Apps Script: doPost(e) принимает JSON от формы на сайте,
 * проверяет поля и дописывает строку на лист leads.
 *
 * Пароли и ключи в коде не хранятся; идентификатор таблицы указан ниже.
 */
var SHEET_ID = '12siFvnawMS2MqMbbiRX3APw8syveHvH1baGr2FEY_-0';
var SHEET_NAME = 'leads';
var HEADERS = [
  'request_id', 'created_at', 'name', 'phone', 'email', 'car_type', 'rim_size', 'slot',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'status'
];
var MAX_LEN = 200;
var CAR_TYPES = ['car', 'crossover', 'suv'];
var RIM_SIZES = ['r13_15', 'r16_17', 'r18_19', 'r20_plus'];
var PHONE_RE = /^\+7\d{10}$/;
var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
var REQUEST_RE = /^REQ-[0-9A-Fa-f]{8}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{4}-[0-9A-Fa-f]{12}$/;
var SLOT_RE = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;

function doGet() {
  return json_({ ok: true, service: 'koleso21-leads' });
}

function doPost(e) {
  try {
    var data = parseBody_(e);
    var check = validate_(data);
    if (check.error) return json_({ ok: false, error: check.error });

    var lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) return json_({ ok: false, error: 'server_error' });
    try {
      var sheet = getSheet_();
      if (requestExists_(sheet, check.row[0])) {
        return json_({ ok: false, error: 'duplicate_request_id' });
      }
      sheet.appendRow(check.row);
      /* Телефон храним как текст, чтобы знак «+» не превращался в формулу/число. */
      var phoneRow = sheet.getLastRow();
      sheet.getRange(phoneRow, 4).setNumberFormat('@').setValue(String(check.row[3]));
      return json_({
        ok: true,
        request_id: check.row[0],
        created_at: check.row[1].toISOString()
      });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return json_({ ok: false, error: 'server_error' });
  }
}

function parseBody_(e) {
  if (!e || !e.postData || !e.postData.contents) return null;
  try {
    return JSON.parse(e.postData.contents);
  } catch (err) {
    return null;
  }
}

function validate_(data) {
  if (!data || typeof data !== 'object') return { error: 'invalid_payload' };

  var requestId = str_(data.request_id);
  if (!requestId) return { error: 'required_request_id' };
  if (requestId.length > MAX_LEN || !REQUEST_RE.test(requestId)) return { error: 'invalid_request_id' };

  var name = str_(data.name);
  if (!name) return { error: 'required_name' };
  if (name.length < 2 || name.length > 60) return { error: 'invalid_name' };

  var phoneRaw = str_(data.phone);
  if (!phoneRaw) return { error: 'required_phone' };
  var phone = normalizePhone_(phoneRaw);
  if (!phone) return { error: 'invalid_phone' };

  var email = str_(data.email);
  if (email) {
    if (email.length > MAX_LEN || !EMAIL_RE.test(email)) return { error: 'invalid_email' };
  }

  var carType = str_(data.car_type);
  if (!carType) return { error: 'required_car_type' };
  if (CAR_TYPES.indexOf(carType) === -1) return { error: 'invalid_car_type' };

  var rimSize = str_(data.rim_size);
  if (!rimSize) return { error: 'required_rim_size' };
  if (RIM_SIZES.indexOf(rimSize) === -1) return { error: 'invalid_rim_size' };

  var slotRaw = str_(data.slot);
  if (!slotRaw) return { error: 'required_slot' };
  var slotDate = parseSlot_(slotRaw);
  if (!slotDate) return { error: 'invalid_slot' };
  if (slotDate.getTime() < Date.now()) return { error: 'slot_in_past' };

  if (data.consent !== true && data.consent !== 'true') return { error: 'required_consent' };

  var utmSource = str_(data.utm_source) || 'direct';
  var utmMedium = str_(data.utm_medium) || 'none';
  var utmCampaign = str_(data.utm_campaign) || 'not_set';
  var utmContent = str_(data.utm_content) || 'not_set';
  var utms = [utmSource, utmMedium, utmCampaign, utmContent];
  for (var i = 0; i < utms.length; i++) {
    if (utms[i].length > MAX_LEN) return { error: 'invalid_utm' };
  }

  var createdAt = new Date();
  var row = [
    requestId,
    createdAt,
    name,
    phone,
    email,
    carType,
    rimSize,
    slotDate,
    utmSource,
    utmMedium,
    utmCampaign,
    utmContent,
    'new'
  ];
  return { row: row };
}

function str_(value) {
  if (value === undefined || value === null) return '';
  return String(value).trim();
}

function normalizePhone_(raw) {
  var digits = String(raw).replace(/\D/g, '');
  if (digits.length === 11 && digits.charAt(0) === '8') digits = '7' + digits.slice(1);
  if (digits.length === 10) digits = '7' + digits;
  if (digits.length === 11 && digits.charAt(0) === '7') return '+' + digits;
  return '';
}

function parseSlot_(raw) {
  var m = SLOT_RE.exec(raw);
  if (!m) return null;
  var year = Number(m[1]), month = Number(m[2]), day = Number(m[3]);
  var hour = Number(m[4]), minute = Number(m[5]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  if (hour < 8 || hour > 21 || minute !== 0) return null;
  var d = new Date(year, month - 1, day, hour, minute, 0);
  if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) return null;
  if (d.getHours() !== hour || d.getMinutes() !== minute) return null;
  return d;
}

function getSheet_() {
  var ss = SpreadsheetApp.openById(SHEET_ID);
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
  }
  return sheet;
}

function requestExists_(sheet, requestId) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;
  var values = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0]).trim() === requestId) return true;
  }
  return false;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
