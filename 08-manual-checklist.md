# Step 8 — Manual Launch Checklist

Everything upstream of logins, publishing, and human posting is built inside `C:\Users\sabuf\etsy-kit`. Complete the manual steps below in order (~40–60 minutes on Day 1).

## 1. PDF Export & Gumroad Launch Checklist (In Order)
- [ ] **1. Re-export the PDF:** Open `product/04-product-print.html` in a browser → **Print → Save as PDF** → overwrite `product/Etsy-Candle-Titles-Tags-Kit.pdf`.
- [ ] **2. Verify pages 6 and 16:** Open the re-exported PDF and confirm:
  - Page 6 shows `.Length` (no backslash) — **NO literal `\.Length`** appears anywhere in the PDF.
  - Page 16 reads `vanilla candle` and `fall candle` cleanly.
- [ ] **3. Commit and push the PDF:** Commit and push the re-exported `product/Etsy-Candle-Titles-Tags-Kit.pdf` to `origin/main` so `origin/main` never holds the broken file.
- [ ] **4. Replace Gumroad attachment:** In Gumroad (`oL9mI17jZqASLF12B763vw==`), delete the old PDF attachment and upload the new `Etsy-Candle-Titles-Tags-Kit.pdf` (don't just add a second file).
- [ ] **5. Paste Gumroad description:** Paste from `listing/05-gumroad.md` and confirm:
  - **Title:** `Etsy Candle Titles & Tags — 20 Formulas, 8 Sets`
  - **Subtitle:** `20 title formulas and 8 tag sets built from ranking listings. Copy, paste, relist.`
  - **Price:** `$14`
  - **Refund Policy Toggle:** ON — fine print says `7-day refund, keep the file`.
- [ ] **6. Update slug:** Change slug from `seegor` to `etsy-candle-titles-tags`. *(Gumroad locks the slug on publish, so it must be changed while the draft is unpublished.)*
- [ ] **7. Upload cover image:** Save the cropped cover to `listing/cover-1280x720.jpg` (1280×720, jpg, under 5MB) and upload it to Gumroad.
- [ ] **8. Connect payout method:** Go to **Settings → Payments** and connect your payout method **before** publishing.
- [ ] **9. Publish:** Publish the product on Gumroad.
- [ ] **10. Mobile QA:** Open `https://akayan1.gumroad.com/l/etsy-candle-titles-tags` on your phone, walk the buy flow to checkout, open the PDF, and confirm the download works.

## 2. Build the Free Checker Form (~10 min)
- [ ] Open Google Forms → create `Free 2-Minute Etsy Candle Listing Checker`.
- [ ] Copy Q1–Q5 and result messages verbatim from `product/06-checker.md`.
- [ ] Link responses to a Google Sheet and paste the scoring formula from `06-checker.md`.
- [ ] Keep the Email field **optional** (so Facebook group admins allow it).
- [ ] Test one dummy submission to confirm the score computes 0–5 cleanly.

## 3. Join Communities (Day 1, ~15 min)
- [ ] Join 10 Facebook groups (`Etsy sellers`, `Etsy SEO`, `candle makers`, `handmade business`). Read pinned rules before posting.
- [ ] Join 2–3 seller Discord servers.
- [ ] Bookmark `r/Etsy`, `r/EtsySellers`, `r/EtsyCommunity`.

## 4. Posting Schedule (Days 2–7)
- **Day 1:** Product PDF live on Gumroad, free Google Form live, 10 groups joined, 1st manual Reddit value post (no cold links).
- **Day 2:** Post 2 (Facebook group free checker) + reply to every comment + send first 20 DMs.
- **Day 3–5:** 1 value comment/post per platform daily + 20 targeted DMs/day to sellers posting "no views."
- **Day 6–7:** Deliver any `$120` custom 20-listing rewrites within 48h. Ask each buyer for a short testimonial and one referral.

## 5. Daily DM Targets & Conversion Guardrails
- **Target:** 20 personalized DMs/day (mention their specific listing title issue in line 1 — never copy-paste blindly).
- **Sequence:** `DM 1` (no views) → `DM 2` (post-checker score + `$14` link) → `DM 3` (`$120` custom upsell, buyers only) → `DM 4` (48h bump, once).
- **Hard cap:** Stop after 1 bump. Do not spam follow-ups.
- **Reddit safety:** Post manually at first; never drop cold Gumroad links in post bodies.

## 6. Optional Later Upgrades
- [ ] If you manually grab 15–20 live Etsy candle titles + URLs later, run `step 1 only, redo` to tie formulas 3–20 directly to live rows.
- [ ] Once first sales land, wire Step 2 (`wrxck/reddit-mcp`) and Step 3 (`antiwork/gumroad-cli`) in `C:\Users\sabuf\agent-stack`.
