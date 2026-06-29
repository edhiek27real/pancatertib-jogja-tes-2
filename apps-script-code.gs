function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Logging untuk debug
    Logger.log('Data received: ' + JSON.stringify(data));
    
    sheet.appendRow([
      new Date(),
      data.tanggal,
      data.khk,
      data.duta,
      data.tipe,
      data.target,
      data.status,
      data.catatan
    ]);
    
    var response = ContentService.createTextOutput(JSON.stringify({"status":"success"}))
      .setMimeType(ContentService.MimeType.JSON);
    
    // Set CORS headers
    response.setHeader("Access-Control-Allow-Origin", "*");
    response.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type");
    
    return response;
  } catch(error) {
    Logger.log('Error: ' + error);
    var errorResponse = ContentService.createTextOutput(JSON.stringify({"status":"error", "message": error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
    
    errorResponse.setHeader("Access-Control-Allow-Origin", "*");
    errorResponse.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
    errorResponse.setHeader("Access-Control-Allow-Headers", "Content-Type");
    
    return errorResponse;
  }
}

function doOptions(e) {
  var output = ContentService.createTextOutput();
  output.setHeader("Access-Control-Allow-Origin", "*");
  output.setHeader("Access-Control-Allow-Methods", "POST, GET, OPTIONS");
  output.setHeader("Access-Control-Allow-Headers", "Content-Type");
  return output;
}
