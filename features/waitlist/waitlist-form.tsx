"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { submitWaitlist } from "@/features/waitlist/actions";
import { getWaitlistSource } from "@/lib/analytics/waitlist-source";
import { trackWaitlistSubmitted } from "@/lib/analytics/track";
import { isValidIndonesianPhone } from "@/lib/validation/phone";

const schema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  whatsapp: z
    .string()
    .min(1, "Nomor WhatsApp wajib diisi")
    .refine(isValidIndonesianPhone, {
      message: "Format nomor Indonesia tidak valid (contoh: 08123456789)",
    }),
  businessType: z.string().min(2, "Isi jenis usaha"),
});

type FormData = z.infer<typeof schema>;

export function WaitlistForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const lockedRef = useRef(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    if (lockedRef.current || isSubmitting) return;

    setSubmitError(null);
    lockedRef.current = true;

    const result = await submitWaitlist({
      name: data.name,
      phone: data.whatsapp,
      businessType: data.businessType,
      source: getWaitlistSource(),
    });

    if (!result.ok) {
      lockedRef.current = false;
      setSubmitError(result.error);
      return;
    }

    trackWaitlistSubmitted({ source: getWaitlistSource() });
    reset();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Card className="border-primary/30 bg-primary/5">
        <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
          <CheckCircle2 className="h-12 w-12 text-primary" />
          <p className="text-lg font-semibold">
            Terima kasih, kami akan hubungi saat akses dibuka.
          </p>
          <p className="text-sm text-muted">
            Data Anda tersimpan. Tim KasBot akan menghubungi via WhatsApp.
          </p>
        </CardContent>
      </Card>
    );
  }

  const disabled = isSubmitting || lockedRef.current;

  return (
    <Card>
      <CardContent className="p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nama</Label>
            <Input
              id="name"
              placeholder="Nama pemilik warung"
              disabled={disabled}
              {...register("name")}
            />
            {errors.name && (
              <p className="text-xs text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="whatsapp">WhatsApp</Label>
            <Input
              id="whatsapp"
              placeholder="08xxxxxxxxxx"
              disabled={disabled}
              {...register("whatsapp")}
            />
            {errors.whatsapp && (
              <p className="text-xs text-red-600">{errors.whatsapp.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="businessType">Jenis usaha</Label>
            <Input
              id="businessType"
              placeholder="Warung sembako, kopi, dll."
              disabled={disabled}
              {...register("businessType")}
            />
            {errors.businessType && (
              <p className="text-xs text-red-600">
                {errors.businessType.message}
              </p>
            )}
          </div>

          {submitError && (
            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          <Button type="submit" className="w-full" size="lg" disabled={disabled}>
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Mengirim...
              </>
            ) : (
              "Saya Mau Coba"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
