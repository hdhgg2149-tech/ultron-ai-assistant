# JARVIS MBA Intelligence

A fast, privacy-first, zero-build MBA assistant for study, quiz, flashcards, notes, and voice workflows.

## Features

- New responsive 4K-ready dashboard
- MBA library covering finance, marketing, strategy, operations, accounting, economics, human resources, and entrepreneurship
- Q&A study cards and quiz scoring
- Flashcards with progress tracking
- Persistent local notes
- Microphone and browser notification permissions
- Explicit integration permission center for email, WhatsApp, Instagram, and native phone access
- Ad-free music player with original browser-synthesized ambient loops
- Play audio files selected from your phone or computer
- Opt-in microphone recording with playback and local download
- Installable, offline-friendly PWA for phones and desktops
- Lightweight browser-only architecture with no runtime dependencies

## Run locally

```bash
cd ultron-ai-assistant
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Install on a phone

Deploy this folder to an HTTPS static host, or open it over HTTPS from your existing Jarvis host. In Android Chrome, use **⋮ → Install app** (or **Add to Home screen**). In iPhone Safari, use **Share → Add to Home Screen**. The app shell and MBA content are cached for offline use. Microphone recording requires explicit browser permission and HTTPS (localhost also works for development).

## Music and recordings

Jarvis includes original ambient loops synthesized locally in the browser; it streams no commercial tracks and displays no ads. Use **Add music from this phone** to play audio files you own or are licensed to use. Recording starts only after you press **Start recording** and approve microphone access. Recordings are created in the browser, are not uploaded, and can be downloaded from the recorder.

The browser cannot access your entire phone, WhatsApp, Instagram, or mail by itself. Those integrations need official provider authorization or a separately built native app. The PWA does not bypass Android or iOS permissions.

## Messaging and phone access

This is a browser app. Browsers cannot legally or technically read WhatsApp, Instagram, Gmail, SMS, contacts, or phone state without each provider or device granting explicit OAuth/native access.

Supported future integration pattern:

1. Use official Meta/WhatsApp and Instagram OAuth or Business APIs.
2. Use Google/Microsoft OAuth for mail and calendar.
3. Build an Android companion app for SMS, calls, contacts, notifications, and system automation.
4. Store provider credentials only in server-side environment secrets.
5. Add an allow/deny integration screen and audit log before enabling actions.

Never place API secrets or OAuth tokens in `app.js`, `index.html`, or repository files.
