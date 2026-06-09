import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Rating } from "../types";
import { DRILL_SESSION_SIZE } from "../config";
import { getExampleMeta } from "../content";
import { localizedPhraseContext } from "../i18n";
import { useProgress } from "../hooks/useProgress";
import { useSpeak } from "../hooks/useSpeak";
import { useSettings } from "../hooks/useSettings";
import { track } from "../lib/analytics";
import { useRouter } from "../router";
import { AppShell } from "../components/AppShell";
import { ListeningOrb } from "../components/ListeningPulse";
import { PlayIcon, RepeatIcon } from "../components/Icons";

type Stage = "intro" | "listening" | "revealed" | "done";

export function Drill() {
  const { buildQueue, recordReview, progress } = useProgress();
  const { settings } = useSettings();
  const { play, stop, isPlaying, supported } = useSpeak();
  const { navigate } = useRouter();

  const [stage, setStage] = useState<Stage>("intro");
  const [queue, setQueue] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [ratings, setRatings] = useState<Rating[]>([]);

  const current = useMemo(
    () => (queue[index] ? getExampleMeta(queue[index]) : undefined),
    [queue, index],
  );

  // Keep a ref to the latest lines so the auto-play effect doesn't re-fire on
  // unrelated state changes.
  const playRef = useRef(play);
  playRef.current = play;

  const startSession = useCallback(() => {
    const q = buildQueue(DRILL_SESSION_SIZE);
    track("session_start", { size: q.length });
    setQueue(q);
    setIndex(0);
    setRatings([]);
    setStage("listening");
  }, [buildQueue]);

  // Auto-play the current item (no text shown) whenever we enter listening on a
  // new index. Triggered after the user's "Begin" gesture, so audio is allowed.
  useEffect(() => {
    if (stage !== "listening" || !current) return;
    const meta = current;
    playRef.current(meta.example.lines, {
      id: meta.example.id,
      rate: settings.speed,
      source: "drill_auto",
    });
    // We intentionally depend on index/stage only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, index]);

  function replay(rate: number) {
    if (!current) return;
    play(current.example.lines, {
      id: current.example.id,
      rate,
      source: "drill_replay",
    });
  }

  function rate(value: Rating) {
    if (!current) return;
    stop();
    recordReview(current.example.id, current.phrase.id, value);
    const nextRatings = [...ratings, value];
    setRatings(nextRatings);

    const isLast = index >= queue.length - 1;
    if (isLast) {
      const correct = nextRatings.filter((r) => r !== "again").length;
      track("drill_complete", {
        reviewed: nextRatings.length,
        accuracy: Math.round((correct / nextRatings.length) * 100),
        rating: value,
      });
      setStage("done");
    } else {
      setIndex((i) => i + 1);
      setStage("listening");
    }
  }

  if (!supported) {
    return (
      <AppShell title="Reflex Drill">
        <UnsupportedAudio />
      </AppShell>
    );
  }

  if (stage === "intro") {
    return (
      <AppShell title="Reflex Drill">
        <div className="flex flex-col items-center gap-6 pt-8 text-center animate-fade-up">
          <ListeningOrb active={false} />
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight">
              Pure listening
            </h1>
            <p className="mx-auto mt-2 max-w-xs text-[15px] leading-relaxed text-muted">
              You'll hear a phrase with no text. Replay or slow it down, then
              reveal and rate how well you caught it. {DRILL_SESSION_SIZE} items.
            </p>
          </div>
          <button
            type="button"
            onClick={startSession}
            className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-ink transition hover:opacity-90"
          >
            <PlayIcon width={18} height={18} /> Begin session
          </button>
        </div>
      </AppShell>
    );
  }

  if (stage === "done") {
    const correct = ratings.filter((r) => r !== "again").length;
    const accuracy = ratings.length
      ? Math.round((correct / ratings.length) * 100)
      : 0;
    return (
      <AppShell title="Session complete">
        <div className="flex flex-col items-center gap-6 pt-6 text-center animate-fade-up">
          <h1 className="font-display text-2xl font-semibold tracking-tight">
            Nicely done.
          </h1>
          <div className="grid w-full grid-cols-3 gap-3">
            <Stat label="Reviewed" value={String(ratings.length)} />
            <Stat label="Accuracy" value={`${accuracy}%`} />
            <Stat label="Streak" value={String(progress.streak)} />
          </div>
          <div className="flex w-full flex-col gap-2">
            <button
              type="button"
              onClick={startSession}
              className="rounded-full bg-accent px-6 py-3 font-semibold text-accent-ink transition hover:opacity-90"
            >
              Practice again
            </button>
            <button
              type="button"
              onClick={() => navigate({ name: "home" })}
              className="rounded-full border border-border px-6 py-3 font-medium text-muted transition hover:text-text"
            >
              Back home
            </button>
          </div>
        </div>
      </AppShell>
    );
  }

  // listening / revealed
  const revealed = stage === "revealed";
  return (
    <AppShell title="Reflex Drill">
      <div className="flex flex-col items-center">
        <p className="text-sm text-muted tabular-nums">
          {index + 1} / {queue.length}
        </p>

        <div className="mt-4">
          <ListeningOrb active={isPlaying} />
        </div>

        {/* Listening controls */}
        {!revealed && (
          <div className="mt-6 flex w-full flex-col items-center gap-3 animate-fade-up">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => replay(settings.speed)}
                className="flex h-11 items-center gap-2 rounded-full border border-border px-5 font-medium transition hover:border-accent"
              >
                <RepeatIcon width={18} height={18} /> Replay
              </button>
              <button
                type="button"
                onClick={() => replay(0.75)}
                className="flex h-11 items-center rounded-full border border-border px-5 font-medium transition hover:border-accent"
              >
                Slower
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                stop();
                setStage("revealed");
              }}
              className="mt-2 w-full max-w-xs rounded-full bg-accent px-6 py-3 font-semibold text-accent-ink transition hover:opacity-90"
            >
              Reveal
            </button>
          </div>
        )}

        {/* Reveal + rate */}
        {revealed && current && (
          <div className="mt-6 w-full animate-fade-up">
            <div className="rounded-xl2 border border-border bg-surface p-5">
              <div className="space-y-1.5">
                {current.example.lines.map((line, i) => (
                  <p key={i} className="text-[15px] leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
              {current.example.linking && (
                <p className="mt-3 font-mono text-xs text-accent">
                  ↪ {current.example.linking}
                </p>
              )}
              <div className="mt-4 border-t border-border pt-3">
                <p className="font-display text-base font-semibold">
                  {current.phrase.phrase}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {localizedPhraseContext(current.phrase, settings.lang)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => replay(settings.speed)}
                className="mt-4 flex items-center gap-2 text-sm font-medium text-accent"
              >
                <RepeatIcon width={16} height={16} /> Play again
              </button>
            </div>

            <p className="mb-2 mt-5 text-center text-sm text-muted">
              How well did you catch it?
            </p>
            <div className="grid grid-cols-3 gap-2">
              <RateButton color="again" label="Again" onClick={() => rate("again")} />
              <RateButton color="good" label="Good" onClick={() => rate("good")} />
              <RateButton color="easy" label="Easy" onClick={() => rate("easy")} />
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl2 border border-border bg-surface px-3 py-4">
      <p className="font-display text-2xl font-semibold tabular-nums">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-wide text-muted">{label}</p>
    </div>
  );
}

function RateButton({
  color,
  label,
  onClick,
}: {
  color: "again" | "good" | "easy";
  label: string;
  onClick: () => void;
}) {
  const ring =
    color === "again"
      ? "hover:border-again text-again"
      : color === "good"
        ? "hover:border-good text-good"
        : "hover:border-easy text-easy";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl2 border border-border bg-surface py-3.5 text-sm font-semibold transition ${ring}`}
    >
      {label}
    </button>
  );
}

function UnsupportedAudio() {
  return (
    <div className="rounded-xl2 border border-border bg-surface p-6 text-center">
      <h2 className="font-display text-lg font-semibold">Audio isn't available</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        This browser doesn't support speech playback. Try the latest Chrome,
        Edge, or Safari to use the Reflex Drill.
      </p>
    </div>
  );
}
