# Step 8 — Manual Launch Checklist

Everything upstream of logins, publishing, and human posting is built inside `C:\Users\sabuf\etsy-kit`. Complete the manual steps below in order (~40–60 minutes on Day 1).

## 1. Export the PDF (~5 min)
- [ ] Open `C:\Users\sabuf\etsy-kit\product\04-product.md` in Google Docs, Word, or Notion.
- [ ] Check formatting: clean page breaks before sections 2, 3, 4, 5, and 6.
- [ ] Export as `Etsy-Candle-Title-Tag-Rebuild-Kit.pdf`.
- [ ] Spot-check 5 tags and confirm the two required rules (size tokens + no merging tag sets) look crisp on the page.

## 2. Publish on Gumroad (~10 min)
- [ ] Log into Gumroad (use your dedicated `.agent-profile` browser if wiring CLI later).
- [ ] Create a new **Digital Product**:
  - **Title:** `Etsy Title & Tag Rebuild Kit — Candles`
  - **Subtitle:** `20 title formulas and 8 verified tag sets built for candle shops. Copy, paste, relist.`
  - **Price:** `$14`
  - **Refund Policy Toggle:** ON — match description copy (`instant download, 48-hour refund, keep the file`).
  - **Description:** Paste from `listing/05-gumroad.md`.
- [ ] Upload `Etsy-Candle-Title-Tag-Rebuild-Kit.pdf`.
- [ ] Add a clean cover image (Canva free tier, 1280×720).
- [ ] Publish and test-open the live Gumroad URL in an incognito window.

## 3. Build the Free Checker Form (~10 min)
- [ ] Open Google Forms → create `Free 2-Minute Etsy Candle Listing Checker`.
- [ ] Copy Q1–Q5 and result messages verbatim from `product/06-checker.md`.
- [ ] Link responses to a Google Sheet and paste the scoring formula from `06-checker.md`.
- [ ] Keep the Email field **optional** (so Facebook group admins allow it).
- [ ] Test one dummy submission to confirm the score computes 0–5 cleanly.

## 4. Join Communities (Day 1, ~15 min)
- [ ] Join 10 Facebook groups (`Etsy sellers`, `Etsy SEO`, `candle makers`, `handmade business`). Read pinned rules before posting.
- [ ] Join 2–3 seller Discord servers.
- [ ] Bookmark `r/Etsy`, `r/EtsySellers`, `r/EtsyCommunity`.

## 5. Posting Schedule (Days 2–7)
- **Day 1:** Product PDF live on Gumroad, free Google Form live, 10 groups joined, 1st manual Reddit value post (no cold links).
- **Day 2:** Post 2 (Facebook group free checker) + reply to every comment + send first 20 DMs.
- **Day 3–5:** 1 value comment/post per platform daily + 20 targeted DMs/day to sellers posting "no views."
- **Day 6–7:** Deliver any `$120` custom 20-listing rewrites within 48h. Ask each buyer for a short testimonial and one referral.

## 6. Daily DM Targets & Conversion Guardrails
- **Target:** 20 personalized DMs/day (mention their specific listing title issue in line 1 — never copy-paste blindly).
- **Sequence:** `DM 1` (no views) → `DM 2` (post-checker score + `$14` link) → `DM 3` (`$120` custom upsell, buyers only) → `DM 4` (48h bump, once).
- **Hard cap:** Stop after 1 bump. Do not spam follow-ups.
- **Reddit safety:** Post manually at first; never drop cold Gumroad links in post bodies.

## 7. Optional Later Upgrades
- [ ] If you manually grab 15–20 live Etsy candle titles + URLs later, run `step 1 only, redo` to tie formulas 3–20 directly to live rows.
- [ ] Once first sales land, wire Step 2 (`wrxck/reddit-mcp`) and Step 3 (`antiwork/gumroad-cli`) in `C:\Users\sabuf\agent-stack`.
