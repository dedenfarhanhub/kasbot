import {
  Smartphone,
  NotebookPen,
  BarChart3,
  Bell,
  Receipt,
  Shield,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "@/components/shared/fade-in";

const features = [
  {
    icon: Smartphone,
    title: "Pakai nomor WhatsApp sendiri",
    desc: "Pelanggan tetap chat ke nomor warung Anda, bukan nomor asing.",
  },
  {
    icon: NotebookPen,
    title: "Pencatatan otomatis",
    desc: "Format chat singkat langsung jadi data utang terstruktur.",
  },
  {
    icon: BarChart3,
    title: "Rekap mingguan",
    desc: "Ringkasan utang dan pembayaran tanpa hitung manual.",
  },
  {
    icon: Bell,
    title: "Reminder pelanggan",
    desc: "Pengingat terjadwal supaya tidak lupa menagih.",
  },
  {
    icon: Receipt,
    title: "Riwayat pembayaran",
    desc: "Lacak siapa sudah lunas dan kapan terakhir bayar.",
  },
  {
    icon: Shield,
    title: "Data aman",
    desc: "Data tersimpan rapih dan bisa diputus kapan saja.",
  },
];

export function FeaturesSection() {
  return (
    <section id="fitur" className="section-padding bg-surface dark:bg-surface-dark">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Fitur"
          title="Semua yang warung butuhkan"
          subtitle="Dirancang sederhana untuk pemilik toko dan UMKM."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FadeIn key={feature.title} delay={index * 0.05}>
              <Card className="h-full transition-shadow hover:shadow-card">
                <CardContent className="p-6">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted">{feature.desc}</p>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
