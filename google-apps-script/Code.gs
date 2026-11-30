function doGet(e) {
  var sheet = getSheet_();
  var rows = sheet.getDataRange().getValues();
  var records = rows.length > 1 ? rows.slice(1).map(function(r) { return { school:r[0], area:r[1], grades:r[2], phone:r[3], other:r[4], ask:r[5], status:r[6], date:r[7], notes:r[8] }; }) : [];
  var payload = JSON.stringify({ records: records });
  var callback = e && e.parameter && e.parameter.callback;
  return ContentService.createTextOutput(callback ? callback + '(' + payload + ');' : payload).setMimeType(callback ? ContentService.MimeType.JAVASCRIPT : ContentService.MimeType.JSON);
}
function doPost(e) {
  var body = JSON.parse(e.postData.contents || '{}');
  var sheet = getSheet_();
  if (body.action === 'save' && Array.isArray(body.records)) {
    var rows = [['School','Area','Grades','Primary Phone','Other Phones','Ask For','Status','Next Follow-up','Call Notes']];
    body.records.forEach(function(r) { rows.push([r.school||'',r.area||'',r.grades||'',r.phone||'',r.other||'',r.ask||'',r.status||'Not contacted',r.date||'',r.notes||'']); });
    sheet.clearContents();
    sheet.getRange(1,1,rows.length,rows[0].length).setValues(rows);
    sheet.setFrozenRows(1);
  }
  return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
}
function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName('Outreach');
  if (!sheet) { sheet = ss.insertSheet('Outreach'); }
  if (sheet.getLastRow() === 0) sheet.appendRow(['School','Area','Grades','Primary Phone','Other Phones','Ask For','Status','Next Follow-up','Call Notes']);
  return sheet;
}