import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { defaultMetadata, siteConfig } from "@/lib/seo";
import { getStructuredData } from "@/lib/structured-data";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { MotionProvider } from "@/components/providers/motion-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCta } from "@/components/layout/sticky-cta";
import { MobileBottomCta } from "@/components/layout/mobile-bottom-cta";
import { ExitIntentModal } from "@/components/layout/exit-intent-modal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  ...defaultMetadata,
  title: `${siteConfig.name} — Kasbon Warung Lewat WhatsApp`,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF9" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = getStructuredData();

  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider>
          <MotionProvider>
            <Header />
            <StickyCta />
            <main>{children}</main>
            <Footer />
            <MobileBottomCta />
            <ExitIntentModal />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
