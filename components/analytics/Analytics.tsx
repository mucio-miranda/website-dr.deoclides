"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

type Consent = "accepted" | "declined" | null;

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const GOOGLE_ADS_WHATSAPP_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL;
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

const WHATSAPP_LINK = /wa\.me|api\.whatsapp\.com|whatsapp\.com\/send|wa\.link/i;

type TrackingWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

export default function Analytics() {
  const [consent, setConsent] = useState<Consent>(null);

  useEffect(() => {
    setConsent(localStorage.getItem("lgpd-consent") as Consent);

    const handler = (e: Event) => {
      setConsent((e as CustomEvent<Consent>).detail);
    };
    window.addEventListener("lgpd-consent-change", handler);

    // Conversões das campanhas: clique no WhatsApp e no telefone
    const onClick = (e: MouseEvent) => {
      if (localStorage.getItem("lgpd-consent") !== "accepted") return;
      const link = (e.target as HTMLElement | null)?.closest?.("a") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.href || "";
      const w = window as TrackingWindow;

      if (WHATSAPP_LINK.test(href)) {
        if (GOOGLE_ADS_WHATSAPP_LABEL) {
          w.gtag?.("event", "conversion", {
            send_to: GOOGLE_ADS_WHATSAPP_LABEL,
            value: 1.0,
            currency: "BRL",
          });
        }
        w.fbq?.("track", "Contact", { content_name: "WhatsApp" });
      } else if (href.startsWith("tel:")) {
        w.gtag?.("event", "clique_telefone");
        w.fbq?.("track", "Contact", { content_name: "Telefone" });
      }
    };
    document.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("lgpd-consent-change", handler);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  if (consent !== "accepted") return null;

  const hasGtag = GA4_ID || GOOGLE_ADS_ID;

  return (
    <>
      {GTM_ID && (
        <>
          <Script id="gtm-init" strategy="afterInteractive">{`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');
          `}</Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        </>
      )}
      {hasGtag && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID ?? GOOGLE_ADS_ID}`}
            strategy="afterInteractive"
          />
          <Script id="gtag-init" strategy="afterInteractive">{`
            window.dataLayer=window.dataLayer||[];
            function gtag(){dataLayer.push(arguments);}
            window.gtag=gtag;
            gtag('js',new Date());
            ${GA4_ID ? `gtag('config','${GA4_ID}');` : ""}
            ${GOOGLE_ADS_ID ? `gtag('config','${GOOGLE_ADS_ID}');` : ""}
          `}</Script>
        </>
      )}
      {META_PIXEL_ID && (
        <Script id="meta-pixel-init" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
          n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
          document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init','${META_PIXEL_ID}');
          fbq('track','PageView');
        `}</Script>
      )}
    </>
  );
}
