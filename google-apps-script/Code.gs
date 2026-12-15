/**
 * JTown Mall — Google Sheets + Google Drive Backend (Google Apps Script)
 *
 * Cara pakai singkat:
 * 1. Buka Google Sheets baru → Extensions → Apps Script
 * 2. Copy-paste seluruh file ini ke Code.gs → Save
 * 3. Jalankan fungsi `setupInitialConfig()` sekali (pilih dari dropdown → Run)
 *    untuk membuat sheet otomatis dan mengatur kredensial admin di Script Properties.
 * 4. Ubah ADMIN_EMAIL, ADMIN_PASSWORD, dan TOKEN_SECRET di:
 *    Project Settings (ikon gerigi) → Script Properties.
 * 5. Deploy → New deployment → Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 6. Copy URL Web App (.../exec) ke VITE_GOOGLE_SCRIPT_URL di .env & Vercel.
 */

var SHEET_SCHEMAS = {
  events: [
    'id',
    'title',
    'subtitle',
    'date',
    'endDate',
    'badge',
    'gradient',
    'image',
    'detailImage',
    'detailBanner',
    'category',
    'location',
    'fullDescription',
    'terms',
    'createdAt',
  ],
  promotions: ['id', 'title', 'image', 'createdAt'],
  news: ['id', 'title', 'content', 'image', 'date', 'createdAt'],
};

var TOKEN_TTL_MS = 24 * 60 * 60 * 1000; // 24 jam
var DRIVE_FOLDER_NAME = 'JTown_Mall_Uploads';

/**
 * Jalankan fungsi ini SEKALI dari editor Apps Script untuk:
 * - Membuat tab `events`, `promotions`, `news` beserta header kolomnya
 * - Mengisi Script Properties default (ganti password setelahnya di Project Settings)
 */
function setupInitialConfig() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEET_SCHEMAS).forEach(function (name) {
    ensureSheet_(ss, name);
  });

  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('ADMIN_EMAIL')) {
    props.setProperty('ADMIN_EMAIL', 'admin@jtown.com');
  }
  if (!props.getProperty('ADMIN_PASSWORD')) {
    props.setProperty('ADMIN_PASSWORD', 'GantiPasswordKuat123!');
  }
  if (!props.getProperty('TOKEN_SECRET')) {
    props.setProperty('TOKEN_SECRET', Utilities.getUuid() + '-' + Utilities.getUuid());
  }

  Logger.log('Setup selesai! Silakan ubah ADMIN_EMAIL & ADMIN_PASSWORD di Project Settings -> Script Properties.');
}

function doGet(e) {
  try {
    var params = (e && e.parameter) || {};
    var resource = params.resource || 'events';
    var id = params.id;

    if (!SHEET_SCHEMAS[resource]) {
      return jsonResponse_({ ok: false, error: 'Resource tidak dikenal: ' + resource });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var rows = readAllRows_(ss, resource);

    if (id !== undefined && id !== '') {
      var found = null;
      for (var i = 0; i < rows.length; i++) {
        if (String(rows[i].id) === String(id)) {
          found = rows[i];
          break;
        }
      }
      return jsonResponse_({ ok: true, data: found });
    }

    return jsonResponse_({ ok: true, data: rows });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message || String(err) });
  }
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) || '{}';
    var payload = JSON.parse(raw);
    var action = payload.action;

    if (action === 'login') {
      return handleLogin_(payload.email, payload.password);
    }

    if (action === 'verifySession') {
      var session = verifyToken_(payload.token);
      return jsonResponse_({ ok: Boolean(session), session: session });
    }

    // Semua aksi mutasi wajib token admin yang valid
    var adminSession = verifyToken_(payload.token);
    if (!adminSession) {
      return jsonResponse_({ ok: false, error: 'Unauthorized: silakan login ulang.' });
    }

    if (action === 'uploadImage') {
      return handleUploadImage_(payload);
    }

    var resource = payload.resource;
    if (!SHEET_SCHEMAS[resource]) {
      return jsonResponse_({ ok: false, error: 'Resource tidak dikenal: ' + resource });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (action === 'save') {
      var saved = saveRow_(ss, resource, payload.data || {});
      return jsonResponse_({ ok: true, data: saved });
    }

    if (action === 'delete') {
      deleteRow_(ss, resource, payload.id);
      return jsonResponse_({ ok: true });
    }

    if (action === 'migrate') {
      var items = Array.isArray(payload.items) ? payload.items : [];
      var existing = readAllRows_(ss, resource);
      if (existing.length === 0) {
        items.forEach(function (item) {
          saveRow_(ss, resource, item);
        });
      }
      return jsonResponse_({ ok: true, data: readAllRows_(ss, resource) });
    }

    return jsonResponse_({ ok: false, error: 'Action tidak dikenal: ' + action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message || String(err) });
  }
}

/* =========================================================
   Auth Helpers (Signed HMAC Token)
   ========================================================= */
function handleLogin_(email, password) {
  var props = PropertiesService.getScriptProperties();
  var expectedEmail = (props.getProperty('ADMIN_EMAIL') || '').trim().toLowerCase();
  var expectedPass = props.getProperty('ADMIN_PASSWORD') || '';

  if (!expectedEmail || !expectedPass) {
    return jsonResponse_({
      ok: false,
      error: 'Kredensial admin belum diatur. Jalankan setupInitialConfig() di Apps Script.',
    });
  }

  if (
    String(email || '').trim().toLowerCase() !== expectedEmail ||
    String(password || '') !== expectedPass
  ) {
    return jsonResponse_({ ok: false, error: 'Email atau kata sandi salah.' });
  }

  var token = createToken_(expectedEmail);
  return jsonResponse_({
    ok: true,
    data: {
      token: token,
      user: { email: expectedEmail },
      expiresAt: Date.now() + TOKEN_TTL_MS,
    },
  });
}

function getSecret_() {
  var props = PropertiesService.getScriptProperties();
  var secret = props.getProperty('TOKEN_SECRET');
  if (!secret) {
    secret = Utilities.getUuid() + '-' + Utilities.getUuid();
    props.setProperty('TOKEN_SECRET', secret);
  }
  return secret;
}

function createToken_(email) {
  var body = JSON.stringify({
    email: email,
    exp: Date.now() + TOKEN_TTL_MS,
  });
  var encoded = Utilities.base64EncodeWebSafe(body);
  var sigBytes = Utilities.computeHmacSha256Signature(encoded, getSecret_());
  var sig = Utilities.base64EncodeWebSafe(sigBytes);
  return encoded + '.' + sig;
}

function verifyToken_(token) {
  if (!token || typeof token !== 'string') return null;
  var parts = token.split('.');
  if (parts.length !== 2) return null;

  var encoded = parts[0];
  var sig = parts[1];
  var expectedBytes = Utilities.computeHmacSha256Signature(encoded, getSecret_());
  var expectedSig = Utilities.base64EncodeWebSafe(expectedBytes);
  if (sig !== expectedSig) return null;

  try {
    var decoded = Utilities.newBlob(Utilities.base64DecodeWebSafe(encoded)).getDataAsString();
    var parsed = JSON.parse(decoded);
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return { email: parsed.email, exp: parsed.exp };
  } catch (err) {
    return null;
  }
}

/* =========================================================
   Google Drive Image Upload
   ========================================================= */
function handleUploadImage_(payload) {
  var base64 = payload.base64;
  var mimeType = payload.mimeType || 'image/jpeg';
  var fileName = payload.fileName || 'upload-' + Date.now() + '.jpg';
  var folderName = payload.folder || 'general';

  if (!base64) {
    return jsonResponse_({ ok: false, error: 'Data gambar kosong.' });
  }

  var rootFolder = getOrCreateFolder_(DriveApp.getRootFolder(), DRIVE_FOLDER_NAME);
  var targetFolder = getOrCreateFolder_(rootFolder, folderName);

  var bytes = Utilities.base64Decode(base64);
  var blob = Utilities.newBlob(bytes, mimeType, fileName);
  var file = targetFolder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  var fileId = file.getId();
  var publicUrl = 'https://drive.google.com/thumbnail?id=' + fileId + '&sz=w1600';

  return jsonResponse_({
    ok: true,
    data: { id: fileId, url: publicUrl },
  });
}

function getOrCreateFolder_(parent, name) {
  var iter = parent.getFoldersByName(name);
  if (iter.hasNext()) return iter.next();
  return parent.createFolder(name);
}

/* =========================================================
   Spreadsheet CRUD Helpers
   ========================================================= */
function ensureSheet_(ss, name) {
  var sheet = ss.getSheetByName(name);
  var headers = SHEET_SCHEMAS[name];
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
    return sheet;
  }
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function readAllRows_(ss, resource) {
  var sheet = ensureSheet_(ss, resource);
  var lastRow = sheet.getLastRow();
  var headers = SHEET_SCHEMAS[resource];
  if (lastRow < 2) return [];

  var values = sheet.getRange(2, 1, lastRow - 1, headers.length).getValues();
  var items = [];

  for (var r = 0; r < values.length; r++) {
    var row = values[r];
    // Lewati baris yang benar-benar kosong
    var hasAny = row.some(function (cell) {
      return cell !== '' && cell !== null && cell !== undefined;
    });
    if (!hasAny) continue;

    var obj = {};
    for (var c = 0; c < headers.length; c++) {
      var key = headers[c];
      var val = row[c];

      if (key === 'id' && val !== '') {
        obj[key] = isNaN(Number(val)) ? String(val) : Number(val);
      } else if (key === 'terms') {
        obj[key] = parseTermsCell_(val);
      } else if (key === 'endDate' && val instanceof Date) {
        obj[key] = Utilities.formatDate(val, Session.getScriptTimeZone(), 'yyyy-MM-dd');
      } else if (val instanceof Date) {
        obj[key] = val.toISOString();
      } else {
        obj[key] = val === null || val === undefined ? '' : val;
      }
    }
    items.push(obj);
  }

  return items;
}

function saveRow_(ss, resource, data) {
  var sheet = ensureSheet_(ss, resource);
  var headers = SHEET_SCHEMAS[resource];
  var existingRows = readAllRows_(ss, resource);

  var isUpdate = data.id !== undefined && data.id !== null && data.id !== '';
  var targetRowIndex = -1;

  if (isUpdate) {
    for (var i = 0; i < existingRows.length; i++) {
      if (String(existingRows[i].id) === String(data.id)) {
        targetRowIndex = i + 2; // +1 header, +1 1-based index
        break;
      }
    }
  }

  var record = {};
  if (targetRowIndex === -1) {
    // Generate ID numerik berikutnya
    var maxId = 0;
    existingRows.forEach(function (item) {
      var num = Number(item.id);
      if (!isNaN(num) && num > maxId) maxId = num;
    });
    record.id = isUpdate && !isNaN(Number(data.id)) ? Number(data.id) : maxId + 1;
    record.createdAt = data.createdAt || new Date().toISOString();
  } else {
    record.id = existingRows[targetRowIndex - 2].id;
    record.createdAt = existingRows[targetRowIndex - 2].createdAt || new Date().toISOString();
  }

  headers.forEach(function (key) {
    if (key === 'id' || key === 'createdAt') return;
    if (key === 'terms') {
      record[key] = Array.isArray(data.terms) ? data.terms : parseTermsCell_(data.terms);
    } else if (data[key] !== undefined) {
      record[key] = data[key];
    } else if (targetRowIndex !== -1) {
      record[key] = existingRows[targetRowIndex - 2][key] || '';
    } else {
      record[key] = '';
    }
  });

  var rowValues = headers.map(function (key) {
    if (key === 'terms') {
      return JSON.stringify(record.terms || []);
    }
    return record[key] !== undefined && record[key] !== null ? record[key] : '';
  });

  if (targetRowIndex === -1) {
    sheet.appendRow(rowValues);
  } else {
    sheet.getRange(targetRowIndex, 1, 1, headers.length).setValues([rowValues]);
  }

  return record;
}

function deleteRow_(ss, resource, id) {
  var sheet = ensureSheet_(ss, resource);
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  var idCol = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (var i = idCol.length - 1; i >= 0; i--) {
    if (String(idCol[i][0]) === String(id)) {
      sheet.deleteRow(i + 2);
      return;
    }
  }
}

function parseTermsCell_(val) {
  if (Array.isArray(val)) return val;
  if (!val || typeof val !== 'string') return [];
  var trimmed = val.trim();
  if (!trimmed) return [];
  if (trimmed.charAt(0) === '[') {
    try {
      var parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) return parsed;
    } catch (e) {
      // Fallback ke pemisah baris/pipa
    }
  }
  return trimmed
    .split(/\r?\n|\|/)
    .map(function (s) {
      return s.trim();
    })
    .filter(Boolean);
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
