import { site } from "@/lib/config";
import type { Area } from "@/lib/areas";
import styles from "./AreaPage.module.css";

export default function AreaPage({ area }: { area: Area }) {
  return (
    <main>
      <section className={styles.hero}>
        <div className={`eyebrowRow ${styles.eyebrowRow}`}>
          <span className="eyebrow">{area.eyebrow}</span>
        </div>
        <h1 className={styles.h1}>{area.h1}</h1>
        <p className={styles.lead}>{area.intro}</p>
        <div className={styles.ctas}>
          <a
            className="btnSolid"
            href={site.agendaLink}
            target={site.agendaTarget}
            rel="noopener"
          >
            Agendar asesoría gratuita
          </a>
          <a className="btnOutline" href={site.waLink} target="_blank" rel="noopener">
            Escribirnos por WhatsApp
          </a>
        </div>
      </section>

      <section className={styles.services}>
        <div className={styles.list}>
          {area.services.map((service, i) => (
            <div key={service.title} className={styles.row}>
              <div className={styles.rowHead}>
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.rowTitle}>{service.title}</span>
              </div>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <div>
          <h2 className={styles.ctaTitle}>La primera conversación es gratis.</h2>
          <p className={styles.ctaText}>
            Cuéntanos tu caso y te decimos con honestidad cómo podemos ayudarte.{" "}
            <a href="/#proceso">Conoce cómo trabajamos →</a>
          </p>
        </div>
        <a className="btnSolid" href="/#contacto">
          Agenda tu asesoría gratuita
        </a>
      </section>
    </main>
  );
}
