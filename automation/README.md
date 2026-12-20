# Checker Auto-Responder Setup (Free, 24/7, 2 Minutes)

Runs inside Google's cloud on your live Scoring Sheet — no servers, no n8n hosting, no subscriptions.

## Install (one time)
1. Link your live Google Form to your Scoring Sheet (if not done yet):
   - Open Form: https://docs.google.com/forms/d/1z9y7PaAwQvMRI76XnlIw8s3tDvAjYrOW5XgwYZz1yGs/edit
   - Tap **Responses → Link to Sheets → Select existing spreadsheet** → pick `Free 2-Minute Etsy Candle Listing Checker — Scoring Sheet`.
2. Open the Sheet: https://docs.google.com/spreadsheets/d/1AKctWSM-QiUPsJMsizf1VwmFckgoUDvqJlUNkB581HA/edit
3. Go to **Extensions → Apps Script**.
4. Delete any placeholder code and paste the full contents of `checker-autoresponder.gs`.
5. Optional: fill in `OWNER_NOTIFY_EMAIL` with your own Gmail to get notified on every submission.
6. Click **Save**.
7. Left menu → **Triggers → + Add Trigger**:
   - Function: `onFormSubmit`
   - Event source: **From spreadsheet**
   - Event type: **On form submit**
   - Click **Save** and approve the Gmail/Sheets permission prompt once.

## What It Does Automatically
- Scores Q1–Q5 (`0–5`) into **column I**.
- Writes the exact result band message into **column J** (`0–2/5` and `3–4/5` include `https://akayan1.gumroad.com/l/etsy-candle-titles-tags`; `5/5` carries **no** `$14` pitch).
- If the seller entered an email in column **H**, sends their score, missed checks, and result band from your Gmail automatically and marks column **K** as `SENT`.
- Prevents duplicate emails if the trigger is re-run.
