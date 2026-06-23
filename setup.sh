#!/usr/bin/env bash
set -euo pipefail

# ---------------------------------------------------------------------------
# Phish Button — setup script
# Enables required GCP APIs and prints instructions for the Apps Script editor.
# Prerequisites: gcloud CLI
# ---------------------------------------------------------------------------

BOLD=$(tput bold 2>/dev/null || true)
RESET=$(tput sgr0 2>/dev/null || true)
GREEN=$(tput setaf 2 2>/dev/null || true)
RED=$(tput setaf 1 2>/dev/null || true)

info()  { echo "${BOLD}${GREEN}[setup]${RESET} $*"; }
error() { echo "${BOLD}${RED}[error]${RESET} $*" >&2; }

# ---- prerequisite checks --------------------------------------------------

if ! command -v gcloud &>/dev/null; then
  error "gcloud CLI not found. Install it from https://cloud.google.com/sdk/docs/install"
  exit 1
fi

# ---- collect input --------------------------------------------------------

echo
echo "${BOLD}Phish Button — Setup${RESET}"
echo "---------------------"
echo

read -rp "Enter your GCP project ID: " GCP_PROJECT_ID
if [[ -z "$GCP_PROJECT_ID" ]]; then
  error "GCP project ID is required."
  exit 1
fi

# ---- enable required GCP APIs ---------------------------------------------

info "Enabling required GCP APIs on project '${GCP_PROJECT_ID}'..."

gcloud services enable \
  gmail.googleapis.com \
  script.googleapis.com \
  --project="${GCP_PROJECT_ID}"

info "APIs enabled."

# ---- next steps -----------------------------------------------------------

echo
echo "${BOLD}Next steps:${RESET}"
echo
echo "1. Edit src/settings.js and set your SOC inbox address in the CONFIG block."
echo
echo "2. Go to https://script.google.com and create a new project titled 'Phish Button'."
echo
echo "3. In the Apps Script editor, open Project Settings and link your GCP project:"
echo "   Enter your GCP project number (find it at https://console.cloud.google.com/home/dashboard?project=${GCP_PROJECT_ID})"
echo
echo "4. Configure the OAuth consent screen in GCP (Internal, for org-private deployment):"
echo "   https://console.cloud.google.com/apis/credentials/consent?project=${GCP_PROJECT_ID}"
echo "   Add these scopes (search by the scope string to find them):"
echo "     https://www.googleapis.com/auth/gmail.readonly"
echo "     https://www.googleapis.com/auth/gmail.send"
echo "   Note: gmail.addons.execute is internal to Apps Script and will not appear in the picker."
echo
echo "5. Copy the contents of src/ into the Apps Script editor:"
echo "   - Rename 'Code.gs' to 'settings.gs' and paste src/settings.js (edit CONFIG first)"
echo "   - Create 'main.gs' and paste src/main.js"
echo "   - Create 'report.gs' and paste src/report.js"
echo "   - To edit appsscript.json: Project Settings (gear icon) → check"
echo "     'Show appsscript.json manifest file in editor', then paste src/appsscript.json"
echo
echo "6. Deploy the add-on:"
echo "   Deploy → Test deployments → Install for yourself (testing)"
echo "   Deploy → New deployment → Add-on (org-wide rollout)"
echo
echo "${GREEN}${BOLD}GCP setup complete.${RESET}"
