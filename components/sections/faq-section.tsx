import { SectionHeading } from "@/components/ui/section-heading";
import { FaqTracker } from "@/components/analytics/faq-tracker";
import { FadeIn } from "@/components/shared/fade-in";

const faqs = [
  {
    q: "Apakah ini WhatsApp resmi?",
    a: "Tidak. KasBot menghubungkan nomor WhatsApp Anda sendiri — bukan akun bot terpisah dari Meta.",
  },
  {
    q: "Apakah pelanggan akan melihat bot?",
    a: "Pesan dikirim dari akun WhatsApp warung Anda. Pelanggan merasa seperti chat biasa ke toko.",
  },
  {
    q: "Apakah perlu install aplikasi lain?",
    a: "Tidak. Cukup WhatsApp yang sudah Anda pakai setiap hari.",
  },
  {
    q: "Bisa putus koneksi kapan saja?",
    a: "Ya. Anda bisa disconnect kapan saja tanpa kehilangan akses ke data yang sudah diekspor.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="section-padding bg-surface dark:bg-surface-dark">
      <div className="container-narrow max-w-3xl">
        <SectionHeading title="Pertanyaan yang sering ditanya" />

        <FadeIn>
          <FaqTracker faqs={faqs} />
        </FadeIn>
      </div>
    </section>
  );
}
