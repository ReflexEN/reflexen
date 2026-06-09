import { useCallback, useEffect, useRef, useState } from "react";
import { isSpeechSupported, speak, stopSpeaking } from "../lib/speech";
import { useSettings } from "./useSettings";
import { track } from "../lib/analytics";

type PlayOpts = {
  /** Identifier so the UI knows which row/orb is currently playing. */
  id?: string;
  /** Override the global speed (e.g. the "Slower" button uses 0.75). */
  rate?: number;
  /** Where the play came from, for analytics. */
  source?: string;
};

export function useSpeak() {
  const { settings } = useSettings();
  const [playingId, setPlayingId] = useState<string | null>(null);
  const supported = isSpeechSupported();
  const tokenRef = useRef(0);

  const stop = useCallback(() => {
    stopSpeaking();
    setPlayingId(null);
  }, []);

  const play = useCallback(
    (text: string | string[], opts: PlayOpts = {}) => {
      const id = opts.id ?? "anon";
      const rate = opts.rate ?? settings.speed;

      track("audio_play", { id, rate, source: opts.source ?? "unknown" });

      const token = ++tokenRef.current;
      setPlayingId(id);

      speak(text, {
        rate,
        accent: settings.accent,
        onEnd: () => {
          // Ignore stale callbacks if a newer play started.
          if (token === tokenRef.current) setPlayingId(null);
        },
      });
    },
    [settings.speed, settings.accent],
  );

  // Stop any speech when the component using this hook unmounts.
  useEffect(() => () => stopSpeaking(), []);

  return { play, stop, playingId, isPlaying: playingId !== null, supported };
}
