/**
 * Google Apps Script — Free 2-Minute Etsy Candle Listing Checker Auto-Responder
 *
 * Attach to: Free 2-Minute Etsy Candle Listing Checker — Scoring Sheet
 * Sheet ID:  1AKctWSM-QiUPsJMsizf1VwmFckgoUDvqJlUNkB581HA
 * Form ID:   1z9y7PaAwQvMRI76XnlIw8s3tDvAjYrOW5XgwYZz1yGs
 *
 * Column map (matches the live Google Form order):
 *   A = Timestamp
 *   B = Q1 — Front-Loading
 *   C = Q2 — Keyword Repeats
 *   D = Q3 — Dead Single-Word Tags
 *   E = Q4 — Stale Seasonal Tags
 *   F = Q5 — Missing Attributes & Size Token
 *   G = Listing URL / full title (optional)
 *   H = Email (optional)
 *   I = Score (0-5)          [written by this script]
 *   J = Result Band Message  [written by this script]
 *   K = Email Sent?          [written by this script]
 */

const GUMROAD_URL = "https://akayan1.gumroad.com/l/etsy-candle-titles-tags";
const OWNER_NOTIFY_EMAIL = ""; // Optional: put your own Gmail here to get pinged on every submission

function computeScore(q1, q2, q3, q4, q5) {
  const s = (v) => String(v || "").trim();
  const missed = [];
  let score = 0;

  if (s(q1).slice(0, 3) === "Yes") {
    score += 1;
  } else {
    missed.push("Q1: Put your exact scent, season, or occasion in the first 3 words.");
  }

  if (s(q2).slice(0, 4) === "Once" || s(q2).slice(0, 3) === "Two") {
    score += 1;
  } else {
    missed.push("Q2: Cut repeated phrases or bare 'candle' stuffing.");
  }

  if (s(q3).slice(0, 1) === "0") {
    score += 1;
  } else {
    missed.push("Q3: Replace single-word tags with 2-3 word buyer phrases (20 chars or fewer).");
  }

  if (s(q4).slice(0, 2) === "No") {
    score += 1;
  } else {
    missed.push("Q4: Remove off-season holiday or seasonal tags.");
  }

  if (s(q5).slice(0, 3) === "Yes") {
    score += 1;
  } else {
    missed.push("Q5: Fill every attribute field and put your size (e.g. 16 oz candle) in title/tags.");
  }

  return { score, missed };
}

function getBandMessage(score) {
  if (score <= 2) {
    return (
      `Your score is ${score}/5. Your listing is likely being suppressed in Etsy search. ` +
      `Dead single-word tags, buried scent/size terms, or missing attributes cost you impressions before a buyer ever sees your photos. ` +
      `Fix the first 3 words of your title first, swap every single-word tag for a 2–3 word buyer phrase (≤ 20 chars), and fill every attribute. ` +
      `If you want the exact 20 formulas and 8 character-checked tag sets ready to paste: ` +
      `Etsy Candle Titles & Tags — 20 Formulas, 8 Sets ($14, instant download, 7-day refund, keep the file): ${GUMROAD_URL}`
    );
  }
  if (score <= 4) {
    return (
      `Your score is ${score}/5. You've got the basics right, but 1–2 wasted slots are holding your listing back from cleaner searches (check whichever question you missed above). ` +
      `Most candle sellers gain the fastest lift by putting size ("16 oz candle", "2 oz candle") and exact scent names up front, removing off-season tags, and picking one coherent tag set instead of mixing two. ` +
      `Full rewrite kit with 20 formulas + 8 character-checked tag sets is $14 (instant download, 7-day refund, keep the file): ${GUMROAD_URL}`
    );
  }
  // 5/5 intentionally carries NO $14 pitch
  return (
    `Your score is 5/5. Your title, tags, and attributes aren't what's blocking you — focus on your thumbnail photo, ` +
    `first 160 characters of your description (include burn time + "hand poured" + wax type), and testing one new scent or occasion angle. ` +
    `If you want to audit all 20 of your listings fast, reply for the $120 done-for-you 48-hour rewrite.`
  );
}

function onFormSubmit(e) {
  if (!e || !e.range) return;

  const sheet = e.range.getSheet();
  const row = e.range.getRow();
  const vals = sheet.getRange(row, 1, 1, 11).getValues()[0];

  const [, q1, q2, q3, q4, q5, listing, email, , , sentFlag] = vals;
  if (sentFlag === "SENT") return; // prevent duplicate sends on re-run

  const { score, missed } = computeScore(q1, q2, q3, q4, q5);
  const message = getBandMessage(score);

  sheet.getRange(row, 9).setValue(score);   // Column I
  sheet.getRange(row, 10).setValue(message); // Column J

  const cleanEmail = String(email || "").trim();
  const listingLine = String(listing || "").trim() || "(not provided)";

  if (cleanEmail && cleanEmail.includes("@")) {
    const missedBlock = missed.length
      ? "\nChecks to fix first:\n- " + missed.join("\n- ") + "\n"
      : "";
    const body =
      `Hi,\n\n` +
      `Here is your Etsy candle listing check result:\n\n` +
      `Listing: ${listingLine}\n` +
      `Score: ${score}/5\n` +
      `${missedBlock}\n` +
      `${message}\n\n` +
      `Simply reply to this email if you have a question about your listing.`;

    MailApp.sendEmail({
      to: cleanEmail,
      subject: `Your Etsy Candle Listing Score: ${score}/5`,
      body: body,
    });
    sheet.getRange(row, 11).setValue("SENT"); // Column K
  } else {
    sheet.getRange(row, 11).setValue("NO_EMAIL");
  }

  if (OWNER_NOTIFY_EMAIL && OWNER_NOTIFY_EMAIL.includes("@")) {
    MailApp.sendEmail({
      to: OWNER_NOTIFY_EMAIL,
      subject: `New Checker Lead (${score}/5)`,
      body: `Listing: ${listingLine}\nScore: ${score}/5\nEmail: ${cleanEmail || "(none)"}\nSheet row: ${row}`,
    });
  }
}

/**
 * Local/manual dry-run test — run from the Apps Script editor (does NOT send email).
 */
function testScoringLogic() {
  const allBest = computeScore(
    "Yes — buyer search term is in the first 3 words",
    "Once",
    "0 single-word tags — all 13 are multi-word phrases (≤ 20 chars each)",
    "No — every tag matches the current season or is evergreen",
    "Yes — all attributes filled and size is in title/tags"
  );
  const stuffed = computeScore(
    "Yes — buyer search term is in the first 3 words",
    "Four or more times, or repeated as a bare word",
    "0 single-word tags — all 13 are multi-word phrases (≤ 20 chars each)",
    "No — every tag matches the current season or is evergreen",
    "Yes — all attributes filled and size is in title/tags"
  );
  const low = computeScore("No", "Four or more", "1 or more", "Yes", "No");

  Logger.log("allBest score=%s | has$14=%s", allBest.score, getBandMessage(allBest.score).includes("$14"));
  Logger.log("stuffed score=%s | hasLink=%s", stuffed.score, getBandMessage(stuffed.score).includes(GUMROAD_URL));
  Logger.log("low score=%s | hasLink=%s", low.score, getBandMessage(low.score).includes(GUMROAD_URL));
}
