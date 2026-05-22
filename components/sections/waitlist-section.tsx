import { SectionHeading } from "@/components/ui/section-heading";
import { Badge } from "@/components/ui/badge";
import { WaitlistForm } from "@/features/waitlist/waitlist-form";
import { FadeIn } from "@/components/shared/fade-in";

export function WaitlistSection() {
  return (
    <section id="daftar" className="section-padding pb-28 md:pb-24">
      <div className="container-narrow">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <FadeIn>
            <Badge variant="accent" className="mb-4">
              Akses awal terbatas
            </Badge>
            <SectionHeading
              align="left"
              title="Gabung daftar tunggu KasBot"
              subtitle="Isi formulir singkat. Kami hubungi saat slot akses awal dibuka untuk warung Anda."
              className="mb-0"
            />
            <ul className="mt-6 space-y-2 text-sm text-muted">
              <li>• Gratis untuk 50 transaksi pertama</li>
              <li>• Setup kurang dari 5 menit</li>
              <li>• Pakai nomor WhatsApp sendiri</li>
            </ul>
          </FadeIn>

          <FadeIn delay={0.1}>
            <WaitlistForm />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
