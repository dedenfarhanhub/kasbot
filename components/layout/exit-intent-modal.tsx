"use client";

import { TrackedCtaLink } from "@/components/analytics/tracked-cta-link";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useExitIntent } from "@/hooks/use-exit-intent";
import { useMounted } from "@/hooks/use-mounted";

export function ExitIntentModal() {
  const mounted = useMounted();
  const { open, setOpen } = useExitIntent(mounted);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
            <Sparkles className="h-6 w-6 text-accent" />
          </div>
          <DialogTitle className="text-center">
            Tunggu — akses awal masih dibuka
          </DialogTitle>
          <DialogDescription className="text-center">
            Daftar sekarang untuk dicatat sebagai calon pengguna awal KasBot.
            Setup kurang dari 5 menit, pakai nomor WhatsApp sendiri.
          </DialogDescription>
        </DialogHeader>
        <Button asChild className="w-full" onClick={() => setOpen(false)}>
          <TrackedCtaLink href="#daftar" source="hero">
            Saya Mau Coba
          </TrackedCtaLink>
        </Button>
      </DialogContent>
    </Dialog>
  );
}
