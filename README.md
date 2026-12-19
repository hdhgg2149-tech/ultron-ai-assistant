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
- Lightweight browser-only architecture with no runtime dependencies

## Run locally

```bash
cd ultron-ai-assistant
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Messaging and phone access

This is a browser app. Browsers cannot legally or technically read WhatsApp, Instagram, Gmail, SMS, contacts, or phone state without each provider or device granting explicit OAuth/native access.

Supported future integration pattern:

1. Use official Meta/WhatsApp and Instagram OAuth or Business APIs.
2. Use Google/Microsoft OAuth for mail and calendar.
3. Build an Android companion app for SMS, calls, contacts, notifications, and system automation.
4. Store provider credentials only in server-side environment secrets.
5. Add an allow/deny integration screen and audit log before enabling actions.

Never place API secrets or OAuth tokens in `app.js`, `index.html`, or repository files.
