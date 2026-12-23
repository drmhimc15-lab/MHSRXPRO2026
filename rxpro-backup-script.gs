// Google Apps Script: MHS RxPro cloud backup
const SECRET = 'এখানে-নিজের-গোপন-পাসওয়ার্ড'; // change this; type the same in the app's API key box
const FILE = 'mhs-rxpro-backup.json';

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function file() { const it = DriveApp.getFilesByName(FILE); return it.hasNext() ? it.next() : null; }

function doPost(e) {
  if (e.parameter.key !== SECRET) return out({ error: 'wrong key' });
  const data = e.postData.contents;
  if (!Array.isArray(JSON.parse(data).drugs)) return out({ error: 'not an RxPro backup' });
  const f = file();
  if (f) f.setContent(data); else DriveApp.createFile(FILE, data, 'application/json');
  return out({ ok: true });
}

function doGet(e) {
  if (e.parameter.key !== SECRET) return out({ error: 'wrong key' });
  const f = file();
  return f ? ContentService.createTextOutput(f.getBlob().getDataAsString()).setMimeType(ContentService.MimeType.JSON) : out({ error: 'no backup yet' });
}
