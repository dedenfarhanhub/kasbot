"use server";

import { createSupabaseClient } from "@/lib/supabase";
import type { AnalyticsEventName } from "@/lib/analytics/types";

export type RecordEventInput = {
  sessionId: string;
  event: AnalyticsEventName;
  page?: string;
  metadata?: Record<string, unknown>;
};

export async function recordEvent(
  input: RecordEventInput
): Promise<{ ok: boolean; error?: string }> {
  try {
    const supabase = createSupabaseClient();

    const { error } = await supabase.from("events").insert({
      session_id: input.sessionId,
      event_name: input.event,
      page: input.page ?? "/",
      metadata: input.metadata ?? {},
    });

    if (error) {
      return { ok: false, error: error.message };
    }

    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Unknown error",
    };
  }
}
