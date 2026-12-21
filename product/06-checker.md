# Step 6 — Free Listing Checker (Google Form Spec)

**Purpose:** Free lead magnet to post in Facebook groups, Reddit comments, and DMs. Scores any candle listing **0–5** and points low scorers to the `$14` rebuild kit.

**Form Title:** `Free 2-Minute Etsy Candle Listing Checker`

**Form Intro:** `Paste one listing and answer five quick checks. Scores your title and tags 0-5 in about two minutes.`

---

## Questions (5 Questions, 1 Point Each)

The live form asks Q1–Q5 first, then the listing field, then Email (optional) last so buyers aren't hit with an email prompt before answering.

### Q1 — Front-Loading (0 or 1 pt, column B)
**Prompt:** `Does your exact scent name, season, or main occasion appear in the FIRST 3 words of your title? (Example: "Lavender Soy Candle", "Fall Candle", "Engagement Candle" — NOT "Handmade With Love..." or your shop name.)`
- `Yes — buyer search term is in the first 3 words` → **+1 point**
- `No — my shop name, "Handmade", or filler sits in the first 3 words` → **0 points**

### Q2 — Keyword Repeats (0 or 1 pt, column C)
**Prompt:** `How many times do you repeat the exact same phrase (or stuff "candle" across unrelated words) in your title?`
- `Once` → **+1 point**
- `Two or three times, each inside a different phrase (e.g. "Fall Candle / Mason Jar Candle")` → **+1 point**
- `Four or more times, or repeated as a bare word` → **0 points**

### Q3 — Dead Single-Word Tags (0 or 1 pt, column D)
**Prompt:** `How many of your 13 Etsy tags are single words (like "candle", "soy", "gift", "lavender")?`
- `0 single-word tags — all 13 are multi-word phrases (≤ 20 chars each)` → **+1 point**
- `1 or more single-word tags` → **0 points**

### Q4 — Stale Seasonal Tags (0 or 1 pt, column E)
**Prompt:** `Do you have off-season holiday or seasonal tags left live right now (for example, "christmas candle" in April or "fall candle" in February)?`
- `No — every tag matches the current season or is evergreen` → **+1 point**
- `Yes — at least one off-season holiday/seasonal tag is still live` → **0 points**

### Q5 — Missing Attributes & Size Token (0 or 1 pt, column F)
**Prompt:** `Are all Etsy attribute fields filled (scent family, wax type, wick, vessel, size, burn time, occasion) AND is your size (e.g. "16 oz candle" or "2 oz candle") in your title/tags instead of buried in the description?`
- `Yes — all attributes filled and size is in title/tags` → **+1 point**
- `No — attributes left blank or size only appears in the description` → **0 points**

**Listing field (column G):** `Paste your Etsy listing URL or full title` *(required)*

**Email field (column H, optional):** Mark **optional**, not required, so Facebook groups accept it: `Email (optional — only if you want your 2 specific fixes sent back)`

---

## Scoring Logic (Google Sheets Formula)

Column map: `A` = Timestamp, `B:F` = Q1–Q5, `G` = Listing URL/title, `H` = Email (optional). Put this formula in column `I` (row 2):
```excel
=IF(LEFT(B2,3)="Yes",1,0) + IF(OR(LEFT(C2,4)="Once",LEFT(C2,3)="Two"),1,0) + IF(LEFT(D2,1)="0",1,0) + IF(LEFT(E2,2)="No",1,0) + IF(LEFT(F2,3)="Yes",1,0)
```
Range: **0 to 5**.

---

## Result Messages by Score Band

### 0–2 / 5 — High Suppression Risk
`Your score is [X]/5. Your listing is likely being suppressed in Etsy search. Dead single-word tags, buried scent/size terms, or missing attributes cost you impressions before a buyer ever sees your photos. Fix the first 3 words of your title first, swap every single-word tag for a 2–3 word buyer phrase (≤ 20 chars), and fill every attribute. If you want the exact 20 formulas and 8 character-checked tag sets ready to paste: Etsy Candle Titles & Tags — 20 Formulas, 8 Sets ($14, instant download, 7-day refund, keep the file): https://akayan1.gumroad.com/l/etsy-candle-titles-tags`

### 3–4 / 5 — Leaving Views on the Table
`Your score is [X]/5. You've got the basics right, but 1–2 wasted slots are holding your listing back from cleaner searches (check whichever question you missed above). Most candle sellers gain the fastest lift by putting size ("16 oz candle", "2 oz candle") and exact scent names up front, removing off-season tags, and picking one coherent tag set instead of mixing two. Full rewrite kit with 20 formulas + 8 character-checked tag sets is $14 (instant download, 7-day refund, keep the file): https://akayan1.gumroad.com/l/etsy-candle-titles-tags`

### 5 / 5 — Clean Setup
`Your score is 5/5. Your title, tags, and attributes aren't what's blocking you — focus on your thumbnail photo, first 160 characters of your description (include burn time + "hand poured" + wax type), and testing one new scent or occasion angle. If you want to audit all 20 of your listings fast, reply for the $120 done-for-you 48-hour rewrite.`
