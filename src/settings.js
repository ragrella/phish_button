// ---- Configuration --------------------------------------------------------
// Edit these values in the Apps Script editor before deploying.

var CONFIG = {
  // Email address where phishing reports are forwarded (required)
  SOC_INBOX: 'security@yourcompany.com',

  // Message shown to users before they submit a report
  CONFIRM_MESSAGE: 'Are you sure you want to report this email as a phishing attempt? It will be forwarded to your security team.',

  // Name shown in the Gmail sidebar and card header
  DISPLAY_NAME: 'Phish Button',

  // Display name used as the sender on phishing report emails to the SOC inbox
  EMAIL_DISPLAY_NAME: 'Phish Button',

  // Icon shown in the add-on card header (publicly accessible HTTPS URL, 96x96 PNG or SVG).
  // Also update logoUrl in appsscript.json to match — that controls the icon in Gmail's sidebar panel list.
  LOGO_URL: 'https://www.gstatic.com/images/icons/material/system/2x/security_black_48dp.png'
};

// ---------------------------------------------------------------------------

function getSettings() {
  return {
    socInbox: CONFIG.SOC_INBOX,
    confirmMessage: CONFIG.CONFIRM_MESSAGE,
    displayName: CONFIG.DISPLAY_NAME,
    emailDisplayName: CONFIG.EMAIL_DISPLAY_NAME,
    logoUrl: CONFIG.LOGO_URL
  };
}
