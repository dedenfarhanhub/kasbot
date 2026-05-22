"use client";

import { TrackedCtaLink } from "@/components/analytics/tracked-cta-link";
import Link from "next/link";
import { m } from "framer-motion";
import {
  Clock,
  Smartphone,
  Zap,
  BarChart3,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PhoneMockup } from "@/components/shared/phone-mockup";
import { WhatsAppBubble } from "@/components/shared/whatsapp-bubble";
import { FadeIn } from "@/components/shared/fade-in";

const floatingBadges = [
  { icon: Smartphone, text: "Tidak perlu install aplikasi" },
  { icon: Zap, text: "Pakai nomor WA sendiri" },
  { icon: Clock, text: "Setup < 5 menit" },
];

export function HeroSection() {
  return (
    <section className="section-padding overflow-hidden pb-24 md:pb-16">
      <div className="container-narrow">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn className="text-center lg:text-left">
            <Badge variant="accent" className="mb-4">
              Akses awal terbatas
            </Badge>
            <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Kasbon Warung Jadi Rapih Cukup Lewat WhatsApp
            </h1>
            <p className="mt-4 text-base text-muted sm:text-lg">
              Catat utang pelanggan, kirim pengingat otomatis, dan lihat rekap
              mingguan tanpa buka buku catatan.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Button asChild size="lg">
                <TrackedCtaLink
                  href="#daftar"
                  source="hero"
                  trackHeroCta
                >
                  Coba Gratis
                </TrackedCtaLink>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#demo">Lihat Demo</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
              {floatingBadges.map((item, i) => (
                <m.div
                  key={item.text}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <Badge variant="outline" className="gap-1.5 py-1.5">
                    <item.icon className="h-3.5 w-3.5 text-primary" />
                    {item.text}
                  </Badge>
                </m.div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="relative">
            <div className="relative flex justify-center">
              <PhoneMockup>
                <div className="bg-[#075E54] px-3 py-3 text-white">
                  <p className="text-xs font-semibold">KasBot — Warung Bu Siti</p>
                </div>
                <div className="space-y-2 p-3">
                  <WhatsAppBubble
                    sender="user"
                    message="Utang #Budi #Rokok #25000"
                    time="09:12"
                  />
                  <WhatsAppBubble
                    sender="bot"
                    message="✅ Tersimpan\nBudi — Rokok — Rp25.000"
                    time="09:12"
                  />
                  <WhatsAppBubble
                    sender="user"
                    message="Rekap"
                    time="09:15"
                  />
                  <WhatsAppBubble
                    sender="bot"
                    message="📊 Minggu ini: 8 utang, total Rp187.000"
                    time="09:15"
                  />
                </div>
              </PhoneMockup>

              <m.div
                className="absolute -right-2 top-8 hidden rounded-xl border border-border bg-surface p-3 shadow-card dark:border-border-dark dark:bg-surface-dark sm:block"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2 text-xs font-medium">
                  <BarChart3 className="h-4 w-4 text-primary" />
                  Rekap mingguan
                </div>
              </m.div>

              <m.div
                className="absolute -left-4 bottom-16 hidden rounded-xl border border-border bg-surface p-3 shadow-card dark:border-border-dark dark:bg-surface-dark sm:block"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2 text-xs font-medium">
                  <Bell className="h-4 w-4 text-accent" />
                  Reminder otomatis
                </div>
              </m.div>
            </div>

            <div className="mx-auto mt-6 max-w-xs rounded-xl border border-border bg-surface p-3 dark:border-border-dark dark:bg-surface-dark">
              <p className="mb-2 text-xs font-semibold text-muted">Dashboard</p>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  { label: "Utang aktif", value: "12" },
                  { label: "Lunas minggu ini", value: "5" },
                  { label: "Total", value: "Rp340rb" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg bg-primary/5 px-2 py-2"
                  >
                    <p className="text-sm font-bold text-primary">{stat.value}</p>
                    <p className="text-[10px] text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
