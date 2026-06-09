/**
 * Signature element: a calm "listening pulse". Equalizer bars animate while
 * audio is playing; they rest low when idle. Used inline next to play buttons
 * and as the large focal orb on the Reflex Drill listening screen.
 */

const BAR_DELAYS = ["0ms", "120ms", "240ms", "360ms", "180ms"];

export function ListeningBars({ active }: { active: boolean }) {
  return (
    <span className="inline-flex h-4 items-end gap-[3px]" aria-hidden="true">
      {BAR_DELAYS.map((delay, i) => (
        <span
          key={i}
          className={`w-[3px] rounded-full bg-current ${active ? "eq-bar" : ""}`}
          style={
            active
              ? { height: "100%", animationDelay: delay }
              : { height: "100%", transform: "scaleY(0.35)" }
          }
        />
      ))}
    </span>
  );
}

export function ListeningOrb({ active }: { active: boolean }) {
  return (
    <div className="relative flex h-48 w-48 items-center justify-center">
      {active && (
        <div className="listening-glow absolute inset-0 animate-pulse rounded-full" />
      )}
      <div
        className={`relative flex h-32 w-32 items-center justify-center rounded-full border transition-all duration-500 ${
          active ? "scale-105 border-accent bg-surface-2" : "border-border bg-surface"
        }`}
      >
        <span className="flex h-10 items-end gap-1.5 text-accent">
          {BAR_DELAYS.map((delay, i) => (
            <span
              key={i}
              className={`w-1.5 rounded-full bg-current ${active ? "eq-bar" : ""}`}
              style={
                active
                  ? { height: "100%", animationDelay: delay }
                  : { height: "100%", transform: "scaleY(0.35)" }
              }
            />
          ))}
        </span>
      </div>
    </div>
  );
}
