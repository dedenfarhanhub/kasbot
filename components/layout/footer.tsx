import Link from "next/link";
import { TrackedCtaLink } from "@/components/analytics/tracked-cta-link";
import { MessageCircle } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface py-10 dark:border-border-dark dark:bg-surface-dark">
      <div className="container-narrow flex flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 font-semibold">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <MessageCircle className="h-3.5 w-3.5" />
          </span>
          KasBot
        </div>

        <nav className="flex flex-wrap justify-center gap-4 text-sm text-muted">
          <Link href="#cara-kerja" className="hover:text-primary">
            Cara Kerja
          </Link>
          <Link href="#harga" className="hover:text-primary">
            Harga
          </Link>
          <TrackedCtaLink
            href="#daftar"
            source="footer"
            className="hover:text-primary"
          >
            Daftar
          </TrackedCtaLink>
        </nav>

        <p className="text-xs text-muted">
          © {year} KasBot. Catat kasbon warung lewat WhatsApp.
        </p>
      </div>
    </footer>
  );
}
