import type { Accent } from "../types";

/**
 * The ONE audio entry point for the whole app.
 *
 * Every component calls speak()/stopSpeaking() and nothing else, so Phase 2 can
 * replace the BODY of speak() with MP3 playback (premium natural voices) without
 * touching a single component.
 *
 * PHASE 2 PLUG-IN POINT (MP3):
 *   if (FEATURES.mp3Audio) {
 *     // look up a pre-generated file by a stable key, then:
 *     audioEl.playbackRate = rate;
 *     audioEl.src = urlForLine(text, accent);
 *     await audioEl.play();
 *     return;
 *   }
 *   The component-facing API (speak/stopSpeaking/isSpeechSupported) stays identical.
 */

let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesReady = false;

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

/**
 * Voices load asynchronously in many browsers. We warm a cache and listen for
 * the onvoiceschanged event so the first play isn't silent.
 */
export function primeVoices(): void {
  if (!isSpeechSupported()) return;
  const load = () => {
    const v = window.speechSynthesis.getVoices();
    if (v.length) {
      cachedVoices = v;
      voicesReady = true;
    }
  };
  load();
  window.speechSynthesis.onvoiceschanged = load;
}

function pickVoice(accent: Accent): SpeechSynthesisVoice | undefined {
  const voices = voicesReady
    ? cachedVoices
    : window.speechSynthesis.getVoices();
  if (!voices.length) return undefined;

  // Prefer an exact accent match, then any English voice, then anything.
  const exact = voices.find((v) => v.lang === accent);
  if (exact) return exact;
  const langPrefix = accent.split("-")[0];
  const sameLang = voices.find((v) => v.lang?.startsWith(langPrefix));
  return sameLang ?? voices[0];
}

/**
 * Strip the "A:" / "B:" speaker tags before speaking, and keep the two lines
 * as separate utterances so we get a natural pause between speakers.
 */
function cleanLine(line: string): string {
  return line.replace(/^\s*[A-Z]\s*:\s*/, "").trim();
}

export type SpeakOptions = {
  rate?: number; // 0.75 | 1 typically
  accent?: Accent; // defaults to en-US
  onStart?: () => void;
  onEnd?: () => void;
};

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
}

/**
 * Speak one or more lines. Cancels any ongoing speech first. Accepts a single
 * string or an array of lines (dialogue) — lines are queued with a brief gap.
 */
export function speak(text: string | string[], opts: SpeakOptions = {}): void {
  const { rate = 1, accent = "en-US", onStart, onEnd } = opts;

  if (!isSpeechSupported()) {
    // Graceful no-op; the UI surfaces an unsupported message separately.
    onEnd?.();
    return;
  }

  // Always cancel ongoing speech before a new play.
  window.speechSynthesis.cancel();

  const rawLines = Array.isArray(text) ? text : [text];
  const lines = rawLines.map(cleanLine).filter(Boolean);
  if (!lines.length) {
    onEnd?.();
    return;
  }

  const voice = pickVoice(accent);
  let started = false;

  lines.forEach((line, idx) => {
    const u = new SpeechSynthesisUtterance(line);
    u.lang = accent;
    u.rate = rate;
    u.pitch = 1;
    if (voice) u.voice = voice;

    if (idx === 0) {
      u.onstart = () => {
        if (!started) {
          started = true;
          onStart?.();
        }
      };
    }
    if (idx === lines.length - 1) {
      u.onend = () => onEnd?.();
    } else {
      // Small trailing pause between dialogue lines for natural rhythm.
      u.onend = () => {
        /* gap handled by separate utterances + browser scheduling */
      };
    }

    window.speechSynthesis.speak(u);
  });
}
