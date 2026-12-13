# Tivi phone page

Open the QR code shown on the Tivi TV app to send a playlist, photos or a calendar link from your phone. Everything is encrypted on the phone before it is sent.

## App updates (`app/`)

`app/version.json` names the newest Tivi version, and `app/<version>/` holds its code (`app.js`, `app.css`).
Tivi on the TV checks this file and downloads new versions by itself, so the app only has to be installed once.
Provider servers and logins are never published here: they stay on the device.
