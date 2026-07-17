import AgendaButton from "./AgendaButton";
import styles from "./Divorcios.module.css";

const TIPOS = [
  {
    num: "01",
    title: "Divorcio culposo",
    desc: "Se solicita cuando uno de los cónyuges incurre en una falta grave —violencia, abandono, infidelidad, entre otras— que hace intolerable la vida en común. Hay que probar la causal ante el tribunal, por lo que es el proceso más exigente y contencioso. Aquí la evidencia y la estrategia lo son todo.",
  },
  {
    num: "02",
    title: "Divorcio unilateral",
    desc: "Lo pide uno solo de los cónyuges, incluso si el otro no está de acuerdo, acreditando el cese de la convivencia por al menos tres años. No requiere culpa, pero sí probar el tiempo de separación. Te acompañamos en la prueba y en la negociación de alimentos, cuidado personal y bienes.",
  },
  {
    num: "03",
    title: "Divorcio de común acuerdo",
    desc: "Ambos cónyuges quieren divorciarse y presentan juntos un acuerdo completo y suficiente sobre alimentos, cuidado personal y relación con los hijos. Solo exige un año de cese de convivencia. Es el camino más rápido y económico, y nos encargamos de que el acuerdo quede bien redactado y sea aprobado sin trabas.",
  },
];

export default function Divorcios() {
  return (
    <section id="familia" className={styles.section}>
      <div className={styles.intro}>
        <div>
          <div className={`eyebrowRow ${styles.eyebrowRow}`}>
            <span className="eyebrow">Especialistas en derecho de familia</span>
          </div>
          <h2 className={styles.h2}>Todo divorcio es distinto. Te explicamos cuál es el tuyo.</h2>
        </div>
        <div className={styles.introText}>
          <p>
            En Chile existen tres formas de divorciarse, y no todas se tramitan igual: cambian
            los requisitos, los plazos y la dificultad. Nuestra experiencia está en el derecho
            de familia, así que lo primero que hacemos es identificar tu caso con claridad
            —desde el más complejo hasta el más simple— para que sepas exactamente a qué te
            enfrentas.
          </p>
        </div>
      </div>

      <div className={styles.list}>
        {TIPOS.map((tipo) => (
          <div key={tipo.num} className={styles.row}>
            <div className={styles.rowHead}>
              <span className={styles.num}>{tipo.num}</span>
              <span className={styles.rowTitle}>{tipo.title}</span>
            </div>
            <p>{tipo.desc}</p>
          </div>
        ))}
      </div>

      <div className={styles.ctaRow}>
        <AgendaButton className={`btnSolid ${styles.cta}`}>
          Consulta cuál es tu caso — gratis
        </AgendaButton>
        <span className={styles.ctaNote}>
          También tramitamos pensiones de alimentos, tuición y relación directa y regular.
        </span>
      </div>
    </section>
  );
}
