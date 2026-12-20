"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_MEASUREMENT_ID, isGoogleAnalyticsEnabled, setPage } from "@/lib/analytics/google-analytics";

// Loads gtag.js and bootstraps dataLayer/gtag. Renders nothing outside
// production or when NEXT_PUBLIC_GA_ID is unset. The hostname is also checked
// in the browser: a production build can still be served from localhost.
export function GoogleAnalytics() {
  useEffect(() => {
    if (!isGoogleAnalyticsEnabled() || window.gtag) return;
    const layer = (window.dataLayer ??= []);
    // gtag.js reads the `arguments` object itself, so a rest array won't do.
    window.gtag = function () {
      // eslint-disable-next-line prefer-rest-params
      layer.push(arguments);
    };
    window.gtag("js", new Date());
    // `set` before `config`, so the landing page view goes out with a cleaned URL.
    setPage();
    window.gtag("config", GA_MEASUREMENT_ID);
  }, []);

  if (!GA_MEASUREMENT_ID || process.env.NODE_ENV !== "production") return null;
  return <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />;
}
