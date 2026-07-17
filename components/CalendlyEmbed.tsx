"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void;
    };
  }
}

/**
 * Widget de Calendly embebido. Se inicializa vía la API imperativa
 * (`Calendly.initInlineWidget`) en vez del auto-scan por `data-url`,
 * para que funcione igual dentro del hero (montado en el HTML inicial)
 * y dentro del modal (montado recién al abrirlo).
 */
export default function CalendlyEmbed({
  url,
  className,
}: {
  url: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    function init() {
      if (cancelled || !ref.current || !window.Calendly) return;
      ref.current.innerHTML = "";
      window.Calendly.initInlineWidget({ url, parentElement: ref.current });
    }

    if (window.Calendly) {
      init();
      return () => {
        cancelled = true;
      };
    }

    const interval = setInterval(() => {
      if (window.Calendly) {
        clearInterval(interval);
        init();
      }
    }, 100);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [url]);

  return <div ref={ref} className={className} />;
}
