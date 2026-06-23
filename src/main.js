/**
 * Builds the contextual card shown when a Gmail message is open.
 */
function buildContextualCard(e) {
  const settings = getSettings();
  const displayName = settings.displayName || 'Phish Button';
  const messageId = e.gmail.messageId;

  const message = GmailApp.getMessageById(messageId);
  const subject = message.getSubject() || '(no subject)';
  const from = message.getFrom();

  const header = CardService.newCardHeader()
    .setTitle(displayName)
    .setSubtitle('Security Reporting')
    .setImageUrl(settings.logoUrl)
    .setImageStyle(CardService.ImageStyle.SQUARE);

  const fromWidget = CardService.newDecoratedText()
    .setTopLabel('From')
    .setText(from)
    .setWrapText(true);

  const subjectWidget = CardService.newDecoratedText()
    .setTopLabel('Subject')
    .setText(subject)
    .setWrapText(true);

  const reportButton = CardService.newTextButton()
    .setText('Report Phishing')
    .setTextButtonStyle(CardService.TextButtonStyle.FILLED)
    .setOnClickAction(
      CardService.newAction()
        .setFunctionName('showConfirmationCard')
        .setParameters({ messageId: messageId })
    );

  const section = CardService.newCardSection()
    .addWidget(fromWidget)
    .addWidget(subjectWidget)
    .addWidget(CardService.newButtonSet().addButton(reportButton));

  return CardService.newCardBuilder()
    .setHeader(header)
    .addSection(section)
    .build();
}

/**
 * Shows the confirmation card before the report is submitted.
 */
function showConfirmationCard(e) {
  const settings = getSettings();
  const messageId = e.commonEventObject.parameters.messageId;
  const confirmMessage = settings.confirmMessage ||
    'Are you sure you want to report this email as a phishing attempt? It will be forwarded to your security team.';

  const header = CardService.newCardHeader().setTitle('Confirm Report');

  const messageWidget = CardService.newTextParagraph().setText(confirmMessage);

  const confirmButton = CardService.newTextButton()
    .setText('Yes, Report It')
    .setTextButtonStyle(CardService.TextButtonStyle.FILLED)
    .setOnClickAction(
      CardService.newAction()
        .setFunctionName('onConfirmReport')
        .setParameters({ messageId: messageId })
    );

  const cancelButton = CardService.newTextButton()
    .setText('Cancel')
    .setOnClickAction(
      CardService.newAction().setFunctionName('onCancelReport')
    );

  const section = CardService.newCardSection()
    .addWidget(messageWidget)
    .addWidget(
      CardService.newButtonSet()
        .addButton(confirmButton)
        .addButton(cancelButton)
    );

  return CardService.newCardBuilder()
    .setHeader(header)
    .addSection(section)
    .build();
}

/**
 * Pops back to the contextual card on cancel.
 */
function onCancelReport() {
  return CardService.newActionResponseBuilder()
    .setNavigation(CardService.newNavigation().popCard())
    .build();
}

/**
 * Builds the success card shown after a phishing report is submitted.
 */
function buildSuccessCard() {
  const settings = getSettings();
  const displayName = settings.displayName || 'Phish Button';

  const header = CardService.newCardHeader()
    .setTitle('Report Submitted')
    .setImageUrl(settings.logoUrl)
    .setImageStyle(CardService.ImageStyle.SQUARE);

  const thankYouText = CardService.newTextParagraph()
    .setText('<b>Thank you for helping keep us safe!</b>');

  const detailText = CardService.newTextParagraph()
    .setText('Your report has been sent to the security team. We will review it promptly.\n\nYou can safely dismiss or delete this email.');

  const doneButton = CardService.newTextButton()
    .setText('Done')
    .setTextButtonStyle(CardService.TextButtonStyle.FILLED)
    .setOnClickAction(
      CardService.newAction().setFunctionName('onDismissSuccess')
    );

  const section = CardService.newCardSection()
    .addWidget(thankYouText)
    .addWidget(detailText)
    .addWidget(CardService.newButtonSet().addButton(doneButton));

  return CardService.newCardBuilder()
    .setHeader(header)
    .addSection(section)
    .build();
}

/**
 * Pops back to the root card from the success screen.
 */
function onDismissSuccess() {
  return CardService.newActionResponseBuilder()
    .setNavigation(CardService.newNavigation().popToRoot())
    .build();
}

/**
 * Builds the homepage card shown when no message is open.
 */
function buildHomepageCard() {
  const settings = getSettings();
  const displayName = settings.displayName || 'Phish Button';

  const header = CardService.newCardHeader()
    .setTitle(displayName)
    .setImageUrl(settings.logoUrl)
    .setImageStyle(CardService.ImageStyle.SQUARE);

  const description = CardService.newTextParagraph()
    .setText('Open an email and use this add-on to report suspected phishing messages to your security team.');

  const section = CardService.newCardSection().addWidget(description);

  return CardService.newCardBuilder()
    .setHeader(header)
    .addSection(section)
    .build();
}
