"use client";

import {
  BookX,
  BellOff,
  FileQuestion,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "@/components/shared/fade-in";

const painPoints = [
  { icon: BookX, title: "Buku hilang", desc: "Catatan utang ikut hilang atau basah." },
  { icon: BellOff, title: "Lupa tagih", desc: "Pelanggan terlalu banyak, sulit ingat siapa belum bayar." },
  { icon: FileQuestion, title: "Sulit rekap", desc: "Hitung manual di akhir minggu bikin capek." },
  { icon: TrendingUp, title: "Hutang numpuk", desc: "Tanpa pengingat, utang menumpuk tanpa sadar." },
];

const solutions = [
  "Semua tercatat di chat WhatsApp",
  "Reminder otomatis ke pelanggan",
  "Rekap mingguan siap dibaca",
  "Riwayat utang & bayar rapih",
];

export function ProblemSection() {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          title="Buku catatan vs KasBot"
          subtitle="Masalah yang sering dialami pemilik warung — dan cara yang lebih tenang."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <FadeIn>
            <Card className="h-full border-amber-200/60 bg-amber-50/50 dark:border-amber-900/40 dark:bg-amber-950/20">
              <CardContent className="p-6 pt-6">
                <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-amber-700 dark:text-amber-400">
                  Cara lama — buku catatan
                </p>
                <div className="mb-6 rounded-xl border border-dashed border-amber-300/80 bg-white/60 p-6 dark:border-amber-800 dark:bg-surface-dark/50">
                  <div className="space-y-2 font-mono text-xs text-muted">
                    <p>Budi — rokok — 25rb (?)</p>
                    <p>Siti — indomie — 15rb</p>
                    <p className="line-through opacity-50">??? — 8rb</p>
                    <p className="text-amber-600">... tulisan tidak terbaca</p>
                  </div>
                </div>
                <ul className="space-y-3">
                  {painPoints.map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                      <div>
                        <p className="font-medium">{item.title}</p>
                        <p className="text-sm text-muted">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn delay={0.12}>
            <Card className="h-full border-primary/30 bg-primary/5">
              <CardContent className="p-6 pt-6">
                <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
                  Dengan KasBot
                </p>
                <div className="mb-6 space-y-2 rounded-xl bg-surface p-4 dark:bg-surface-dark">
                  {[
                    { name: "Budi", item: "Rokok", amount: "Rp25.000", status: "belum" },
                    { name: "Siti", item: "Indomie", amount: "Rp15.000", status: "lunas" },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm dark:border-border-dark"
                    >
                      <span>
                        {row.name} — {row.item}
                      </span>
                      <span className="font-medium text-primary">{row.amount}</span>
                    </div>
                  ))}
                </div>
                <ul className="space-y-3">
                  {solutions.map((text) => (
                    <li key={text} className="flex gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                      <p className="text-sm font-medium">{text}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
