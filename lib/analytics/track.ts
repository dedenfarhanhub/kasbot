"use client";

import type { AnalyticsEventName } from "@/lib/analytics/types";
import { getSessionId } from "@/lib/analytics/session";

const TRACKED_PREFIX = "kasbot_evt_";
const DEBOUNCE_MS = 400;

type QueuedEvent = {
  event: AnalyticsEventName;
  metadata?: Record<string, unknown>;
};

let queue: QueuedEvent[] = [];
let debounceTimer: ReturnType<typeof setTimeout> | null = null;
let flushPromise: Promise<void> | null = null;

function hasTrackedOnce(event: AnalyticsEventName): boolean {
  return localStorage.getItem(`${TRACKED_PREFIX}${event}`) === "1";
}

function markTrackedOnce(event: AnalyticsEventName) {
  localStorage.setItem(`${TRACKED_PREFIX}${event}`, "1");
}

async function flushQueue() {
  if (queue.length === 0) return;

  const batch = [...queue];
  queue = [];

  const { recordEvent } = await import("@/features/analytics/actions");
  const sessionId = getSessionId();
  const page =
    typeof window !== "undefined" ? window.location.pathname : "/";

  await Promise.all(
    batch.map((item) =>
      recordEvent({
        sessionId,
        event: item.event,
        page,
        metadata: item.metadata,
      })
    )
  );
}

function scheduleFlush() {
  if (debounceTimer) clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    debounceTimer = null;
    if (!flushPromise) {
      flushPromise = flushQueue().finally(() => {
        flushPromise = null;
      });
    }
  }, DEBOUNCE_MS);
}

/**
 * Track analytics event once per session (localStorage).
 * Debounced + lazy-loaded server action.
 */
export function track(
  event: AnalyticsEventName,
  metadata?: Record<string, unknown>
) {
  if (typeof window === "undefined") return;
  if (hasTrackedOnce(event)) return;

  markTrackedOnce(event);
  queue.push({ event, metadata });

  const run = () => scheduleFlush();

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(run, { timeout: 2000 });
  } else {
    run();
  }
}

/** Allow re-tracking after successful waitlist (server confirmed) */
export function trackWaitlistSubmitted(metadata?: Record<string, unknown>) {
  if (typeof window === "undefined") return;

  const event: AnalyticsEventName = "waitlist_submitted";
  if (!hasTrackedOnce(event)) {
    markTrackedOnce(event);
    queue.push({ event, metadata });
    scheduleFlush();
  }
}
