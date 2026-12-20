/**
 * Google Apps Script — Free Daily Gmail Outreach + 48h Follow-Up (Max 25/day)
 *
 * Attach to the same Scoring Sheet:
 *   Sheet ID: 1AKctWSM-QiUPsJMsizf1VwmFckgoUDvqJlUNkB581HA
 *   Tab name: Outreach
 *
 * Columns (row 1 = headers):
 *   A = Email
 *   B = Shop / Name
 *   C = Listing Title
 *   D = First Word Issue (e.g. "Handmade", "Cozy", shop name)
 *   E = Status            (blank = queued, SENT, FOLLOWED_UP, REPLIED, SKIP)
 *   F = Sent At           (timestamp written by script)
 *   G = Follow-Up Sent At (timestamp written by script)
 *   H = Notes
 *
 * Triggers to add (optional — or run manually from editor):
 *   - sendDailyOutreach     (Time-driven → Day timer → once per day)
 *   - send48hFollowUps      (Time-driven → Day timer → once per day)
 */

const OUTREACH_TAB = "Outreach";
const DAILY_SEND_CAP = 25;
const FOLLOW_UP_HOURS = 48;
const CHECKER_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSelj2xt9CQhnHMdKxFK7EHEgHxemtcEn_rimHqtAlBZ0svA0g/viewform";
const CHECKER_WEB_URL =
  "https://akayanofficial-ctrl.github.io/etsy-kit/checker/";
const GUMROAD_PRODUCT_URL =
  "https://akayan1.gumroad.com/l/etsy-candle-titles-tags";

function buildEmail1(shopName, listingTitle, firstWord) {
  const greeting = shopName ? `Hi ${shopName},` : "Hi,";
  const subject = listingTitle
    ? `Quick title fix for "${listingTitle.slice(0, 48)}"`
    : "Quick Etsy candle title fix";
  const body =
    `${greeting}\n\n` +
    `Took a quick look at your candle listing` +
    (listingTitle ? ` ("${listingTitle}")` : "") +
    `.\n\n` +
    (firstWord
      ? `It opens with "${firstWord}", which pushes your actual scent past word 3 — the part Etsy search weighs hardest. Moving the scent/occasion to the front and putting your oz size in both title and tags usually helps fastest.\n\n`
      : `Moving the exact scent or occasion into the first 3 words and putting your oz size in both the title and tags usually gives the fastest lift in Etsy search.\n\n`) +
    `I put together a free 2-minute checker (5 questions, no signup needed):\n` +
    `${CHECKER_WEB_URL}\n\n` +
    `Or if you want your 0–5 score and exact fixes emailed automatically:\n` +
    `${CHECKER_FORM_URL}\n\n` +
    `No pressure at all — just reply if you want me to look at one listing.`;
  return { subject, body };
}

function buildFollowUp(shopName, listingTitle) {
  const greeting = shopName ? `Hi ${shopName},` : "Hi,";
  const subject = listingTitle
    ? `Re: Quick title fix for "${listingTitle.slice(0, 48)}"`
    : "Re: Quick Etsy candle title fix";
  const body =
    `${greeting}\n\n` +
    `Quick bump in case this got buried. Happy to score one of your candle listings free so you can see the exact title/tag fixes.\n\n` +
    `If you ever want the full copy-paste kit (20 title formulas + 8 character-checked tag sets, $14, 7-day refund, keep the file): ${GUMROAD_PRODUCT_URL}\n\n` +
    `No rush either way — I won't follow up again.`;
  return { subject, body };
}

function sendDailyOutreach() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(OUTREACH_TAB);
  if (!sheet) throw new Error(`Tab "${OUTREACH_TAB}" not found.`);

  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  const data = sheet.getRange(2, 1, lastRow - 1, 8).getValues();
  let sent = 0;

  for (let i = 0; i < data.length && sent < DAILY_SEND_CAP; i++) {
    const [email, shopName, listingTitle, firstWord, status] = data[i];
    const cleanEmail = String(email || "").trim();
    const cleanStatus = String(status || "").trim().toUpperCase();
    if (!cleanEmail || !cleanEmail.includes("@")) continue;
    if (cleanStatus !== "") continue;

    const { subject, body } = buildEmail1(
      String(shopName || "").trim(),
      String(listingTitle || "").trim(),
      String(firstWord || "").trim()
    );
    MailApp.sendEmail({ to: cleanEmail, subject, body });

    const row = i + 2;
    sheet.getRange(row, 5).setValue("SENT");
    sheet.getRange(row, 6).setValue(new Date());
    sent += 1;
  }

  Logger.log("sendDailyOutreach sent=%s", sent);
}

function send48hFollowUps() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(OUTREACH_TAB);
  if (!sheet) throw new Error(`Tab "${OUTREACH_TAB}" not found.`);

  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return;

  const now = Date.now();
  const minAgeMs = FOLLOW_UP_HOURS * 60 * 60 * 1000;
  const data = sheet.getRange(2, 1, lastRow - 1, 8).getValues();
  let sent = 0;

  for (let i = 0; i < data.length && sent < DAILY_SEND_CAP; i++) {
    const [email, shopName, listingTitle, , status, sentAt] = data[i];
    const cleanEmail = String(email || "").trim();
    const cleanStatus = String(status || "").trim().toUpperCase();
    if (!cleanEmail || !cleanEmail.includes("@")) continue;
    if (cleanStatus !== "SENT") continue; // hard cap: never follow up twice
    if (!(sentAt instanceof Date) || now - sentAt.getTime() < minAgeMs) continue;

    const { subject, body } = buildFollowUp(
      String(shopName || "").trim(),
      String(listingTitle || "").trim()
    );
    MailApp.sendEmail({ to: cleanEmail, subject, body });

    const row = i + 2;
    sheet.getRange(row, 5).setValue("FOLLOWED_UP");
    sheet.getRange(row, 7).setValue(new Date());
    sent += 1;
  }

  Logger.log("send48hFollowUps sent=%s", sent);
}
