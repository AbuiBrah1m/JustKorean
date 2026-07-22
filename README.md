<!-- Built With Love - AbuiBrahim -->
# JustKorean — Learn Korean by Speaking It

JustKorean is a voice-first Korean tutor made especially for Arabic speakers. Instead of turning Korean into another textbook, it puts you inside everyday conversations: introducing yourself, ordering coffee, asking for directions, shopping, making friends, and preparing for a job interview.

You listen, speak, get corrected, and try again. While you talk, the live whiteboard collects useful vocabulary, grammar notes, and corrections so nothing important gets lost.

The interface is Arabic-first and fully RTL, with an English mode available whenever you need it.

## What it feels like

JustKorean uses a cinematic matte-black and deep-red design rather than a standard dashboard. The interface includes subtle glass panels, glowing voice controls, smooth page motion, a custom red scrollbar, and animated learning cards.

The whole website uses enhanced smooth scrolling on desktop. Independent areas such as the conversation history and live whiteboard still scroll naturally on their own. Reduced-motion preferences are respected automatically.

## What you can do

- Practice Korean through live voice conversations.
- Choose between push-to-talk and continuous listening.
- See partial Korean transcripts while speaking.
- Hear the tutor’s Korean replies aloud.
- Press the speaker icon beside Korean words and phrases to hear their pronunciation again.
- Get pronunciation feedback for individual sounds and syllables.
- Retry weak sounds instead of repeating the entire lesson blindly.
- Save vocabulary, corrections, and grammar notes for review.
- Track pronunciation scores and completed scenarios locally.
- Switch instantly between Arabic RTL and English LTR.
- Use the app without paid AI services through its built-in demo fallbacks.

## Built-in scenarios

JustKorean ships with six practical situations:

1. Introducing yourself
2. Ordering food and coffee
3. Airports and directions
4. Shopping
5. Making friends
6. Job interview basics

Each scenario has its own teaching instructions, target phrases, vocabulary, and polite-speech guidance.

## Run it locally

You need Node.js 20.9 or newer and npm 10 or newer. Chrome or Edge is recommended because they currently provide the best browser speech-recognition support.

```bash
unzip JustKorean.zip
cd JustKorean
npm install
cp .env.example .env.local
npm run dev
```

Then open:

```text
http://localhost:3000
```

For a production build:

```bash
npm run typecheck
npm run build
npm run start
```

## Configure `.env.local`

Start by copying `.env.example` to `.env.local`.

### Public or private access

The license system has two clear modes.

**Public website**

```env
LICENSE_KEYS=
```

When the value is empty, JustKorean opens normally and never shows the license screen.

**Private website**

```env
LICENSE_KEYS=MY-FIRST-KEY,MY-SECOND-KEY
LICENSE_SECRET=use-a-long-random-secret-here
```

When one or more keys are present, visitors must enter a valid key. Successful access is stored in a signed, HttpOnly session cookie for 30 days. License keys stay on the server and are never bundled into browser JavaScript.

The included preview key is `SORI-PREVIEW-2026`. Replace it before publishing a private deployment.

## AI services and fallbacks

JustKorean does not use OpenAI and does not require a paid API key.

| Service | What it does | What happens without it |
|---|---|---|
| Browser Web Speech | Live Korean speech recognition | Chrome or Edge provides the best support |
| Gemini | Tutor replies, corrections, vocabulary, and grammar | Scenario-aware demo replies are used |
| ElevenLabs | Premium Korean tutor voice | The browser’s `ko-KR` speech voice is used |
| AssemblyAI | Optional recorded-audio transcription | Live browser recognition remains the primary path |

All provider keys are read on the server. The client communicates only with JustKorean’s own API routes.

## How the voice lesson works

1. You choose a scenario and see the target Korean phrase.
2. Browser speech recognition listens in `ko-KR` and displays partial results live.
3. The final transcript is compared with the target phrase.
4. JustKorean scores the pronunciation and highlights strong and weak syllables.
5. The tutor generates a short Korean reply, romanization, Arabic translation, correction, vocabulary, and grammar note.
6. ElevenLabs speaks the reply when configured; otherwise the browser’s Korean voice takes over.
7. New learning cards appear on the live whiteboard and can be saved for later.

The speaker buttons use the same voice fallback chain, so learners can replay a Korean word even when no ElevenLabs key is configured.

## Pronunciation scoring, in plain language

Korean syllables contain smaller sound units: an opening consonant, a vowel, and sometimes a final consonant. JustKorean breaks the target Hangul and the recognized speech into those units.

It then aligns both sound sequences with a dynamic-programming algorithm. Exact matches receive full credit, missing sounds are marked as deletions, and substitutions receive partial credit when the sounds are naturally close, such as `g/k`, `d/t`, `b/p`, `j/ch`, or `r/l`.

The result becomes:

- an overall pronunciation score;
- a color for each Korean syllable;
- a list of weak phonemes;
- and a focused “say it again” action.

This is a transparent text-forced-alignment approach rather than a hidden random score. Recognition quality still affects the result, but the scoring module is isolated so a future acoustic model can replace or extend it cleanly.

## Your progress stays on your device

Pronunciation attempts, saved whiteboard cards, completed scenarios, and language preference are stored in `localStorage`. No database is required, and clearing browser storage removes the local progress.

The state layer is intentionally separated from the UI, so a real database can be connected later without rebuilding the experience.

## Project structure

```text
JustKorean/
├─ app/
│  ├─ api/                 Chat, TTS, STT, status, and license routes
│  ├─ learn/               Live tutor screen
│  ├─ license/             Private-access screen
│  ├─ review/              Progress and saved cards
│  └─ page.tsx             Marketing landing page
├─ components/             Voice UI, whiteboard, audio buttons, smooth scrolling
├─ lib/
│  ├─ ai/                  Swappable AI provider contracts
│  ├─ i18n/                Arabic and English dictionaries
│  ├─ pronunciation/       Hangul decomposition and alignment scoring
│  └─ realtime/            WebSocket client
├─ store/                  Local Zustand progress store
├─ styles/                 Design tokens, responsive UI, custom scrollbars
├─ middleware.ts           Public/private license behavior
├─ server.mjs              Next.js and same-origin WebSocket server
├─ .env.example
└─ package.json
```

## A few practical notes

- Microphone access works on `localhost` or HTTPS.
- Arabic is the first-run language; the selected language is remembered locally.
- The enhanced scroll motion is skipped when the device requests reduced motion.
- `npm run dev` uses the included custom server because WebSocket upgrades need access to the underlying HTTP server.
- Gemini model availability can change over time. If `gemini-1.5-flash` is unavailable for your account, update `GEMINI_MODEL` without changing the source code.
- For a private production deployment, always replace the example license key and secret.

---

Built with love by **AbuiBrahim**.
