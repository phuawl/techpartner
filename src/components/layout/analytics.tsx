import Script from "next/script";
import { integrations } from "@/config/site";

/**
 * Loads a privacy-friendly analytics provider only when configured.
 * Nothing is loaded by default. See README → Analytics.
 */
export function Analytics() {
  const { provider, plausibleDomain, plausibleScriptSrc, ga4MeasurementId } = integrations.analytics;

  if (provider === "plausible" && plausibleDomain) {
    return <Script defer data-domain={plausibleDomain} src={plausibleScriptSrc} strategy="afterInteractive" />;
  }

  if (provider === "ga4" && ga4MeasurementId && /^G-[A-Z0-9]+$/.test(ga4MeasurementId)) {
    return (
      <>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga4MeasurementId}`} strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4MeasurementId}',{anonymize_ip:true});`}
        </Script>
      </>
    );
  }

  return null;
}
