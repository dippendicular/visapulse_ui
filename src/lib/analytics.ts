'use client';
import posthog from 'posthog-js';

let started = false;
/** Analytics is opt-in (docs/12): call only after the user accepts analytics cookies. */
export function startAnalytics() {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (started || !key) return;
  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    capture_pageview: 'history_change',
    persistence: 'localStorage+cookie',
  });
  started = true;
}

type EventMap = {
  cta_click: { location: string; label: string };
  calc_started: { calculatorId: string };
  calc_completed: { calculatorId: string; total: number };
  lead_submitted: { formType: string; sourcePage: string };
  whatsapp_click: { location: string; prefill: string };
};
export function track<E extends keyof EventMap>(event: E, props: EventMap[E]) {
  if (started) posthog.capture(event, props);
}
