import { useMemo, useState } from "react";
import { allExamples, allPhrases } from "../content";
import { useProgress } from "../hooks/useProgress";
import { AppShell } from "../components/AppShell";
import { useRouter } from "../router";
import { FlameIcon, TargetIcon } from "../components/Icons";

export function Progress() {
  const { progress, reset, dailyGoal } = useProgress();
  const { navigate } = useRouter();
  const [confirming, setConfirming] = useState(false);

  const totalPhrases = allPhrases.length;
  const totalExamples = allExamples.length;

  const todayCount = progress.todayCount;
  const goalPct = Math.min(100, Math.round((todayCount / dailyGoal) * 100));

  // Mastery = examples that have reached box 3 or higher.
  const mastered = useMemo(
    () =>
      Object.values(progress.cards).filter((c) => c.box >= 3).length,
    [progress.cards],
  );
  const seen = Object.keys(progress.cards).length;

  return (
    <AppShell title="Progress">
      <div className="animate-fade-up space-y-6">
        {/* Daily goal ring */}
        <section className="flex items-center gap-5 rounded-xl2 border border-border bg-surface p-5">
          <GoalRing pct={goalPct} />
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold">Today's goal</p>
            <p className="mt-0.5 text-sm text-muted">
              <span className="tabular-nums text-text">{todayCount}</span> of{" "}
              <span className="tabular-nums">{dailyGoal}</span> drill items
            </p>
            <p className="mt-1 text-xs text-muted">
              {todayCount >= dailyGoal
                ? "Goal reached — nicely done."
                : "Keep going to hit your daily target."}
            </p>
          </div>
        </section>

        {/* Headline stats */}
        <section className="grid grid-cols-2 gap-3">
          <StatCard
            icon={<FlameIcon width={18} height={18} />}
            value={String(progress.streak)}
            label="Day streak"
          />
          <StatCard
            icon={<TargetIcon width={18} height={18} />}
            value={String(progress.phrasesPracticed.length)}
            label="Phrases practiced"
            sub={`of ${totalPhrases}`}
          />
        </section>

        {/* Mastery breakdown */}
        <section className="rounded-xl2 border border-border bg-surface p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Listening mastery
          </h2>
          <div className="mt-4 space-y-4">
            <Meter
              label="Examples seen"
              value={seen}
              total={totalExamples}
              tone="accent"
            />
            <Meter
              label="Reaching recall (box 3+)"
              value={mastered}
              total={totalExamples}
              tone="easy"
            />
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            An example moves up a box each time you catch it. Reaching box 3
            means it's becoming automatic — heard and understood without
            translating.
          </p>
        </section>

        {/* Quick action */}
        <button
          type="button"
          onClick={() => navigate({ name: "drill" })}
          className="w-full rounded-xl2 bg-accent px-5 py-4 text-center font-display text-lg font-semibold text-accent-ink transition hover:opacity-95"
        >
          Start a Reflex Drill
        </button>

        {/* Reset */}
        <section className="pt-2">
          {!confirming ? (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="w-full rounded-xl2 border border-border bg-surface px-5 py-3 text-sm font-medium text-muted transition hover:border-again hover:text-again"
            >
              Reset all progress
            </button>
          ) : (
            <div className="rounded-xl2 border border-again/40 bg-surface p-4">
              <p className="text-sm text-text">
                Erase your streak, history, and all SRS data on this device?
              </p>
              <p className="mt-1 text-xs text-muted">This can't be undone.</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirming(false)}
                  className="rounded-xl2 border border-border bg-surface py-2.5 text-sm font-medium transition hover:border-accent"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    setConfirming(false);
                  }}
                  className="rounded-xl2 bg-again py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
                >
                  Reset
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}

function GoalRing({ pct }: { pct: number }) {
  const r = 30;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <div className="relative h-[76px] w-[76px] shrink-0">
      <svg viewBox="0 0 76 76" className="h-full w-full -rotate-90">
        <circle
          cx="38"
          cy="38"
          r={r}
          fill="none"
          stroke="var(--c-border)"
          strokeWidth="6"
        />
        <circle
          cx="38"
          cy="38"
          r={r}
          fill="none"
          stroke="var(--c-accent)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-display text-base font-semibold tabular-nums">
        {pct}%
      </span>
    </div>
  );
}

function StatCard({
  icon,
  value,
  label,
  sub,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl2 border border-border bg-surface p-5">
      <span className="flex items-center gap-1.5 text-accent">{icon}</span>
      <p className="mt-2 font-display text-3xl font-semibold tabular-nums">
        {value}
        {sub && <span className="ml-1 text-sm font-normal text-muted">{sub}</span>}
      </p>
      <p className="mt-1 text-xs uppercase tracking-wide text-muted">{label}</p>
    </div>
  );
}

function Meter({
  label,
  value,
  total,
  tone,
}: {
  label: string;
  value: number;
  total: number;
  tone: "accent" | "easy";
}) {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  const bar = tone === "easy" ? "bg-easy" : "bg-accent";
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="text-muted">{label}</span>
        <span className="tabular-nums text-text">
          {value}
          <span className="text-muted">/{total}</span>
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-surface-2">
        <div
          className={`h-full rounded-full ${bar}`}
          style={{ width: `${pct}%`, transition: "width 0.6s ease" }}
        />
      </div>
    </div>
  );
}
