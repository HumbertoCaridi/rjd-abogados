"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/config";
import styles from "./Contacto.module.css";

type Status = "idle" | "loading" | "sent" | "error";

export default function Contacto() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contacto" className={styles.section}>
      <div className={styles.grid}>
        <div>
          <div className={`eyebrow ${styles.eyebrow}`}>Agenda tu asesoría gratuita</div>
          <h2 className={styles.h2}>La primera conversación es gratis y sin compromiso.</h2>
          <p className={styles.text}>
            Cuéntanos brevemente tu caso y te contactamos dentro de 24 horas hábiles para
            coordinar tu asesoría.
          </p>
          <div className={styles.data}>
            <div>
              <div className={styles.dataLabel}>Teléfono / WhatsApp</div>
              <a className={styles.dataValue} href={site.waLink} target="_blank" rel="noopener">
                {site.phone}
              </a>
            </div>
            <div>
              <div className={styles.dataLabel}>Correo</div>
              <a className={styles.dataValue} href={site.mailLink}>
                {site.email}
              </a>
            </div>
            <div>
              <div className={styles.dataLabel}>Ubicación</div>
              <span className={styles.dataValue}>Santiago, Chile</span>
            </div>
          </div>
        </div>

        <div className={styles.card}>
          {status === "sent" ? (
            <div className={styles.thanks}>
              <div className={styles.thanksCheck} aria-hidden="true">
                ✓
              </div>
              <h3 className={styles.thanksTitle}>Gracias, hemos recibido tu mensaje.</h3>
              <p className={styles.thanksText}>
                Te contactaremos dentro de 24 horas hábiles para coordinar tu asesoría gratuita.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit}>
              <label className={styles.label} htmlFor="nombre">
                Nombre completo
              </label>
              <input
                className={styles.input}
                id="nombre"
                name="nombre"
                type="text"
                required
                placeholder="Tu nombre"
              />
              <div className={styles.row2}>
                <div>
                  <label className={styles.label} htmlFor="telefono">
                    Teléfono
                  </label>
                  <input
                    className={styles.input}
                    id="telefono"
                    name="telefono"
                    type="tel"
                    required
                    placeholder="+56 9 ..."
                  />
                </div>
                <div>
                  <label className={styles.label} htmlFor="correo">
                    Correo
                  </label>
                  <input
                    className={styles.input}
                    id="correo"
                    name="correo"
                    type="email"
                    required
                    placeholder="tucorreo@mail.com"
                  />
                </div>
              </div>
              <label className={styles.label} htmlFor="area">
                Área de tu consulta
              </label>
              <select className={styles.input} id="area" name="area" defaultValue="Derecho de Familia">
                <option>Derecho de Familia</option>
                <option>Derecho Laboral</option>
                <option>Derecho Penal</option>
                <option>Bienes Raíces</option>
              </select>
              <label className={styles.label} htmlFor="mensaje">
                Cuéntanos tu caso
              </label>
              <textarea
                className={`${styles.input} ${styles.textarea}`}
                id="mensaje"
                name="mensaje"
                rows={4}
                placeholder="Describe brevemente tu situación..."
              />
              <button className={styles.submit} type="submit" disabled={status === "loading"}>
                {status === "loading" ? "Enviando..." : "Solicitar asesoría gratuita"}
              </button>
              {status === "error" && (
                <p className={styles.error} role="alert">
                  No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos por WhatsApp.
                </p>
              )}
              <p className={styles.privacy}>
                Tus datos son confidenciales y se usan solo para contactarte.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
