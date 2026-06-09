import { APP_NAME, TAGLINE } from "../config";
import { contexts } from "../content";
import { useProgress } from "../hooks/useProgress";
import { useSettings } from "../hooks/useSettings";
import { localizedContextTitle } from "../i18n";
import { useRouter } from "../router";
import { AppShell } from "../components/AppShell";
import { DemandSignals } from "../components/DemandSignals";
import { ChevronRight, FlameIcon, TargetIcon } from "../components/Icons";

export function Home() {
  const { navigate } = useRouter();
  const { progress } = useProgress();
  const { settings } = useSettings();

  return (
    <AppShell showSettings>
      {/* Hero */}
      <section className="animate-fade-up">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {APP_NAME}
        </p>
        <h1 className="mt-2 font-display text-[2rem] font-semibold leading-tight tracking-tight">
          Understand business English by reflex.
        </h1>
        <p className="mt-2 text-[15px] leading-relaxed text-muted">
          {TAGLINE} Drill high-frequency negotiation phrases until recognition
          is automatic.
        </p>
      </section>

      {/* Primary action: drill */}
      <button
        type="button"
        onClick={() => navigate({ name: "drill" })}
        className="group mt-6 flex w-full items-center justify-between rounded-xl2 bg-accent px-5 py-4 text-left text-accent-ink shadow-sm transition hover:opacity-95"
      >
        <span>
          <span className="block font-display text-lg font-semibold">
            Start Reflex Drill
          </span>
          <span className="text-sm opacity-80">
            Listen first. Reveal. Rate. Repeat.
          </span>
        </span>
        <ChevronRight className="transition group-hover:translate-x-0.5" />
      </button>

      {/* Contexts */}
      <section className="mt-8">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
          Browse by context
        </h2>
        <div className="space-y-3">
          {contexts.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => navigate({ name: "context", id: c.id })}
              className="flex w-full items-center justify-between rounded-xl2 border border-border bg-surface px-5 py-4 text-left transition hover:border-accent"
            >
              <span>
                <span className="block font-display text-lg font-semibold">
                  {c.title}
                </span>
                <span className="text-sm text-muted">
                  {localizedContextTitle(c, settings.lang)}
                </span>
              </span>
              <span className="flex items-center gap-3 text-muted">
                <span className="text-sm tabular-nums">{c.phrases.length}</span>
                <ChevronRight />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Progress glance */}
      <button
        type="button"
        onClick={() => navigate({ name: "progress" })}
        className="mt-6 flex w-full items-center justify-between rounded-xl2 border border-border bg-surface px-5 py-4 text-left transition hover:border-accent"
      >
        <span className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-accent">
            <FlameIcon width={18} height={18} />
            <span className="font-display text-lg font-semibold text-text tabular-nums">
              {progress.streak}
            </span>
          </span>
          <span className="flex items-center gap-1.5 text-accent">
            <TargetIcon width={18} height={18} />
            <span className="font-display text-lg font-semibold text-text tabular-nums">
              {progress.phrasesPracticed.length}
            </span>
          </span>
          <span className="text-sm text-muted">streak · phrases</span>
        </span>
        <ChevronRight className="text-muted" />
      </button>

      {/* Demand signals */}
      <section className="mt-10">
        <DemandSignals />
      </section>

      <p className="mt-8 text-center text-xs text-muted">
        Free · No login · Your progress stays on this device.
      </p>
    </AppShell>
  );
}
