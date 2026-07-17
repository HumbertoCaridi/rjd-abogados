import { site } from "@/lib/config";
import AgendaButton from "./AgendaButton";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.copy}>
        <div className={`eyebrowRow ${styles.eyebrowRow}`}>
          <span className="eyebrow">Derecho de familia · Santiago centro y oriente</span>
        </div>
        <h1 className={styles.h1}>Cuando la familia cambia, no tienes que enfrentarlo solo.</h1>
        <p className={styles.lead}>
          Especialistas en divorcios, pensiones de alimentos, tuición y relación directa y
          regular. Una defensa cercana, humana y profesional, que te explica cada paso sin
          tecnicismos.
        </p>
        <div className={styles.ctas}>
          <AgendaButton className="btnSolid">Agendar asesoría gratuita</AgendaButton>
          <a className="btnOutline" href={site.waLink} target="_blank" rel="noopener">
            Escribirnos por WhatsApp
          </a>
        </div>
        <div className={styles.note}>Primera asesoría sin costo · {site.phone}</div>
      </div>

      <div className={styles.slot}>
        <div className={styles.card}>
          <span className="eyebrow">Primera asesoría gratuita</span>
          <div className={styles.cardTitle}>Agenda tu primera conversación</div>
          <ul className={styles.cardList}>
            <li>
              <span className={styles.cardGlyph} aria-hidden="true">◷</span>
              30 minutos
            </li>
            <li>
              <span className={styles.cardGlyph} aria-hidden="true">✓</span>
              Sin costo y sin compromiso
            </li>
            <li>
              <span className={styles.cardGlyph} aria-hidden="true">✓</span>
              Por Google Meet o presencial
            </li>
          </ul>
          <AgendaButton className={`btnSolid ${styles.cardBtn}`}>
            Ver horarios disponibles
          </AgendaButton>
          {site.hasCalendar && (
            <p className={styles.cardNote}>
              Agenda segura vía Google Calendar ·{" "}
              <a
                href={site.calendarLink !== "" ? site.calendarLink : site.calendarEmbedUrl}
                target="_blank"
                rel="noopener"
              >
                abrir en pestaña&nbsp;nueva&nbsp;→
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
