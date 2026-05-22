import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { FadeIn } from "@/components/shared/fade-in";

const stories = [
  {
    label: "Warung sembako",
    quote:
      "Pemilik warung biasanya paling sering lupa siapa yang belum bayar.",
  },
  {
    label: "Warung kopi",
    quote: "Rekap mingguan bikin pencatatan lebih tenang.",
  },
  {
    label: "Toko kecil",
    quote: "Yang paling membantu itu pelanggan diingatkan otomatis.",
  },
];

export function SocialProofSection() {
  return (
    <section className="section-padding">
      <div className="container-narrow">
        <SectionHeading
          title="Contoh Cerita Pengguna Awal"
          subtitle="Ilustrasi berdasarkan kebutuhan umum pemilik warung."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((story, index) => (
            <FadeIn key={story.label} delay={index * 0.08}>
              <Card className="h-full">
                <CardContent className="flex h-full flex-col p-6">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                      {story.label}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="relative rounded-2xl rounded-tl-sm bg-background p-4 dark:bg-background-dark">
                      <Quote className="mb-2 h-5 w-5 text-primary/60" />
                      <p className="text-sm leading-relaxed">{story.quote}</p>
                    </div>
                    <p className="mt-4 text-xs text-muted">
                      — pengguna anonim (ilustrasi)
                    </p>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
