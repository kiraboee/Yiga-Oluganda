# Yiga Oluganda — Learn Luganda

A free, mobile-friendly Luganda learning app for English speakers, designed for children and adults. It is a lightweight Progressive Web App: learners can use it in a browser, add it to an Android home screen, and keep studying offline after the first visit.

## What is included

- Beginner, intermediate, and advanced learning paths with lessons on greetings, numbers, family, food, everyday conversations, and grammar.
- English and Luganda interface labels, with each lesson presenting Luganda phrases alongside English meanings.
- Simple pronunciation spellings and listen buttons using the browser's speech synthesis. The device/browser must provide speech support; Luganda voices are not available on every device.
- Lesson checks, a rotating practice quiz, and an English–Luganda matching game.
- Saved lesson completion and XP using the browser's local storage. Progress remains on that device and is not sent to a server.
- Responsive layouts, an installable PWA manifest, and offline caching. The app is completely free and has no account, ads, or paid features.

## Run locally

Requirements: Python 3 and Node.js 18 or newer. No packages need to be installed.

```sh
npm start
```

Open [http://localhost:4173](http://localhost:4173). The offline service worker and install prompt require localhost or HTTPS.

Run the content checks with:

```sh
npm test
```

## Publish as a website

The app is static and can be hosted on GitHub Pages or any static web host. In GitHub, open **Settings → Pages**, choose the `main` branch and `/ (root)` as the publishing source, then save. GitHub Pages will provide the public site URL when deployment finishes. The relative asset paths support both a root domain and a repository subpath.

On Android, open the published HTTPS site in Chrome and choose **Install app** if offered, or use the browser menu's **Add to Home screen** action.

## Project structure

```text
.
├── app.js                 # Navigation, lesson UI, quiz, matching game, saved progress
├── assets/icon.svg        # App icon
├── index.html             # App entry point and metadata
├── lessons.js             # Bilingual lesson and exercise content
├── manifest.webmanifest   # Installable PWA settings
├── package.json           # Local start and test commands (no dependencies)
├── service-worker.js      # Offline app shell
├── styles.css             # Responsive visual design
└── tests/content.test.js  # Lesson content checks
```

Luganda usage and pronunciation vary by speaker and region. The included pronunciation hints are approachable approximations, not a substitute for listening to fluent Luganda speakers; please have a fluent speaker review and expand the learning content before using it as a formal curriculum.
