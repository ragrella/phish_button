/**
 * Called when the user confirms the phishing report.
 */
function onConfirmReport(e) {
  const messageId = e.commonEventObject.parameters.messageId;

  try {
    forwardPhishingReport(messageId);
    return CardService.newActionResponseBuilder()
      .setNavigation(
        CardService.newNavigation().pushCard(buildSuccessCard())
      )
      .build();
  } catch (err) {
    Logger.log('Phish Button report error: ' + err.message);
    return CardService.newActionResponseBuilder()
      .setNotification(
        CardService.newNotification()
          .setText('Failed to send report. Please try again.')
      )
      .build();
  }
}

/**
 * Builds and sends the phishing report email to the SOC inbox.
 */
function forwardPhishingReport(messageId) {
  const settings = getSettings();
  const socInbox = settings.socInbox;
  const displayName = settings.emailDisplayName || 'Phish Button';

  if (!socInbox) {
    throw new Error('SOC inbox not configured. Ask your Workspace admin to set up Phish Button settings.');
  }

  const message = GmailApp.getMessageById(messageId);
  const originalSubject = message.getSubject();
  const originalFrom = message.getFrom();
  const originalDate = message.getDate().toISOString();

  const reportBody = [
    'A phishing report has been submitted via Phish Button.',
    '(Reporter identity is in the From field of this email.)',
    '',
    'Reported At:       ' + originalDate,
    'Original Sender:   ' + originalFrom,
    'Original Subject:  ' + originalSubject,
    '',
    'The original email is attached as original.eml.'
  ].join('\n');

  const rawContent = message.getRawContent();
  const emlBlob = Utilities.newBlob(rawContent, 'message/rfc822', 'original.eml');

  sendWithRetry(
    socInbox,
    '[Phishing Report] ' + originalSubject,
    reportBody,
    { attachments: [emlBlob], name: displayName },
    3
  );
}

/**
 * Sends an email with exponential backoff, up to maxRetries attempts.
 */
function sendWithRetry(to, subject, body, options, maxRetries) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      GmailApp.sendEmail(to, subject, body, options);
      return;
    } catch (err) {
      if (attempt === maxRetries) throw err;
      Utilities.sleep(Math.pow(2, attempt) * 1000);
    }
  }
}
