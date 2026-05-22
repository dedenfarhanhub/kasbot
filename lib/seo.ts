import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kasbot.id";

export const siteConfig = {
  name: "KasBot",
  tagline: "Catat Kasbon Warung Lewat WhatsApp. Tanpa Buku. Tanpa Ribet.",
  description:
    "Catat utang pelanggan warung lewat WhatsApp, kirim pengingat otomatis, dan lihat rekap mingguan tanpa buku catatan.",
  url: siteUrl,
  locale: "id_ID",
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Kasbon Warung Lewat WhatsApp`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "kasbon warung",
    "catat hutang pelanggan",
    "whatsapp warung",
    "UMKM",
    "pencatatan utang",
    "KasBot",
  ],
  authors: [{ name: "KasBot" }],
  creator: "KasBot",
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteConfig.url,
  },
};
