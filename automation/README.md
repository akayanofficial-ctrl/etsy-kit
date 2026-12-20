# Automation Setup (Free, 24/7, Runs in Google's Cloud)

No servers, no n8n hosting, no subscriptions. All three scripts live in one Apps Script project attached to your Scoring Sheet:

https://docs.google.com/spreadsheets/d/1AKctWSM-QiUPsJMsizf1VwmFckgoUDvqJlUNkB581HA/edit

Open the Sheet → **Extensions → Apps Script**, then follow the section for each script. Each script is its own file there (**+** next to Files → **Script**).

## 1. Checker Auto-Responder — `checker-autoresponder.gs`

### Install (one time)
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

### What It Does Automatically
- Scores Q1–Q5 (`0–5`) into **column I**.
- Writes the exact result band message into **column J** (`0–2/5` and `3–4/5` include `https://akayan1.gumroad.com/l/etsy-candle-titles-tags`; `5/5` carries **no** `$14` pitch).
- If the seller entered an email in column **H**, sends their score, missed checks, and result band from your Gmail automatically and marks column **K** as `SENT`.
- Prevents duplicate emails if the trigger is re-run.

## 2. Gumroad Sale → $120 Upsell — `gumroad-sales-upsell.gs`

### Install (2 minutes)
1. In Apps Script: **+** next to Files → **Script** → name it `sales` → paste `gumroad-sales-upsell.gs` → **Save**.
2. **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Copy the **Web app URL**.
3. In Gumroad → **Settings → Advanced → Ping**: paste that URL into **Ping endpoint** → **Save**.
4. In Apps Script → **Triggers** (clock icon) → **+ Add Trigger**:
   - Function: `sendPendingUpsells`
   - Event source: **Time-driven**, type **Day timer**, pick an hour
   - **Save**.

### Check It Works
1. In the Apps Script editor, pick `sendTestUpsell` in the function dropdown → **Run**. The buyer's upsell email arrives in your own Gmail.
2. In Gumroad, tap **Send test ping to URL**. You get a `[TEST]` sale alert and a `Sales` row marked `SKIP`. No buyer is emailed.

### What It Does Automatically
- Logs every sale in the `Sales` tab (the tab and its headers are created on first use).
- Emails you an instant sale alert.
- 24 hours later, emails the buyer the $120 rewrite offer — once only.
- Ignores repeat pings for an order it already logged.
- Logs test pings as `SKIP`, so they never reach a buyer.

### Good to Know
- After you edit the script, the live Web app keeps running the old code until you do **Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy**.
- A test ping that repeats a sale already in the `Sales` tab is ignored by the duplicate check, so you may see no new row.
- The Web app URL is the only thing protecting the endpoint: anyone who learns it can log fake sales. Keep it out of public places.

## 3. Gmail Cold Outreach — `gmail-outreach.gs`

### Install
1. In the `Outreach` tab, paste public business emails into columns **A–D** (`Email`, `Shop / Name`, `Listing Title`, `First Word Issue`). Leave `Status` blank.
2. In Apps Script: **+** next to Files → **Script** → name it `outreach` → paste `gmail-outreach.gs` → **Save**.
3. **Triggers → + Add Trigger**, twice: `sendDailyOutreach` and `send48hFollowUps`, both **Time-driven → Day timer**.
4. When someone replies, set their `Status` to `REPLIED` so the 48-hour follow-up skips them.

### What It Does Automatically
- Sends at most 25 first emails per day, each with that shop's own listing title and first-word issue.
- Sends one follow-up 48 hours later, and never follows up twice.

## Optional: n8n — `n8n-gumroad-workflow.json`

The same sale → log → alert → 24h upsell flow for a self-hosted n8n. Import the JSON, connect your Google Sheets and Gmail credentials, activate the workflow, and paste the n8n webhook URL into Gumroad's Ping endpoint instead of the Apps Script URL.

It differs from the Apps Script version in two ways:
- No duplicate check. Gumroad can deliver the same ping twice, so look for repeat Order IDs in the `Sales` tab. A Gumroad test ping re-logs your most recent sale.
- A test ping sends the upsell to you (with `[TEST]` in the subject) 24 hours later instead of skipping it.
