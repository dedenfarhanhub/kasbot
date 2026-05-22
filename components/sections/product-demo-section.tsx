"use client";

import { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Send, List, Bell, FileBarChart } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { WhatsAppBubble } from "@/components/shared/whatsapp-bubble";
import { FadeIn } from "@/components/shared/fade-in";
import { cn } from "@/lib/utils";

const demoMessage = "Utang #Budi #Indomie #15000";
const botReply = "✅ Tersimpan\nBudi — Indomie — Rp15.000";

const tabs = [
  { id: "chat", label: "Chat", icon: Send },
  { id: "debt", label: "Daftar Utang", icon: List },
  { id: "reminder", label: "Reminder", icon: Bell },
  { id: "report", label: "Laporan", icon: FileBarChart },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function ProductDemoSection() {
  const [activeTab, setActiveTab] = useState<TabId>("chat");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = () => {
    setLoading(true);
    setSent(false);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 800);
  };

  return (
    <section id="demo" className="section-padding bg-surface dark:bg-surface-dark">
      <div className="container-narrow">
        <SectionHeading
          eyebrow="Demo"
          title="Coba kirim pesan seperti ini"
          subtitle="Simulasi singkat — lihat bagaimana KasBot merespons dan mengelola data."
        />

        <FadeIn>
          <div className="grid gap-6 lg:grid-cols-5">
            <Card className="lg:col-span-3">
              <CardContent className="p-0">
                <div className="border-b border-border bg-[#075E54] px-4 py-3 text-white dark:border-border-dark">
                  <p className="text-sm font-semibold">Simulasi Chat KasBot</p>
                </div>
                <div className="min-h-[220px] space-y-3 bg-[#ECE5DD] p-4 dark:bg-slate-800/80">
                  <WhatsAppBubble sender="user" message={demoMessage} time="10:02" />
                  <AnimatePresence>
                    {loading && (
                      <m.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex justify-start"
                      >
                        <span className="rounded-lg bg-white px-3 py-2 text-sm dark:bg-slate-700">
                          <span className="inline-flex gap-1">
                            <span className="h-2 w-2 animate-bounce rounded-full bg-muted [animation-delay:-0.2s]" />
                            <span className="h-2 w-2 animate-bounce rounded-full bg-muted [animation-delay:-0.1s]" />
                            <span className="h-2 w-2 animate-bounce rounded-full bg-muted" />
                          </span>
                        </span>
                      </m.div>
                    )}
                    {sent && !loading && (
                      <m.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <WhatsAppBubble sender="bot" message={botReply} time="10:02" />
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="flex gap-2 border-t border-border p-4 dark:border-border-dark">
                  <input
                    readOnly
                    value={demoMessage}
                    className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm dark:border-border-dark"
                  />
                  <Button onClick={handleSend} disabled={loading}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="lg:col-span-2">
              <div className="mb-3 flex flex-wrap gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                      activeTab === tab.id
                        ? "bg-primary text-primary-foreground"
                        : "bg-background text-muted hover:text-foreground"
                    )}
                  >
                    <tab.icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                ))}
              </div>

              <Card>
                <CardContent className="p-4">
                  {activeTab === "chat" && (
                    <p className="text-sm text-muted">
                      Ketik format singkat: Utang #Nama #Barang #Nominal
                    </p>
                  )}
                  {activeTab === "debt" && (
                    <ul className="space-y-2 text-sm">
                      <li className="flex justify-between rounded-lg bg-primary/5 px-3 py-2">
                        <span>Budi — Indomie</span>
                        <span className="font-medium">Rp15.000</span>
                      </li>
                      <li className="flex justify-between rounded-lg bg-background px-3 py-2">
                        <span>Ani — Kopi</span>
                        <span className="font-medium">Rp8.000</span>
                      </li>
                    </ul>
                  )}
                  {activeTab === "reminder" && (
                    <div className="rounded-lg border border-accent/30 bg-accent/10 p-3 text-sm">
                      <p className="font-medium">Reminder terjadwal</p>
                      <p className="mt-1 text-muted">
                        Budi akan diingatkan besok pukul 08:00
                      </p>
                    </div>
                  )}
                  {activeTab === "report" && (
                    <div className="space-y-2 text-sm">
                      <p className="font-medium">Rekap Minggu Ini</p>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="rounded-lg bg-primary/5 p-2 text-center">
                          <p className="text-lg font-bold text-primary">6</p>
                          <p className="text-xs text-muted">Utang baru</p>
                        </div>
                        <div className="rounded-lg bg-primary/5 p-2 text-center">
                          <p className="text-lg font-bold text-primary">Rp92rb</p>
                          <p className="text-xs text-muted">Total</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
