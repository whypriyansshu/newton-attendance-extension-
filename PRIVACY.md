# Privacy

Last reviewed: 1 December 2026

This document describes the data handling visible in the Newton Attendance v2.0 source code supplied with this repository. It is not a statement about Newton School's own data practices.

## Data accessed and stored

### Newton session token
When a user is signed in to `my.newtonschool.co`, the content script reads the portal's `auth-token` local-storage value or the `access_token_ns_student_web` cookie and saves the token in the extension's `chrome.storage.local` area. The token is used to request the user's course and attendance information from Newton's own website.

Treat this token as sensitive. Do not share exported extension storage or debugging logs containing it.

### Attendance and preferences
The extension stores course identifiers, attendance totals, subject names, cached results, attendance history, alerts, display preferences, and optional attendance adjustments in `chrome.storage.local` on the user's browser.

### Optional feedback
If a user submits feedback, the extension sends the feedback message and category, plus contextual fields such as the user's displayed name (when available), course name, browser, platform, current extension view, and extension version, to a Google Apps Script endpoint configured in `background.js`.

An email address is sent only when the user asks for a reply and supplies an email address. Feedback is not required to use attendance tracking.

The source code does not establish how long the feedback endpoint retains submissions or who has access to its underlying spreadsheet or storage. The operator of that endpoint should provide and maintain those details.

## Third-party services

- **Newton School portal:** provides the course and attendance data requested by the extension.
- **Google Apps Script:** receives optional feedback submissions.

The extension source does not include a general analytics or advertising integration.

## Data control

Users can remove the extension through Chrome's extension management page. The extension also includes a reset option for locally stored derived data and preferences; consult the in-extension settings before using it. Removing the extension or clearing its local data may remove locally stored attendance history and settings.

## Contact

For privacy questions, use the support/contact channel published by the project owner. Do not send session tokens or passwords in feedback messages.
