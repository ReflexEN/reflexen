import type { ReactNode } from "react";
import { FEATURES, isPremium } from "../config";

/**
 * Phase 2 gating wrapper.
 *
 * Usage anywhere you want to gate a feature:
 *   <Paywall>{ ...premium content... }</Paywall>
 *
 * PHASE 1: FEATURES.gating is false and isPremium is true, so this always
 * renders children. To turn on monetization in Phase 2:
 *   1. set FEATURES.gating = true in config.ts
 *   2. derive isPremium from real subscription state (Stripe/Supabase)
 * No call sites change.
 */
export function Paywall({
  children,
  feature = "this feature",
}: {
  children: ReactNode;
  feature?: string;
}) {
  if (!FEATURES.gating || isPremium) return <>{children}</>;

  return (
    <div className="relative overflow-hidden rounded-xl2 border border-border bg-surface p-6 text-center">
      <div className="pointer-events-none absolute inset-0 select-none opacity-30 blur-sm">
        {children}
      </div>
      <div className="relative flex flex-col items-center gap-3 py-8">
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-ink">
          Premium
        </span>
        <p className="max-w-xs text-sm text-muted">
          Unlock {feature} with ReflexEN Premium — natural human voices and
          unlimited drills.
        </p>
        {/* PHASE 2: wire this button to Stripe Checkout. */}
        <button
          type="button"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:opacity-90"
        >
          Go Premium
        </button>
      </div>
    </div>
  );
}
