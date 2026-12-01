# Release checklist

- [ ] Test the extension in Chrome using `chrome://extensions` → Developer mode → Load unpacked.
- [ ] Test sign-in/session capture on `https://my.newtonschool.co`.
- [ ] Test attendance refresh, course selection, subject views, settings, alerts, and feedback.
- [ ] Confirm no session token, student export, private credential, or personal browser data is included.
- [ ] Review `manifest.json` permissions and host permissions.
- [ ] Confirm the privacy policy matches the live feedback endpoint and actual data handling.
- [ ] Increase `manifest.json` version.
- [ ] Create a release ZIP with `manifest.json` at the archive root.
- [ ] Tag and publish the GitHub Release.
- [ ] If submitting to Chrome Web Store, complete its privacy, permission, and listing declarations.
