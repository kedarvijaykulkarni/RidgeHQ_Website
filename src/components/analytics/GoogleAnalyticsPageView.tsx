"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { pageview } from "@/lib/analytics/google-analytics";

// Fires a GA pageview on every App Router client-side navigation. The landing
// page view is already sent by the `config` call in GoogleAnalytics, so the
// first run is skipped; otherwise every visit would count its landing page
// twice. A no-op in development, on localhost, or when GA isn't configured.
export function GoogleAnalyticsPageView() {
  const pathname = usePathname();
  const isLanding = useRef(true);

  useEffect(() => {
    if (isLanding.current) {
      isLanding.current = false;
      return;
    }
    pageview();
  }, [pathname]);

  return null;
}
