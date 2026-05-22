"use client";

import Link from "next/link";
import { TrackedCtaLink } from "@/components/analytics/tracked-cta-link";
import { Button } from "@/components/ui/button";

export function MobileBottomCta() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-surface/95 p-3 backdrop-blur-md dark:border-border-dark dark:bg-surface-dark/95 md:hidden">
      <div className="flex gap-2">
        <Button asChild variant="outline" className="flex-1" size="sm">
          <Link href="#demo">Lihat Demo</Link>
        </Button>
        <Button asChild className="flex-1" size="sm">
          <TrackedCtaLink href="#daftar" source="hero" trackHeroCta>
            Coba Gratis
          </TrackedCtaLink>
        </Button>
      </div>
    </div>
  );
}
