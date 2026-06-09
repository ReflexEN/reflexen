# ReflexEN

**Hear it. Get it. No translation.**

A mobile-first web app that trains instant English listening reflexes for
business and negotiation. Built for people with already-strong English who want
to understand native phrases *by concept* — without translating in their head.

- 31 high-frequency phrases across 3 contexts, each with 5 spoken mini-dialogues
- A **Reflex Drill** (listen first, reveal, self-rate) backed by a lightweight
  Leitner spaced-repetition system
- 100% free, no login, no backend. Audio uses the browser's built-in speech
  engine; all progress stays in `localStorage` on the device.

---

## Run it locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

Other scripts:

```bash
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
npm run typecheck  # type-check only
```

---

## Deploy free

The app is fully static (everything in `dist/` after `npm run build`), so any
static host works on its free tier. `vite.config.ts` sets `base: "./"`, so it
runs from any path or subfolder without changes.

**Vercel** — import the repo, framework preset “Vite”. Build command
`npm run build`, output directory `dist`. Done.

**Netlify** — “Add new site → Import”. Build command `npm run build`, publish
directory `dist`.

**GitHub Pages** — run `npm run build`, then publish the `dist/` folder (e.g.
via the `gh-pages` package or an Actions workflow). Because `base` is relative,
it works under `https://<user>.github.io/<repo>/` with no extra config.

---

## Edit or expand the content

All learning content lives in **`src/content.ts`** — nothing else needs to be
touched to add phrases.

The data model (`src/types.ts`):

- A `Context` has an `id`, `title` (EN), `titleVi` (VI), and a list of `Phrase`s.
- A `Phrase` has a `phrase` headword, a `coreConcept` (simple EN explanation),
  a `vietContext` (one Vietnamese sentence), and **exactly 5** `Example`s.
- An `Example` has an `id`, `lines` (the 2 spoken lines, e.g. `"A: …"`,
  `"B: …"`), and an optional `linking` connected-speech tip.

To add a phrase, copy an existing block, give it a unique `id`, and add 5
examples with unique ids. To add a whole context, define it and append it to the
`contexts` array at the bottom of the file. Keep ids unique — they're used as
SRS keys in `localStorage`.

> Content note: the original brief said “30 phrases,” but Context 3 lists 12
> items, so the seed set is **31** phrases total (debates: 9, facilitating: 10,
> idioms: 12). All 31 are included, each with 5 examples.

## Languages (explanation layer)

The English content is shared by everyone. Only the *explanation* layer — the
one-line situation description and the context subtitles — is translated. All
translations live in **`src/i18n.ts`** (Vietnamese is the canonical text and
stays in `content.ts`).

Currently enabled: **Vietnamese** and **Korean**. The Korean is a first-draft
(machine-assisted) translation and should be reviewed by a native speaker — to
fix any line, just edit its Korean string in `src/i18n.ts`.

To **add Japanese** (or any language) later:
1. In `src/i18n.ts`, add a `ja: "…"` entry to each context title and to every
   phrase id.
2. Uncomment the `{ value: "ja", label: "日本語" }` line in `LANG_OPTIONS`.

Users pick their language under **Settings → Explanation language**; anything
not yet translated falls back to Vietnamese automatically.

---

## How the pieces fit

```
src/
  config.ts            App name, FEATURES flags, isPremium, goal/session sizes
  content.ts           ALL learning content (edit here)
  types.ts             Shared types
  router.tsx           Tiny stack-based router (no dependency)
  lib/
    speech.ts          speak() — the SINGLE audio entry point
    storage.ts         localStorage helpers (Supabase plug-in point)
    srs.ts             Leitner box logic
    analytics.ts       track() — console now, Plausible/GA later
  hooks/
    useSettings.tsx    accent / speed / theme, persisted
    useProgress.tsx    SRS cards, streak, daily count, queue builder
    useSpeak.ts        component-facing play/stop wrapper around speak()
  components/          AppShell, Icons, ListeningPulse, Paywall, DemandSignals
  screens/             Home, ContextView, PhraseDetail, Drill, Progress, Settings
```

**Audio** always goes through `speak()` in `src/lib/speech.ts`. Components never
call the speech API directly — they use the `useSpeak` hook. This is what makes
swapping in premium MP3 audio a one-file change later.

---

## Going Premium (Phase 2 checklist)

Phase 1 is architected so Phase 2 is mostly flipping flags and filling in
clearly-marked plug-in points. Nothing below requires rewriting screens.

**1. Turn gating on**
- `src/config.ts`: set `FEATURES.gating = true`.
- `src/config.ts`: stop hard-coding `isPremium = true`; derive it from real
  subscription state (see step 3).
- Wrap any premium screen/section in the existing `<Paywall>`
  (`src/components/Paywall.tsx`) — it already renders children when unlocked and
  shows an upgrade overlay when not.

**2. Premium MP3 audio (natural voices)**
- `src/lib/speech.ts`: replace the **body** of `speak()` with MP3 playback
  (the function signature stays identical, so no component changes). The
  Web-Speech path can stay as the free fallback.
- `src/config.ts`: set `FEATURES.mp3Audio = true`.
- Add an audio-url field to `Example` in `src/types.ts` / `src/content.ts` if
  you pre-generate per-line clips.

**3. Auth + cloud progress sync (Supabase)**
- `src/lib/storage.ts`: the read/write helpers are the single sync point —
  mirror writes to Supabase and hydrate on load (plug-in comment is in the file).
- `src/config.ts`: set `FEATURES.cloudSync = true`.
- Source `isPremium` from the authenticated user's subscription record.

**4. Subscriptions (Stripe)**
- Add a checkout call in `Paywall.tsx`'s upgrade button.
- On successful webhook, mark the user premium in Supabase; `isPremium` then
  reflects it automatically via step 3.

**5. Wire analytics**
- `src/lib/analytics.ts`: `track()` logs to console today. Point it at
  Plausible or GA. Events already fired: `session_start`, `phrase_view`,
  `audio_play`, `drill_complete`, `waitlist_submit`, `pay_interest_click`.

---

## Notes & limitations

- **Voice quality varies.** Phase 1 uses the browser's built-in
  `speechSynthesis`. Available voices and their naturalness depend on the
  browser and OS. Chrome, Edge, and Safari work best; if speech is unsupported,
  the drill shows a graceful fallback message.
- Progress is per-device (localStorage). Clearing site data resets it.
- No tracking or network calls in Phase 1 beyond loading web fonts.
