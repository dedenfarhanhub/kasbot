export const ANALYTICS_EVENTS = [
  "hero_cta_clicked",
  "waitlist_submitted",
  "pricing_viewed",
  "faq_opened",
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[number];

export type WaitlistSource = "hero" | "pricing" | "footer" | "direct";

export type TrackPayload = {
  event: AnalyticsEventName;
  metadata?: Record<string, unknown>;
  page?: string;
  sessionId?: string;
};
