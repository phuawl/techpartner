/**
 * Provider-agnostic event tracking. Safe to call when no analytics provider
 * is configured — it simply does nothing.
 */
type EventProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: EventProps }) => void;
    gtag?: (command: "event", event: string, params?: EventProps) => void;
  }
}

export function trackEvent(event: string, props?: EventProps) {
  if (typeof window === "undefined") return;
  try {
    window.plausible?.(event, props ? { props } : undefined);
    window.gtag?.("event", event, props);
  } catch {
    // Analytics must never break the page.
  }
}
