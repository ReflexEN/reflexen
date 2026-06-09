import { useEffect, useState } from "react";
import type { Example, Speed } from "../types";
import { getPhrase } from "../content";
import { localizedPhraseContext } from "../i18n";
import { useSpeak } from "../hooks/useSpeak";
import { useSettings } from "../hooks/useSettings";
import { track } from "../lib/analytics";
import { AppShell } from "../components/AppShell";
import { ListeningBars } from "../components/ListeningPulse";
import {
  EyeIcon,
  EyeOffIcon,
  PlayIcon,
  RepeatIcon,
} from "../components/Icons";

export function PhraseDetail({ id }: { id: string }) {
  const found = getPhrase(id);
  const { settings } = useSettings();
  const { play, playingId } = useSpeak();
  const [hideEnglish, setHideEnglish] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (found) track("phrase_view", { phraseId: id });
  }, [id, found]);

  if (!found) {
    return (
      <AppShell title="Not found">
        <p className="text-muted">That phrase doesn't exist.</p>
      </AppShell>
    );
  }

  const { phrase } = found;

  return (
    <AppShell title={phrase.phrase}>
      {/* Headword + concept */}
      <section className="animate-fade-up">
        <h1 className="font-display text-[1.7rem] font-semibold leading-tight tracking-tight">
          {phrase.phrase}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed">{phrase.coreConcept}</p>
        <p className="mt-2 rounded-lg border-l-2 border-accent bg-surface px-3 py-2 text-sm leading-relaxed text-muted">
          {localizedPhraseContext(phrase, settings.lang)}
        </p>
      </section>

      {/* Self-test toggle */}
      <div className="mt-6 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
          Examples
        </h2>
        <button
          type="button"
          onClick={() => {
            setHideEnglish((v) => !v);
            setRevealed({});
          }}
          aria-pressed={hideEnglish}
          className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
            hideEnglish
              ? "border-accent bg-accent text-accent-ink"
              : "border-border bg-surface text-muted hover:text-text"
          }`}
        >
          {hideEnglish ? <EyeOffIcon width={15} height={15} /> : <EyeIcon width={15} height={15} />}
          Hide English
        </button>
      </div>

      <div className="mt-3 space-y-3">
        {phrase.examples.map((ex, idx) => (
          <ExampleRow
            key={ex.id}
            example={ex}
            index={idx}
            hidden={hideEnglish && !revealed[ex.id]}
            isPlaying={playingId === ex.id}
            defaultRate={settings.speed}
            onPlay={(rate) => {
              setRevealed((r) => ({ ...r, [ex.id]: true }));
              play(ex.lines, { id: ex.id, rate, source: "phrase_detail" });
            }}
          />
        ))}
      </div>
    </AppShell>
  );
}

function ExampleRow({
  example,
  index,
  hidden,
  isPlaying,
  defaultRate,
  onPlay,
}: {
  example: Example;
  index: number;
  hidden: boolean;
  isPlaying: boolean;
  defaultRate: Speed;
  onPlay: (rate: number) => void;
}) {
  const [rate, setRate] = useState<Speed>(defaultRate);

  return (
    <div className="rounded-xl2 border border-border bg-surface p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          {hidden ? (
            <p className="select-none text-sm italic text-muted">
              Tap play, then listen. Reveal by playing.
            </p>
          ) : (
            <div className="space-y-1">
              {example.lines.map((line, i) => (
                <p key={i} className="text-[15px] leading-relaxed">
                  {line}
                </p>
              ))}
            </div>
          )}
          {example.linking && !hidden && (
            <p className="mt-2 font-mono text-xs text-accent">
              ↪ {example.linking}
            </p>
          )}
        </div>
        <span className="font-display text-sm text-muted tabular-nums">
          {index + 1}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPlay(rate)}
          aria-label={`Play example ${index + 1}`}
          className="flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-accent-ink transition hover:opacity-90"
        >
          {isPlaying ? <ListeningBars active /> : <PlayIcon width={16} height={16} />}
          Play
        </button>
        <button
          type="button"
          onClick={() => onPlay(rate)}
          aria-label={`Repeat example ${index + 1}`}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition hover:border-accent hover:text-text"
        >
          <RepeatIcon width={17} height={17} />
        </button>

        {/* Speed toggle: 0.75x / 1x */}
        <div className="ml-auto flex rounded-full border border-border p-0.5 text-xs">
          {[0.75, 1].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setRate(s as Speed)}
              aria-pressed={rate === s}
              className={`rounded-full px-2.5 py-1.5 font-medium transition ${
                rate === s ? "bg-accent text-accent-ink" : "text-muted hover:text-text"
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
