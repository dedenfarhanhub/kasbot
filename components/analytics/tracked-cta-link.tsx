"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track } from "@/lib/analytics/track";
import { setWaitlistSource } from "@/lib/analytics/waitlist-source";
import type { WaitlistSource } from "@/lib/analytics/types";

type TrackedCtaLinkProps = ComponentProps<typeof Link> & {
  source?: Exclude<WaitlistSource, "direct">;
  trackHeroCta?: boolean;
};

export function TrackedCtaLink({
  source,
  trackHeroCta,
  onClick,
  href,
  ...props
}: TrackedCtaLinkProps) {
  return (
    <Link
      href={href}
      {...props}
      onClick={(e) => {
        if (source) setWaitlistSource(source);
        if (trackHeroCta) track("hero_cta_clicked", { href: String(href) });
        onClick?.(e);
      }}
    />
  );
}
