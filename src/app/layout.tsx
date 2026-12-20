import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/marketing/Header";
import { Footer } from "@/components/marketing/Footer";
import { FloatingCall } from "@/components/site/CallLinks";
import { StructuredData } from "@/components/seo/StructuredData";
import { defaultSeo } from "@/lib/config/seo";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { GoogleAnalyticsPageView } from "@/components/analytics/GoogleAnalyticsPageView";
import { WebVitalsReporter } from "@/components/analytics/WebVitalsReporter";
import { CTAEventTracker } from "@/components/analytics/CTAEventTracker";
import { ClickTracker } from "@/components/analytics/ClickTracker";
import { AIReferralTracker } from "@/components/analytics/AIReferralTracker";

import { phone, siteUrl } from "@/lib/config/site";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = defaultSeo;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark')document.documentElement.setAttribute('data-theme','dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingCall />
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${siteUrl}/#organization`,
                "name": "RidgeHQ",
                "alternateName": ["RidgeHQ App", "RidgeHQ Software"],
                "url": siteUrl,
                "description": defaultSeo.description,
                "logo": {
                  "@type": "ImageObject",
                  "url": `${siteUrl}/images/logo/ridgehq-logo-512x512.png`
                },
                // Same headquarters as product-knowledge.ts `company.headquarters`,
                // /press and llms.txt.
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Thane",
                  "addressRegion": "Maharashtra",
                  "addressCountry": "IN"
                },
                "contactPoint": [
                  {
                    "@type": "ContactPoint",
                    "contactType": "sales",
                    "telephone": phone.e164,
                    "url": `${siteUrl}/book-demo`,
                    "availableLanguage": "English"
                  },
                  {
                    "@type": "ContactPoint",
                    "contactType": "customer support",
                    "url": `${siteUrl}/contact`,
                    "availableLanguage": "English"
                  }
                ],
                "sameAs": [
                  "https://x.com/ridgehqapp",
                  "https://www.linkedin.com/company/ridgehq",
                  "https://www.instagram.com/ridgehqapp/",
                  "https://www.facebook.com/profile.php?id=61593964984170",
                  "https://www.youtube.com/@ridgehq-app",
                  "https://www.reddit.com/user/ridgehq/"
                ],
                "founder": {
                  "@id": `${siteUrl}/press#founder`
                }
              },
              {
                "@type": "Person",
                "@id": `${siteUrl}/press#founder`,
                "name": "Kedar Vijay Kulkarni",
                "jobTitle": "Founder",
                "worksFor": { "@id": `${siteUrl}/#organization` },
                "url": "https://www.linkedin.com/in/kedarvijaykulkarni/",
                "sameAs": ["https://www.linkedin.com/in/kedarvijaykulkarni/", "https://github.com/kedarvijaykulkarni"]
              },
              {
                "@type": "WebSite",
                "@id": `${siteUrl}/#website`,
                "url": siteUrl,
                "name": "RidgeHQ",
                "alternateName": ["RidgeHQ App"],
                "publisher": {
                  "@id": `${siteUrl}/#organization`
                }
              }
            ]
          }}
        />
        <Suspense fallback={null}>
          <GoogleAnalyticsPageView />
        </Suspense>
        <CTAEventTracker />
        <ClickTracker />
        <AIReferralTracker />
        <WebVitalsReporter />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
