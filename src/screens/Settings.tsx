import { useSettings } from "../hooks/useSettings";
import { AppShell } from "../components/AppShell";
import { isSpeechSupported, speak, stopSpeaking } from "../lib/speech";
import type { Accent, Speed, Theme, UiLang } from "../types";
import { LANG_OPTIONS } from "../i18n";
import { PlayIcon } from "../components/Icons";

const SAMPLE = "Let's circle back on this after we touch base.";

export function Settings() {
  const { settings, update } = useSettings();
  const supported = isSpeechSupported();

  function testVoice() {
    stopSpeaking();
    speak(SAMPLE, { rate: settings.speed, accent: settings.accent });
  }

  return (
    <AppShell title="Settings">
      <div className="animate-fade-up space-y-8">
        {/* Explanation language */}
        <Group
          title="Explanation language"
          hint="The language used for the situation descriptions. The English you're learning never changes."
        >
          <SegmentedControl<UiLang>
            value={settings.lang}
            onChange={(lang) => update({ lang })}
            options={LANG_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
          />
        </Group>

        {/* Accent */}
        <Group
          title="Voice accent"
          hint="Which English voice the drill and examples use."
        >
          <SegmentedControl<Accent>
            value={settings.accent}
            onChange={(accent) => update({ accent })}
            options={[
              { value: "en-US", label: "American", sub: "en-US" },
              { value: "en-GB", label: "British", sub: "en-GB" },
            ]}
          />
        </Group>

        {/* Default speed */}
        <Group
          title="Default speed"
          hint="Playback rate when audio first plays. You can still slow any clip down on the fly."
        >
          <SegmentedControl<Speed>
            value={settings.speed}
            onChange={(speed) => update({ speed })}
            options={[
              { value: 0.75, label: "Slower", sub: "0.75×" },
              { value: 1, label: "Normal", sub: "1×" },
            ]}
          />
        </Group>

        {/* Theme */}
        <Group title="Appearance" hint="Dark is the default for focused listening.">
          <SegmentedControl<Theme>
            value={settings.theme}
            onChange={(theme) => update({ theme })}
            options={[
              { value: "dark", label: "Dark" },
              { value: "light", label: "Light" },
            ]}
          />
        </Group>

        {/* Test voice */}
        <Group title="Test the voice" hint="Hear the current accent and speed.">
          {supported ? (
            <button
              type="button"
              onClick={testVoice}
              className="flex w-full items-center justify-center gap-2 rounded-xl2 border border-border bg-surface px-5 py-3.5 text-sm font-semibold transition hover:border-accent"
            >
              <PlayIcon width={16} height={16} className="text-accent" />
              Play a sample line
            </button>
          ) : (
            <p className="rounded-xl2 border border-border bg-surface px-4 py-3 text-sm text-muted">
              Speech playback isn't supported in this browser. Try the latest
              Chrome, Edge, or Safari.
            </p>
          )}
        </Group>

        <p className="border-t border-border pt-5 text-xs leading-relaxed text-muted">
          Settings are saved on this device only. Voice quality and available
          accents depend on your browser and operating system.
        </p>
      </div>
    </AppShell>
  );
}

function Group({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-base font-semibold">{title}</h2>
      {hint && <p className="mb-3 mt-1 text-sm leading-relaxed text-muted">{hint}</p>}
      <div className={hint ? "" : "mt-3"}>{children}</div>
    </section>
  );
}

type Option<T> = { value: T; label: string; sub?: string };

function SegmentedControl<T extends string | number>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (value: T) => void;
  options: Option<T>[];
}) {
  return (
    <div
      role="radiogroup"
      className="grid gap-2"
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={String(opt.value)}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.value)}
            className={`rounded-xl2 border px-4 py-3 text-center transition ${
              active
                ? "border-accent bg-accent/10 text-text"
                : "border-border bg-surface text-muted hover:border-accent/60"
            }`}
          >
            <span className="block text-sm font-semibold">{opt.label}</span>
            {opt.sub && (
              <span className="mt-0.5 block font-mono text-xs text-muted">
                {opt.sub}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
