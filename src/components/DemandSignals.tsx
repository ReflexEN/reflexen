import { useState } from "react";
import { FEATURES } from "../config";
import { track } from "../lib/analytics";
import { KEYS, readJSON, writeJSON } from "../lib/storage";
import { CheckIcon } from "./Icons";

type PollChoice = "yes" | "maybe" | "no";

export function DemandSignals() {
  return (
    <div className="space-y-3">
      {FEATURES.waitlist && <Waitlist />}
      {FEATURES.payPoll && <PayPoll />}
    </div>
  );
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function Waitlist() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(
    () => readJSON<string | null>(KEYS.waitlist, null) != null,
  );

  function submit() {
    if (!isValidEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError(null);
    // PHASE 2: POST this email to your backend / mailing list instead.
    writeJSON(KEYS.waitlist, email);
    track("waitlist_submit", { email });
    setDone(true);
  }

  if (done) {
    return (
      <div className="flex items-center gap-3 rounded-xl2 border border-border bg-surface p-4">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-easy/20 text-easy">
          <CheckIcon width={18} height={18} />
        </span>
        <p className="text-sm text-muted">
          You're on the list. We'll let you know when premium voices arrive.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl2 border border-border bg-surface p-4">
      <h3 className="font-display text-base font-semibold">
        Be first to hear natural voices
      </h3>
      <p className="mt-1 text-sm text-muted">
        Join the waitlist for premium human-recorded audio.
      </p>
      <div className="mt-3 flex gap-2">
        <label className="sr-only" htmlFor="waitlist-email">
          Email address
        </label>
        <input
          id="waitlist-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          className="min-w-0 flex-1 rounded-full border border-border bg-bg px-4 py-2.5 text-sm outline-none placeholder:text-muted focus:border-accent"
        />
        <button
          type="button"
          onClick={submit}
          className="shrink-0 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition hover:opacity-90"
        >
          Notify me
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-again">{error}</p>}
    </div>
  );
}

function PayPoll() {
  const [choice, setChoice] = useState<PollChoice | null>(() =>
    readJSON<PollChoice | null>(KEYS.payPoll, null),
  );

  function vote(value: PollChoice) {
    setChoice(value);
    writeJSON(KEYS.payPoll, value);
    track("pay_interest_click", { choice: value });
  }

  const options: { value: PollChoice; label: string }[] = [
    { value: "yes", label: "Yes" },
    { value: "maybe", label: "Maybe" },
    { value: "no", label: "No" },
  ];

  return (
    <div className="rounded-xl2 border border-border bg-surface p-4">
      <h3 className="font-display text-base font-semibold">
        Would you pay for a premium version?
      </h3>
      <p className="mt-1 text-sm text-muted">
        {choice
          ? "Thanks — your answer helps shape what we build next."
          : "One tap. Helps us decide what to build."}
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {options.map((o) => {
          const selected = choice === o.value;
          return (
            <button
              key={o.value}
              type="button"
              onClick={() => vote(o.value)}
              aria-pressed={selected}
              className={`rounded-full border px-3 py-2.5 text-sm font-medium transition ${
                selected
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-border bg-bg text-text hover:border-accent"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
