"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { QrCode, MessageSquare, LineChart } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn } from "@/components/shared/fade-in";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: 1,
    icon: QrCode,
    title: "Scan QR WhatsApp",
    description: "Hubungkan nomor WhatsApp warung Anda dalam hitungan menit.",
  },
  {
    id: 2,
    icon: MessageSquare,
    title: "Catat lewat chat",
    description: "Kirim pesan singkat seperti:",
    example: "Utang #Budi #Rokok #25000",
  },
  {
    id: 3,
    icon: LineChart,
    title: "KasBot urus rekap dan reminder",
    description:
      "Data tersimpan otomatis, pengingat terkirim, rekap mingguan siap dibaca.",
  },
];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section id="cara-kerja" className="section-padding bg-surface dark:bg-surface-dark">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Cara Kerja"
          title="Tiga langkah, langsung jalan"
          subtitle="Tidak perlu aplikasi baru — cukup WhatsApp yang sudah Anda pakai setiap hari."
        />

        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-4">
            {steps.map((step, index) => (
              <FadeIn key={step.id} delay={index * 0.08}>
                <button
                  type="button"
                  onClick={() => setActiveStep(step.id)}
                  className={cn(
                    "w-full rounded-2xl border p-5 text-left transition-all",
                    activeStep === step.id
                      ? "border-primary bg-primary/5 shadow-card"
                      : "border-border bg-background hover:border-primary/40 dark:border-border-dark"
                  )}
                >
                  <div className="flex gap-4">
                    <span
                      className={cn(
                        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                        activeStep === step.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-border/50 text-muted"
                      )}
                    >
                      {step.id}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <step.icon className="h-4 w-4 text-primary" />
                        <h3 className="font-semibold">{step.title}</h3>
                      </div>
                      <p className="mt-1 text-sm text-muted">{step.description}</p>
                      {step.example && (
                        <code className="mt-2 inline-block rounded-md bg-background px-2 py-1 text-xs font-mono text-primary">
                          {step.example}
                        </code>
                      )}
                    </div>
                  </div>
                </button>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.2}>
            <div className="relative rounded-2xl border border-border bg-background p-6 dark:border-border-dark">
              <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-border dark:bg-border-dark" />
              {steps.map((step, index) => (
                <m.div
                  key={step.id}
                  className="relative mb-8 flex gap-6 last:mb-0"
                  animate={{
                    opacity: activeStep === step.id ? 1 : 0.45,
                    scale: activeStep === step.id ? 1 : 0.98,
                  }}
                  transition={{ duration: 0.25 }}
                >
                  <div
                    className={cn(
                      "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 bg-surface transition-colors dark:bg-surface-dark",
                      activeStep === step.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border dark:border-border-dark"
                    )}
                  >
                    <step.icon className="h-5 w-5" />
                  </div>
                  <div className="pt-2">
                    <p className="text-xs font-medium text-primary">
                      Langkah {step.id}
                    </p>
                    <p className="font-semibold">{step.title}</p>
                    {index < steps.length - 1 && (
                      <div className="mt-4 h-px w-full bg-gradient-to-r from-primary/30 to-transparent" />
                    )}
                  </div>
                </m.div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
