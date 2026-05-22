"use client";

import { TrackedCtaLink } from "@/components/analytics/tracked-cta-link";
import { m, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed left-0 right-0 top-14 z-30 hidden border-b border-border bg-surface/95 px-4 py-2 backdrop-blur-md dark:border-border-dark dark:bg-surface-dark/95 md:block"
        >
          <div className="container-narrow flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">
                Kasbon rapih lewat WhatsApp
              </span>
              <Badge variant="accent" className="animate-pulse-soft">
                Akses awal terbatas
              </Badge>
            </div>
            <Button asChild size="sm">
              <TrackedCtaLink href="#daftar" source="hero" trackHeroCta>
                Coba Gratis
              </TrackedCtaLink>
            </Button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
