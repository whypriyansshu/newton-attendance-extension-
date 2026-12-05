<div align="left">
  <img src="icons/icon128.png" alt="Newton Attendance icon" width="64" />
  <h1>Newton Attendance</h1>
  <p>An attendance management Chrome extension built to help Newton School of Technology students track attendance, understand subject-wise performance, and plan their classes.</p>
  <p>
    <a href="https://newtooon-attendance.vercel.app/"><strong>Live Website</strong></a> ·
    <a href="#install-locally-developer-mode"><strong>Install Guide</strong></a> ·
    <a href="PRIVACY.md"><strong>Privacy</strong></a>
  </p>
</div>

---

## Repository Scope

This repository contains the **public Manifest V3 Chrome extension source code**.

- **Extension Source:** This repository (`whypriyansshu/newton-attendance-extension-`), zero build step.
- **Product Landing Page:** Deployed at [newtooon-attendance.vercel.app](https://newtooon-attendance.vercel.app/) from a separate private repository.

---

## Key Features

- **Attendance at a Glance (`Overview`):** Displays overall attendance percentage, margin above or below your target, and status (`Safe`, `Near target`, `At risk`, or `Below target`).
- **Subject-wise Tracking (`Subjects`):** Shows every subject's percentage, trend arrow, and present/absent/total counts, with sorting by lowest first or course order.
- **Bunk Allowance & "What if..." Planner:** Calculates how many consecutive classes you can miss while staying at or above target (or how many you need to attend to recover), and lets you simulate upcoming attended/missed classes.
- **Attendance Analytics (`Chart`):** Plots your attendance trend line against your personal target using locally accumulated history.
- **Personalized Targets (`Settings`):** Supports custom targets from `50%` to `95%` (`75%` default) and lets you exclude specific subjects from the overall calculation.
- **Alerts & Toolbar Badge (`Alerts`):** Updates the toolbar icon badge and Alerts tab when attendance drops below target, falls sharply, or a subject becomes at risk.
- **Optional Feedback (`Feedback`):** In-extension feedback form routed to a Google Apps Script endpoint.

---

## Technology Stack

- **Platform:** Chrome Extensions Manifest V3 (`manifest.json` v2.0.0)
- **Language & UI:** Vanilla JavaScript (ES modules), HTML5 (`popup.html`), CSS3 (`popup.css`)
- **Browser APIs:** `chrome.storage.local`, `chrome.alarms`

---

## Install Locally (Developer Mode)

1. Download this repository using **Code → Download ZIP**, then extract it (or download a packaged release from [newtooon-attendance.vercel.app](https://newtooon-attendance.vercel.app/)).
2. Open `chrome://extensions` in Google Chrome.
3. Turn on **Developer mode**.
4. Select **Load unpacked**.
5. Choose the extracted folder containing `manifest.json`.
6. Open `https://my.newtonschool.co` and sign in.
7. Open the extension from Chrome's extensions menu.

If you update the source files, return to `chrome://extensions` and press the extension's **Reload** button.

---

## How It Works

- Reads the signed-in Newton session from the Newton portal content script (`content.js`).
- Requests course and attendance information from Newton's own website (`src/newton.js`).
- Stores extension settings, cached attendance, history, and the session token in `chrome.storage.local` (`src/store.js`).
- Refreshes attendance periodically using a Manifest V3 alarm (`background.js`, `src/refresh.js`).
- Offers optional feedback submission through a Google Apps Script endpoint.

The extension depends on Newton's website and API behavior. If Newton changes its authentication or API responses, some functionality may need updating.

---

## Permissions

| Permission / host access | Why it is used |
| --- | --- |
| `storage` | Save the session token, preferences, cached attendance, history, and alerts locally in Chrome. |
| `alarms` | Schedule periodic background refreshes. |
| `https://my.newtonschool.co/*` | Read the signed-in portal session and request attendance/course data. |
| `https://script.google.com/*` and `https://script.googleusercontent.com/*` | Submit optional in-extension feedback. |

---

## Privacy

See [PRIVACY.md](PRIVACY.md) for the full data-handling summary.

---

## Project Structure

```text
.
├── manifest.json
├── popup.html
├── popup.css
├── background.js
├── content.js
├── PRIVACY.md
├── RELEASE_CHECKLIST.md
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── src/
    ├── alerts.js
    ├── badge.js
    ├── calc.js
    ├── dom.js
    ├── format.js
    ├── model.js
    ├── newton.js
    ├── popup.js
    ├── refresh.js
    ├── store.js
    └── views/
        ├── alerts.js
        ├── chart.js
        ├── feedback.js
        ├── overview.js
        ├── parts.js
        ├── settings.js
        ├── states.js
        └── subjects.js
```

---

## Releasing an Update

1. Make and test the changes locally.
2. Update the `version` field in `manifest.json` (Chrome extension versions must increase for each release).
3. Commit and push the source to GitHub.
4. Create a GitHub Release with a version tag such as `v2.0.1`.
5. Attach a ZIP containing the extension files at the archive root. The ZIP must contain `manifest.json` at its top level, not inside an extra nested folder.
6. For Chrome Web Store distribution, upload the extension package through the Chrome Web Store Developer Dashboard and complete its listing and privacy disclosures.

See [RELEASE_CHECKLIST.md](RELEASE_CHECKLIST.md) for the complete pre-release checklist.

---

## Known Limitations

- **Portal dependency:** Relies on `https://my.newtonschool.co` session tokens and API responses; portal changes can affect data fetching.
- **Distribution:** Not yet published on the Chrome Web Store; requires Developer Mode unpacked installation.
- **Local-only history:** Attendance history and custom targets are stored per browser profile in `chrome.storage.local` and do not sync across devices.

---

## Troubleshooting

- **Session not detected:** Make sure you are signed in to `https://my.newtonschool.co`, reload the portal tab, and reopen the extension popup.
- **Attendance data looks stale:** Use the in-extension refresh action or verify that background alarms are active in `chrome://extensions`.
- **Changes after editing source files:** Open `chrome://extensions` and click **Reload** on the Newton Attendance card.

---

## Contributing

1. Fork this repository and create a feature branch from `main`.
2. Load the extension unpacked in Chrome via `chrome://extensions` and test against an active `my.newtonschool.co` session.
3. Keep changes scoped and never commit personal session tokens, student data, or exported storage.
4. Open a pull request describing the change and how it was tested.

---

## Important

- This repository does not automatically publish the extension to the Chrome Web Store.
- GitHub Pages is not an extension installer.
- Do not commit personal session tokens, student data, private credentials, or exported browser storage.
- No license has been added. Unless a license is added by the project owner, standard copyright applies and reuse permissions are not granted.
