"use client";

import type { ReactNode } from "react";
import { site } from "@/lib/config";
import { useAgenda } from "./AgendaModal";

/**
 * CTA de agendamiento: abre el modal con el calendario embebido.
 * Sin calendario configurado, cae al formulario de contacto.
 */
export default function AgendaButton({
  className,
  onClick,
  children,
}: {
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const { openAgenda } = useAgenda();

  if (!site.hasCalendar) {
    return (
      <a className={className} href="/#contacto" onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        onClick?.();
        openAgenda();
      }}
    >
      {children}
    </button>
  );
}
