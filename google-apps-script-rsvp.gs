/**
 * Google Apps Script — Nhận xác nhận tham dự (RSVP) & Sổ lưu bút cho Thiệp cưới Thịnh & Hương
 *
 * HƯỚNG DẪN CÀI ĐẶT (30 giây):
 * 1. Mở Google Sheets mới -> đặt tên "Thiệp cưới Thịnh & Hương - RSVP"
 * 2. Vào menu: Tiện ích mở rộng (Extensions) -> Apps Script
 * 3. Xóa code mặc định, dán toàn bộ code này vào và bấm Lưu (Ctrl + S)
 * 4. Bấm "Triển khai" (Deploy) -> "Tạo bản triển khai mới" (New deployment)
 *    - Chọn loại: Ứng dụng web (Web app)
 *    - Thực thi với tư cách: Tôi (Me)
 *    - Người có quyền truy cập: Bất kỳ ai (Anyone)
 * 5. Bấm "Triển khai" -> cấp quyền -> Copy đường dẫn Web app URL (dạng https://script.google.com/macros/s/.../exec)
 * 6. Dán URL đó vào biến môi trường RSVP_WEBHOOK_URL trên Vercel!
 */

const SHEET_NAME = "RSVP";
const HEADERS = [
  "Thời gian",
  "Họ và tên",
  "Tham dự",
  "Số khách",
  "Khách của",
  "Số điện thoại",
  "Lời chúc",
];

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#16213E").setFontColor("#FBF9F5");
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, HEADERS.length, 160);
    sheet.setColumnWidth(7, 360);
  }
  return sheet;
}

/**
 * POST: Nhận bản ghi RSVP từ /api/rsvp của website
 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();
    const now = Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm");
    const attendingText = data.attending === "yes" ? "Tham dự" : "Không tham dự";

    sheet.appendRow([
      now,
      data.name || "",
      attendingText,
      data.guests || 0,
      data.side || "",
      data.phone ? "'" + data.phone : "",
      data.message || "",
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * GET: Trả về danh sách lời chúc mới nhất cho Sổ lưu bút trên website
 */
function doGet() {
  try {
    const sheet = getOrCreateSheet();
    const rows = sheet.getDataRange().getValues();
    const wishes = [];

    for (let i = rows.length - 1; i >= 1; i--) {
      const row = rows[i];
      const message = String(row[6] || "").trim();
      if (!message) continue;
      wishes.push({
        date: String(row[0] || "").split(" ")[0],
        name: String(row[1] || ""),
        side: String(row[4] || ""),
        message: message,
      });
      if (wishes.length >= 50) break;
    }

    return ContentService.createTextOutput(JSON.stringify({ ok: true, wishes })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, wishes: [], error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}
