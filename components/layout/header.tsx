"use client";

import Link from "next/link";
import { TrackedCtaLink } from "@/components/analytics/tracked-cta-link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const navLinks = [
  { href: "#cara-kerja", label: "Cara Kerja" },
  { href: "#demo", label: "Demo" },
  { href: "#fitur", label: "Fitur" },
  { href: "#harga", label: "Harga" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md dark:border-border-dark/80 dark:bg-background-dark/90">
      <div className="container-narrow flex h-14 items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-foreground">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <MessageCircle className="h-4 w-4" />
          </span>
          <span>KasBot</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <TrackedCtaLink href="#daftar" source="hero" trackHeroCta>
              Coba Gratis
            </TrackedCtaLink>
          </Button>
        </div>
      </div>
    </header>
  );
}
