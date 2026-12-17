# Phishing Awareness Trainer

An interactive, browser-based training simulator that teaches people to recognise and report phishing emails — using only clearly fictional examples.

> **Training simulation — fictional examples.** Every brand, sender and link in this project is invented and uses `.example` domains. Nothing here impersonates a real organisation, no link leaves the page, and there are no password or credential fields anywhere.

## What it does

The trainer presents an inbox of **10 sample emails** (a mix of phishing attempts and legitimate messages). For each email, the learner:

1. Reads the message in a realistic inbox view (sender, subject, body, attachments).
2. **Taps suspicious elements** — sender address, links, urgent wording, attachment mentions, greetings — to identify red flags. Links reveal their true destination on hover (desktop) or tap/focus (mobile), just like a real mail client.
3. Chooses a verdict: **“Phishing — Report”** or **“Looks Legit”**, then submits.
4. Gets instant feedback: the correct verdict, which red flags they spotted or missed, false-flag notes, and a plain-language explanation.

At the end, a results screen shows a **Phishing Spotter level/grade**, a **per-category breakdown** (sender spoofing, malicious links, urgency, attachments, generic greetings, unexpected/too-good requests), a round-by-round review, and a **“what to do if you clicked”** safety checklist.

## Campaign context

This project is the interactive trainer version of phishing-awareness campaign work run by **Suryansh Thakur** for a local business (**Jan 2026 – Present**), which used real-life-style phishing email simulations as training material and tracked the team's ability to recognise and report attacks. This trainer turns that campaign material into a self-paced, portfolio-ready web experience. It is framed honestly as a training/portfolio project: all sample emails are fictionalised for safe, public demonstration.

## Features

- **10 fictional inbox simulations** — 6 phishing, 4 legitimate — rendered like real email with sender, subject, body and attachment bars.
- **Red-flag marking** — click/tap sender, links, urgency text, attachments, greetings and request wording before submitting.
- **Link destination reveal** — hover, focus or tap a link to see where it really points (training links go nowhere).
- **Scoring** — +100 for a correct verdict, +25 per correctly identified red flag, −10 per false flag; live score and progress bar.
- **Instant explanations** after every round, including why legitimate mail is trustworthy.
- **Results & grade** — “Phishing Spotter — Level” grade, category breakdown bars with coaching tips, and a full review list.
- **Red Flag Guide (learning mode)** — the 6 classic signs with fictional examples drawn from the quiz.
- **“What to do if you clicked” checklist** — a tick-off incident-response checklist, also available as its own page.
- **Restart & shuffle** questions; **best score saved in `localStorage`** on the device.
- **Accessible** — semantic buttons, visible focus states, `aria-live` feedback, keyboard-friendly flow, and `prefers-reduced-motion` respected.
- **Responsive, dark premium UI** — violet→cyan gradient theme, works on mobile and desktop.
- **Safe by design** — persistent “Training simulation — fictional examples” banner, `.example` domains only, zero credential fields.

## Tech used

- Vanilla **HTML5, CSS3 and JavaScript** (no frameworks, no build step)
- Google Fonts (Inter + JetBrains Mono) via CDN
- `localStorage` for best-score persistence

## How to run

No installation needed.

**Option 1 — just open it:** open `index.html` in any modern browser.

**Option 2 — local server (recommended):**

```bash
cd phishing-awareness-trainer
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Screenshots

_Screenshots placeholder — add captures of the start screen, an inbox round with a revealed link, the feedback panel, and the results breakdown here:_

- `screenshots/start.png` — start screen
- `screenshots/round.png` — email round with red flags marked
- `screenshots/results.png` — grade + category breakdown

## Ethics & safety note

This is a **defensive training tool**. All examples use invented brands (e.g. “SecureBank-Verify”, “QuickParcel”, “MegaRewards”) and `.example` domains, which can never resolve to real sites. The samples deliberately avoid real-brand impersonation templates, contain no credential-collection forms (the “reset password” example is a text link in a simulation and is explained as a lure — there is no password input anywhere in the app), and every link is inert. The goal is to build recognition and reporting habits, not to provide reusable phishing material.

## Future scope

- Difficulty levels (obvious → subtle lookalike domains and thread-hijack style lures).
- SMS/“smishing” and voice-phishing (“vishing”) scenario packs.
- Team mode: facilitator dashboard with aggregate category scores for a training cohort.
- Localised examples (regional banks, couriers, HR systems — still fictionalised).
- Timed “inbox triage” mode and spaced-repetition review of missed categories.
- Optional export of results (PDF/CSV) for training records.

## Author

**Suryansh Thakur** — B.Tech Computer Science & Engineering (Cyber Security), Lovely Professional University. Portfolio project based on phishing-awareness campaign work (Jan 2026 – Present).
