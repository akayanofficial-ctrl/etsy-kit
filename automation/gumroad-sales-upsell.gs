/**
 * Google Apps Script — Gumroad Sale Webhook (Ping) → Sales Log + $120 Upsell
 *
 * Attach to the same Scoring Sheet:
 *   Sheet ID: 1AKctWSM-QiUPsJMsizf1VwmFckgoUDvqJlUNkB581HA
 *   Tab name: Sales (created with headers automatically if it does not exist)
 *
 * Columns (row 1 = headers):
 *   A = Sale Date
 *   B = Buyer Email
 *   C = Buyer Name
 *   D = Product
 *   E = Price ($)
 *   F = Order ID
 *   G = Upsell Email Sent?   (blank = queued, SENT, SKIP)
 *   H = Upsell Sent At
 *   I = Notes
 *
 * Setup (2 min):
 *   1. In Apps Script: "+" next to Files → Script → name it "sales" → paste this code → Save.
 *   2. Click Deploy → New deployment → Web app:
 *        - Execute as: Me
 *        - Who has access: Anyone
 *      Copy the Web app URL.
 *   3. In Gumroad → Settings → Advanced → Ping: paste that Web app URL → Save.
 *   4. Add a daily Time-driven trigger for `sendPendingUpsells` (runs 24h after each sale).
 *
 * Verify before going live:
 *   - Run `sendTestUpsell` from the editor: emails you the exact upsell buyers receive.
 *   - Click "Send test ping to URL" in Gumroad: logs a row marked SKIP and emails you a
 *     [TEST] sale alert. Test pings never email a buyer.
 *
 * If the handler fails (for example the Sheet is unavailable), it throws so Gumroad sees a
 * 5xx and retries the ping; the Order ID check above ignores the repeats.
 */

const SALES_TAB = "Sales";
const SELLER_NOTIFY_EMAIL = "akayanofficial@gmail.com";
const UPSELL_DELAY_HOURS = 24;
const SALES_HEADERS = [
  "Sale Date",
  "Buyer Email",
  "Buyer Name",
  "Product",
  "Price ($)",
  "Order ID",
  "Upsell Email Sent?",
  "Upsell Sent At",
  "Notes",
];

function doPost(e) {
  const p = (e && e.parameter) ? e.parameter : {};
  const email = String(p.email || "").trim();
  const fullName = String(p.full_name || p.purchaser_name || "").trim();
  const product = String(p.product_name || "Etsy Candle Titles & Tags — 20 Formulas, 8 Sets").trim();
  const priceCents = Number(p.price || 0);
  const priceUsd = priceCents ? (priceCents / 100).toFixed(2) : "";
  const saleId = String(p.sale_id || p.order_number || "").trim();
  // Gumroad sets test=true on its "Send test ping" button and on purchases of your own product.
  const isTest = String(p.test || "").toLowerCase() === "true";

  const sheet = getSalesSheet();

  // Deduplicate by Order ID: Gumroad can deliver the same ping more than once.
  if (saleId && isAlreadyLogged(sheet, saleId)) {
    return ContentService.createTextOutput("duplicate_ignored");
  }

  sheet.appendRow([
    new Date(),
    email,
    fullName,
    product,
    priceUsd,
    saleId,
    isTest ? "SKIP" : "",
    "",
    isTest ? "Test ping — no upsell sent" : "",
  ]);

  if (SELLER_NOTIFY_EMAIL) {
    MailApp.sendEmail({
      to: SELLER_NOTIFY_EMAIL,
      subject: `${isTest ? "[TEST] " : ""}New Sale ($${priceUsd || "?"}) — ${product}`,
      body:
        `Buyer: ${fullName || "(no name)"}\n` +
        `Email: ${email || "(none)"}\n` +
        `Order ID: ${saleId}\n` +
        `Price: $${priceUsd}\n\n` +
        (isTest
          ? "Test ping — logged for checking, no upsell will be sent."
          : `$120 upsell email is queued to send in ${UPSELL_DELAY_HOURS}h.`),
    });
  }

  return ContentService.createTextOutput("ok");
}

function getSalesSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SALES_TAB);
  if (!sheet) sheet = ss.insertSheet(SALES_TAB);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(SALES_HEADERS);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function isAlreadyLogged(sheet, saleId) {
  if (sheet.getLastRow() < 2) return false;
  const ids = sheet.getRange(2, 6, sheet.getLastRow() - 1, 1).getValues().flat().map(String);
  return ids.includes(saleId);
}

function buildUpsellEmail(buyerName) {
  const greeting = buyerName ? `Hi ${buyerName},` : "Hi,";
  return {
    subject: "Want me to rewrite all 20 candle listings for you?",
    body:
      `${greeting}\n\n` +
      `Thanks for grabbing the candle kit. If you don't want to spend an afternoon doing the edits yourself, ` +
      `I'll rewrite all 20 of your listings for you — titles, all 13 character-checked tags each, description first 160 chars, and attribute checklist. ` +
      `$120 flat, delivered in 48 hours.\n\n` +
      `No pressure either way, just reply if you want a slot.`,
  };
}

function sendPendingUpsells() {
  const sheet = getSalesSheet();
  if (sheet.getLastRow() < 2) return;

  const now = Date.now();
  const minAgeMs = UPSELL_DELAY_HOURS * 60 * 60 * 1000;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 9).getValues();
  let sent = 0;

  for (let i = 0; i < rows.length; i++) {
    const [saleDate, email, buyerName, , , , status] = rows[i];
    const cleanEmail = String(email || "").trim();
    const cleanStatus = String(status || "").trim().toUpperCase();
    if (!cleanEmail || !cleanEmail.includes("@")) continue;
    if (cleanStatus !== "") continue; // only send once
    if (!(saleDate instanceof Date) || now - saleDate.getTime() < minAgeMs) continue;

    const { subject, body } = buildUpsellEmail(String(buyerName || "").trim());
    MailApp.sendEmail({ to: cleanEmail, subject, body });

    const rowNum = i + 2;
    sheet.getRange(rowNum, 7).setValue("SENT");
    sheet.getRange(rowNum, 8).setValue(new Date());
    sent += 1;
  }

  Logger.log("sendPendingUpsells sent=%s", sent);
}

/**
 * Emails the $120 upsell to YOU so you can see exactly what buyers receive.
 * Run from the Apps Script editor; does not touch the Sales tab.
 */
function sendTestUpsell() {
  const { subject, body } = buildUpsellEmail("");
  MailApp.sendEmail({ to: SELLER_NOTIFY_EMAIL, subject: `[TEST] ${subject}`, body });
}
