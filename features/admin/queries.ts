"use server";

import { createSupabaseAdminClient } from "@/lib/supabase";

export type AdminStats = {
  totalLeads: number;
  totalEvents: number;
  heroClicks: number;
  waitlistSubmits: number;
  conversionRate: number;
  recentWaitlists: {
    id: string;
    name: string;
    phone: string;
    business_type: string;
    source: string;
    created_at: string;
  }[];
};

export async function getAdminStats(): Promise<AdminStats> {
  const supabase = createSupabaseAdminClient();

  const [
    { count: totalLeads },
    { count: totalEvents },
    { count: heroClicks },
    { count: waitlistSubmits },
    { data: recentWaitlists },
  ] = await Promise.all([
    supabase.from("waitlists").select("*", { count: "exact", head: true }),
    supabase.from("events").select("*", { count: "exact", head: true }),
    supabase
      .from("events")
      .select("*", { count: "exact", head: true })
      .eq("event_name", "hero_cta_clicked"),
    supabase
      .from("events")
      .select("*", { count: "exact", head: true })
      .eq("event_name", "waitlist_submitted"),
    supabase
      .from("waitlists")
      .select("id, name, phone, business_type, source, created_at")
      .order("created_at", { ascending: false })
      .limit(20),
  ]);

  const leads = totalLeads ?? 0;
  const hero = heroClicks ?? 0;
  const conversionRate =
    hero > 0 ? Math.round((leads / hero) * 1000) / 10 : leads > 0 ? 100 : 0;

  return {
    totalLeads: leads,
    totalEvents: totalEvents ?? 0,
    heroClicks: hero,
    waitlistSubmits: waitlistSubmits ?? 0,
    conversionRate,
    recentWaitlists: recentWaitlists ?? [],
  };
}
