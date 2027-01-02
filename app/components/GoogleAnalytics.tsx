"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const isProductionHost = () =>
  window.location.hostname === "www.zukeplants.com" ||
  window.location.hostname === "zukeplants.com";
const serverSnapshot = () => false;

export default function GoogleAnalytics({
  id,
  onlyProductionHost,
}: {
  id: string;
  onlyProductionHost: boolean;
}) {
  const productionHost = useSyncExternalStore(subscribe, isProductionHost, serverSnapshot);

  if (onlyProductionHost && !productionHost) return null;
  return (
    <>
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
      <Script
        id="ga4-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
    </>
  );
}
