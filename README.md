# Phish Button

A Google Workspace Gmail Add-on that lets users report suspected phishing emails to their SOC with one click.

## What it does

- Adds a **Report Phishing** button to the Gmail sidebar when an email is open
- Shows a configurable confirmation dialog before sending
- Auto-forwards the original email as an `.eml` attachment to a configured SOC inbox
- Retries up to 3 times on transient send failures

## Prerequisites

- [gcloud CLI](https://cloud.google.com/sdk/docs/install)
- A Google Workspace account with admin access
- A GCP project (bring your own — the project ID is never hardcoded)

## Configuration

Before deploying, edit the `CONFIG` block at the top of `src/settings.js`:

```javascript
var CONFIG = {
  SOC_INBOX: 'security@yourcompany.com',       // required
  CONFIRM_MESSAGE: 'Are you sure...',           // shown before submitting
  DISPLAY_NAME: 'Phish Button'                  // Gmail sidebar label
};
```

## Setup

### 1. Enable GCP APIs

Run the setup script:

```bash
./setup.sh
```

Or enable them manually:

```bash
gcloud services enable gmail.googleapis.com script.googleapis.com --project=YOUR_PROJECT_ID
```

### 2. Create the Apps Script project

Go to [script.google.com](https://script.google.com) and create a new project titled **Phish Button**.

### 3. Link the GCP project

In the Apps Script editor: **Project Settings → Google Cloud Platform (GCP) Project** → enter your GCP project number.

Find your project number at: `https://console.cloud.google.com/home/dashboard?project=YOUR_PROJECT_ID`

### 4. Configure the OAuth consent screen

In GCP, go to **APIs & Services → OAuth consent screen**:
- User type: **Internal** (for org-private deployment)
- Add these scopes to the consent screen (search by scope string in the picker):
  - `https://www.googleapis.com/auth/gmail.readonly`
  - `https://www.googleapis.com/auth/gmail.send`
- Note: `gmail.addons.execute` is an internal Apps Script scope — it won't appear in the picker, do not add it manually

### 5. Add the source files

In the Apps Script editor, copy in the contents of `src/`:

First, reveal the manifest: **Project Settings (gear icon) → check "Show `appsscript.json` manifest file in editor"**.

| File | Apps Script filename |
|---|---|
| `src/settings.js` | `settings.gs` — **edit `CONFIG` here before deploying** |
| `src/main.js` | `main.gs` |
| `src/report.js` | `report.gs` |
| `src/appsscript.json` | `appsscript.json` |

### 6. Deploy

- **Testing:** Deploy → Test deployments → Install for yourself
- **Org-wide rollout:** Deploy → New deployment → Add-on

## Publishing to the Workspace Marketplace

This add-on is currently deployed privately. To publish publicly:

1. Change the OAuth consent screen user type from **Internal** to **External**
2. Complete [Google's OAuth app verification](https://support.google.com/cloud/answer/9110914)
3. Submit for [Workspace Marketplace review](https://developers.google.com/workspace/marketplace/how-to-publish)

Allow 2–4 weeks for the review process.

## Logo

The icon appears in two places and must be updated in two places to match:

| Location | Where to set it |
|---|---|
| Add-on card header | `LOGO_URL` in `src/settings.js` `CONFIG` block |
| Gmail sidebar panel list | `logoUrl` in `src/appsscript.json` |

Both values should point to the same publicly accessible HTTPS URL (96×96 PNG or SVG recommended).

## Scopes requested

| Scope | Reason |
|---|---|
| `gmail.addons.execute` | Required for Gmail add-ons to run |
| `gmail.readonly` | Read the reported email's content and headers |
| `gmail.send` | Forward the report to the SOC inbox |
