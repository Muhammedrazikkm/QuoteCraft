"use client";

import React, { useEffect, useRef } from "react";

interface AdBannerProps {
  slotId: string;
  format?: "horizontal" | "rectangle" | "leaderboard" | "inline";
  className?: string;
  adClient?: string;
  adSlot?: string;
}

/**
 * Renders a Google AdSense unit only when a valid approved numeric adSlot ID is configured.
 * Returns null otherwise so no blank ad boxes or unapproved <ins> tags appear in HTML.
 */
export function AdBanner({
  slotId,
  format = "horizontal",
  className = "",
  adClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-6904361134310340",
  adSlot,
}: AdBannerProps) {
  const adRef = useRef<HTMLDivElement>(null);
  const hasValidSlot = Boolean(adClient && adSlot && /^\d+$/.test(adSlot.trim()));

  useEffect(() => {
    if (hasValidSlot && typeof window !== "undefined") {
      try {
        ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
      } catch (err) {
        console.warn("AdSense script load error:", err);
      }
    }
  }, [hasValidSlot]);

  if (!hasValidSlot) {
    return null;
  }

  const formatStyles = {
    leaderboard: "min-h-[90px] max-w-[728px] w-full",
    horizontal: "min-h-[100px] w-full max-w-4xl",
    rectangle: "min-h-[250px] max-w-[300px] w-full",
    inline: "min-h-[90px] w-full",
  };

  return (
    <div
      ref={adRef}
      className={`no-print my-6 mx-auto flex flex-col items-center justify-center ${formatStyles[format]} ${className}`}
      data-ad-slot-id={slotId}
      aria-label="Advertisement"
    >
      <div className="w-full text-center">
        <ins
          className="adsbygoogle block"
          style={{ display: "block" }}
          data-ad-client={adClient}
          data-ad-slot={adSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}
