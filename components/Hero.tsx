import { site } from "@/lib/config";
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
        <div className={styles.note}>Primera asesoría sin costo · {site.phone}</div>
      </div>

      <div className={styles.slot}>
        {site.hasCalendar ? (
          <iframe
            className={styles.iframe}
            src={site.calendarEmbedUrl}
            title="Agenda tu asesoría gratuita"
          />
        ) : (
          <div className={styles.placeholder}>
            <div className={styles.phIcon} aria-hidden="true">
              ◷
            </div>
            <div className={styles.phTitle}>Agenda aquí tu asesoría gratuita</div>
            <div className={styles.phNote}>
              Widget de calendario — configura NEXT_PUBLIC_CALENDAR_URL (Calendly, Google
              Calendar, etc.) y queda embebido en este espacio.
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
