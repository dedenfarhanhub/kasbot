import type { WaitlistSource } from "@/lib/analytics/types";

const SOURCE_KEY = "kasbot_waitlist_source";

export function setWaitlistSource(source: Exclude<WaitlistSource, "direct">) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(SOURCE_KEY, source);
}

export function getWaitlistSource(): WaitlistSource {
  if (typeof window === "undefined") return "direct";

  const value = sessionStorage.getItem(SOURCE_KEY);
  if (value === "hero" || value === "pricing" || value === "footer") {
    return value;
  }
  return "direct";
}
