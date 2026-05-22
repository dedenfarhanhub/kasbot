import { PricingViewTracker } from "@/components/analytics/pricing-view-tracker";
import { TrackedCtaLink } from "@/components/analytics/tracked-cta-link";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/shared/fade-in";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Gratis",
    price: "Rp0",
    period: "/bulan",
    description: "Cocok untuk mulai mencatat",
    features: ["50 transaksi", "1 nomor WhatsApp", "Pencatatan dasar"],
    cta: "Daftar Sekarang",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "Rp49rb",
    period: "/bulan",
    description: "Untuk warung yang sibuk",
    features: [
      "Transaksi unlimited",
      "Auto reminder",
      "Laporan lengkap",
      "Prioritas dukungan",
    ],
    cta: "Daftar Sekarang",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Untuk jaringan toko",
    features: ["Multi cabang", "Integrasi khusus", "SLA dedicated"],
    cta: "Hubungi Kami",
    highlighted: false,
  },
];

export function PricingSection() {
  return (
    <section id="harga" className="section-padding">
      <PricingViewTracker />
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Harga"
          title="Harga transparan, tanpa kejutan"
          subtitle="Mulai gratis. Upgrade saat warung makin rame."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan, index) => (
            <FadeIn key={plan.name} delay={index * 0.08}>
              <Card
                className={cn(
                  "relative h-full",
                  plan.highlighted &&
                    "border-primary shadow-card ring-1 ring-primary/20"
                )}
              >
                {plan.highlighted && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                    Paling populer
                  </Badge>
                )}
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <div className="mt-2">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="text-sm text-muted">{plan.period}</span>
                  </div>
                  <p className="text-sm text-muted">{plan.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="mb-6 space-y-2">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 shrink-0 text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    variant={plan.highlighted ? "default" : "outline"}
                    className="w-full"
                  >
                    <TrackedCtaLink href="#daftar" source="pricing">
                      {plan.cta}
                    </TrackedCtaLink>
                  </Button>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
