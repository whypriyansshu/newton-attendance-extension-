# Newton Attendance

A Chrome extension for Newton School of Technology students to track attendance, monitor subject-wise progress, review trends, and stay on target.

## Repository contents

This is the extension's source code. It is a Manifest V3 Chrome extension and does not need a build step.

## Install locally (developer mode)

1. Download this repository using **Code → Download ZIP**, then extract it.
2. Open `chrome://extensions` in Google Chrome.
3. Turn on **Developer mode**.
4. Select **Load unpacked**.
5. Choose the extracted `newton-attendance-github` folder (the folder containing `manifest.json`).
6. Open `https://my.newtonschool.co` and sign in.
7. Open the extension from Chrome's extensions menu.

If you update the source files, return to `chrome://extensions` and press the extension's **Reload** button.

## How it works

- Reads the signed-in Newton session from the Newton portal content script.
- Requests course and attendance information from Newton's own website.
- Stores extension settings, cached attendance, history, and the session token in `chrome.storage.local`.
- Refreshes attendance periodically using a Manifest V3 alarm.
- Offers optional feedback submission through a Google Apps Script endpoint.

The extension depends on Newton's website and API behavior. If Newton changes its authentication or API responses, some functionality may need updating.

## Permissions

| Permission / host access | Why it is used |
| --- | --- |
| `storage` | Save the session token, preferences, cached attendance, history, and alerts locally in Chrome. |
| `alarms` | Schedule periodic background refreshes. |
| `https://my.newtonschool.co/*` | Read the signed-in portal session and request attendance/course data. |
| `https://script.google.com/*` and `https://script.googleusercontent.com/*` | Submit optional in-extension feedback. |

## Privacy

See [PRIVACY.md](PRIVACY.md) for the data-handling summary.

## Project structure

```text
.
├── manifest.json
├── popup.html
├── popup.css
├── background.js
├── content.js
├── icons/
└── src/
    ├── views/
    └── ... JavaScript modules
```

## Releasing an update

1. Make and test the changes locally.
2. Update the `version` field in `manifest.json` (Chrome extension versions must increase for each release).
3. Commit and push the source to GitHub.
4. Create a GitHub Release with a version tag such as `v2.0.1`.
5. Attach a ZIP containing the extension files at the archive root. The ZIP must contain `manifest.json` at its top level, not inside an extra nested folder.
6. For Chrome Web Store distribution, upload the extension package through the Chrome Web Store Developer Dashboard and complete its listing and privacy disclosures.

## Important

- This repository does not automatically publish the extension to the Chrome Web Store.
- GitHub Pages is not an extension installer.
- Do not commit personal session tokens, student data, private credentials, or exported browser storage.
- No license has been added. Unless a license is added by the project owner, standard copyright applies and reuse permissions are not granted.
