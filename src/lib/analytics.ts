/**
 * Privacy-light analytics. Phase 1 logs to the console only.
 *
 * PHASE 2 PLUG-IN POINT:
 *   To send real events, add ONE block inside track() below — e.g.
 *     window.plausible?.(event, { props });           // Plausible
 *     window.gtag?.("event", event, props);           // Google Analytics
 *   No call sites need to change.
 */

export type AnalyticsEvent =
  | "session_start"
  | "phrase_view"
  | "audio_play"
  | "drill_complete"
  | "waitlist_submit"
  | "pay_interest_click";

export function track(
  event: AnalyticsEvent,
  props?: Record<string, unknown>,
): void {
  // eslint-disable-next-line no-console
  console.log(`[track] ${event}`, props ?? {});

  // PHASE 2: forward to your analytics provider here.
  // window.plausible?.(event, { props });
}
