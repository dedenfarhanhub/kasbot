"use server";

import { createSupabaseClient } from "@/lib/supabase";
import {
  isValidIndonesianPhone,
  normalizeIndonesianPhone,
} from "@/lib/validation/phone";
import type { WaitlistSource } from "@/lib/analytics/types";

export type SubmitWaitlistInput = {
  name: string;
  phone: string;
  businessType: string;
  source: WaitlistSource;
};

export type SubmitWaitlistResult =
  | { ok: true }
  | { ok: false; error: string; code?: "duplicate" | "validation" };

export async function submitWaitlist(
  input: SubmitWaitlistInput
): Promise<SubmitWaitlistResult> {
  const name = input.name?.trim();
  const businessType = input.businessType?.trim();

  if (!name) {
    return { ok: false, error: "Nama wajib diisi", code: "validation" };
  }

  if (!businessType || businessType.length < 2) {
    return {
      ok: false,
      error: "Jenis usaha wajib diisi",
      code: "validation",
    };
  }

  if (!isValidIndonesianPhone(input.phone)) {
    return {
      ok: false,
      error: "Format nomor WhatsApp tidak valid (contoh: 08123456789)",
      code: "validation",
    };
  }

  const phone = normalizeIndonesianPhone(input.phone);
  const source = input.source ?? "direct";

  try {
    const supabase = createSupabaseClient();

    const { data: existing } = await supabase
      .from("waitlists")
      .select("id")
      .eq("phone", phone)
      .maybeSingle();

    if (existing) {
      return {
        ok: false,
        error: "Nomor ini sudah terdaftar di waitlist",
        code: "duplicate",
      };
    }

    const { error } = await supabase.from("waitlists").insert({
      name,
      phone,
      business_type: businessType,
      source,
    });

    if (error) {
      if (error.code === "23505") {
        return {
          ok: false,
          error: "Nomor ini sudah terdaftar di waitlist",
          code: "duplicate",
        };
      }
      return { ok: false, error: error.message };
    }

    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Gagal menyimpan data",
    };
  }
}
