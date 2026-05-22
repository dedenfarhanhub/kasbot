"use client";

import { useEffect, useRef } from "react";
import { track } from "@/lib/analytics/track";

/** Fires pricing_viewed once when #harga enters viewport */
export function PricingViewTracker() {
  const fired = useRef(false);

  useEffect(() => {
    const el = document.getElementById("harga");
    if (!el || fired.current) return;

    let debounceId: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (!visible || fired.current) return;

        if (debounceId) clearTimeout(debounceId);
        debounceId = setTimeout(() => {
          if (fired.current) return;
          fired.current = true;
          track("pricing_viewed");
          observer.disconnect();
        }, 300);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      if (debounceId) clearTimeout(debounceId);
      observer.disconnect();
    };
  }, []);

  return null;
}
