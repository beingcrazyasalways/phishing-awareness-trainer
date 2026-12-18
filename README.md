# The Case File — Phishing Awareness Trainer (Workshop No. 3)

[![Live demo](https://img.shields.io/badge/Live%20demo-Open%20now-E9A13B?style=flat-square)](https://beingcrazyasalways.github.io/phishing-awareness-trainer/) [![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE) ![Last commit](https://img.shields.io/github/last-commit/beingcrazyasalways/phishing-awareness-trainer?style=flat-square)

**▶ Try it live:** https://beingcrazyasalways.github.io/phishing-awareness-trainer/ — no install, runs in your browser.

![Phishing Awareness Trainer screenshot](docs/screenshot.webp)


**Part of [The Builder's Atlas](https://beingcrazyasalways.github.io/Suryansh-Portfolio/#projects)** — Suryansh Thakur's playable portfolio. Workshop No. 3 of 8.

An interactive, browser-based training simulator that teaches people to recognise and report phishing emails — using only clearly fictional examples. In the Atlas it is **The Case File**: a detective dossier with folder-tab navigation, redacted bars, EVIDENCE stamps, and typewriter labels on dark panels.

> **Training simulation — fictional examples.** Every brand, sender and link in this project is invented and uses `.example` domains. Nothing here impersonates a real organisation, no link leaves the page, and there are no password or credential fields anywhere. A persistent training banner stays on screen throughout.

> **Languages / 言語:** This trainer is bilingual — use the **EN / 日本語** switcher in the Atlas strip, or open it with `?lang=ja` (English: `?lang=en`). The choice is remembered on this device (`localStorage` key `atlas-lang`). All 10 training emails, red-flag explanations, the guide, checklists and results have parallel Japanese content keyed to the same email/flag ids; scoring, grades and your saved best score behave identically in both languages. / このトレーナーは英語・日本語の2言語対応です。アトラスストリップの **EN / 日本語** スイッチャー、または `?lang=ja` で開いてください（英語は `?lang=en`）。選択はこのデバイスに保存されます（`localStorage` の `atlas-lang`）。10件すべてのトレーニングメール、危険信号の解説、ガイド、チェックリスト、結果には、同じメール／フラグIDに対応する日本語コンテンツがあります。スコア計算、グレード、保存されたベストスコアは両言語で同一に動作します。

## Workshop identity & palette

- **Workshop:** No. 3 — The Case File · Phishing Awareness Trainer
- **Fonts:** Libre Franklin (body/display) + Courier Prime (typewriter labels, stamps, metadata), via Google Fonts
- **Motif:** case-file folder tabs, redacted bars, rotated EVIDENCE stamps, typewriter labels, dashed route dividers
- **Dual theme:** dark "Midnight Atlas" (default) and light "Daylight Atlas", toggled with the **◐ Theme** button in the Atlas strip; your choice persists in `localStorage` (`atlas-theme`)

| Token | Midnight (dark) | Daylight (light) |
|---|---|---|
| Background | `#0B0C0E` | `#FAF8F3` |
| Panel | `#141619` | `#FFFFFF` |
| Raised | `#1C1F23` | `#F1EEE6` |
| Hairline | `#2A2E33` | `#E2DED3` |
| Text | `#EDE9E1` | `#17181A` |
| Muted | `#9BA1A8` | `#5C6268` |
| Accent (Signal Clay) | `#D95F4B` | `#B84A38` |

## What it does

The trainer presents an inbox of **10 sample emails** (a mix of phishing attempts and legitimate messages). For each email, the learner:

1. Reads the message in a realistic inbox view (sender, subject, body, attachments).
2. **Taps suspicious elements** — sender address, links, urgent wording, attachment mentions, greetings — to identify red flags. Links reveal their true destination on hover (desktop) or tap/focus (mobile), just like a real mail client.
3. Chooses a verdict: **"Phishing — Report"** or **"Looks Legit"**, then submits.
4. Gets instant feedback: the correct verdict, which red flags they spotted or missed, false-flag notes, and a plain-language explanation.

At the end, a results screen shows a **Phishing Spotter level/grade**, a **per-category breakdown** (sender spoofing, malicious links, urgency, attachments, generic greetings, unexpected/too-good requests), a round-by-round review, and a **"what to do if you clicked"** safety checklist.

## Campaign context

This project is the interactive trainer version of phishing-awareness campaign work run by **Suryansh Thakur** for a local business (**Jan 2026 – Present**), which used real-life-style phishing email simulations as training material and tracked the team's ability to recognise and report attacks. This trainer turns that campaign material into a self-paced, portfolio-ready web experience. It is framed honestly as a training/portfolio project: all sample emails are fictionalised for safe, public demonstration.

## Features

- **10 fictional inbox simulations** — 6 phishing, 4 legitimate — rendered like real email with sender, subject, body and attachment bars.
- **Red-flag marking** — click/tap sender, links, urgency text, attachments, greetings and request wording before submitting.
- **Link destination reveal** — hover, focus or tap a link to see where it really points (training links go nowhere).
- **Scoring** — +100 for a correct verdict, +25 per correctly identified red flag, −10 per false flag; live score and progress bar.
- **Instant explanations** after every round, including why legitimate mail is trustworthy.
- **Results & grade** — "Phishing Spotter — Level" grade, category breakdown bars with coaching tips, and a full review list.
- **Red Flag Guide (learning mode)** — the 6 classic signs with fictional examples drawn from the quiz.
- **"What to do if you clicked" checklist** — a tick-off incident-response checklist, also available as its own page.
- **Restart & shuffle** questions; **best score saved in `localStorage`** on the device.
- **Accessible** — semantic buttons, visible focus states, `aria-live` feedback, keyboard-friendly flow, and `prefers-reduced-motion` respected.
- **Dual theme (Midnight / Daylight Atlas)**, responsive from phones to large displays, 44px+ touch targets on controls.
- **Safe by design** — persistent "Training simulation — fictional examples" banner, `.example` domains only, zero credential fields.

## Tech used

- Vanilla **HTML5, CSS3 and JavaScript** (no frameworks, no build step). The trainer has no user text inputs; every rendered example comes from built-in fictional data
- Google Fonts (Libre Franklin + Courier Prime) via CDN — the only external requests; a strict Content-Security-Policy meta tag allows only this origin and Google Fonts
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

## Project structure

```
phishing-awareness-trainer/
├── index.html    # Atlas strip, training banner, case-file head, trainer/guide/checklist views
├── style.css     # Dual-theme Midnight/Daylight Atlas styling, folder tabs, stamps, responsive layout
├── theme-init.js # Sets data-theme before paint (stored choice → system preference → dark) and wires the ◐ Theme toggle
├── app.js        # Quiz engine, scoring, guide and checklist rendering (unchanged from the original build)
└── README.md     # This file
```

## Ethics & safety note

This is a **defensive training tool**. All examples use invented brands (e.g. "SecureBank-Verify", "QuickParcel", "MegaRewards") and `.example` domains, which can never resolve to real sites. The samples deliberately avoid real-brand impersonation templates, contain no credential-collection forms (the "reset password" example is a text link in a simulation and is explained as a lure — there is no password input anywhere in the app), and every link is inert. The goal is to build recognition and reporting habits, not to provide reusable phishing material.

## Future scope

- Difficulty levels (obvious → subtle lookalike domains and thread-hijack style lures).
- SMS/"smishing" and voice-phishing ("vishing") scenario packs.
- Team mode: facilitator dashboard with aggregate category scores for a training cohort.
- Localised examples (regional banks, couriers, HR systems — still fictionalised).
- Timed "inbox triage" mode and spaced-repetition review of missed categories.
- Optional export of results (PDF/CSV) for training records.

## Author

**Suryansh Thakur** — B.Tech Computer Science & Engineering (Cyber Security), Lovely Professional University. Portfolio project based on phishing-awareness campaign work (Jan 2026 – Present). Part of [The Builder's Atlas](https://beingcrazyasalways.github.io/Suryansh-Portfolio/#projects).

## Engineering notes

- Scenarios are scored per red-flag category, with a computed maximum score so results stay comparable across shuffled rounds.
- Scenario order is shuffled per attempt; best score persists locally so repeat players can track improvement.
- Feedback is announced through an aria-live region, keeping the trainer usable with a screen reader.
- Email content is localised through a display layer (`locEmail`) while scoring keys stay canonical.

## Licence

MIT — see [LICENSE](LICENSE). Built by [Suryansh Thakur](https://github.com/beingcrazyasalways) as part of [The Builder's Atlas](https://beingcrazyasalways.github.io/Suryansh-Portfolio/).
