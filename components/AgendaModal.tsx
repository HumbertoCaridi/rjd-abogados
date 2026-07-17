"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { site } from "@/lib/config";
import styles from "./AgendaModal.module.css";

const AgendaContext = createContext<{ openAgenda: () => void }>({
  openAgenda: () => {},
});

export function useAgenda() {
  return useContext(AgendaContext);
}

export function AgendaProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const openAgenda = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  return (
    <AgendaContext.Provider value={{ openAgenda }}>
      {children}
      {open && (
        <div className={styles.overlay} onClick={close} role="presentation">
          <div
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Agenda tu asesoría gratuita"
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.head}>
              <div>
                <div className={styles.title}>Agenda tu asesoría gratuita</div>
                <a
                  className={styles.newTab}
                  href={site.calendarLink !== "" ? site.calendarLink : site.calendarEmbedUrl}
                  target="_blank"
                  rel="noopener"
                >
                  Abrir en una pestaña nueva →
                </a>
              </div>
              <button
                ref={closeRef}
                type="button"
                className={styles.close}
                aria-label="Cerrar"
                onClick={close}
              >
                ×
              </button>
            </div>
            <div className={styles.body}>
              <iframe
                className={styles.iframe}
                src={site.calendarEmbedUrl}
                title="Calendario de agendamiento"
              />
            </div>
          </div>
        </div>
      )}
    </AgendaContext.Provider>
  );
}
