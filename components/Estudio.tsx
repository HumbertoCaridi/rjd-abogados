import styles from "./Estudio.module.css";

const STATS = [
  { num: "+15", label: "años de ejercicio" },
  { num: "+500", label: "casos resueltos" },
  { num: "100%", label: "dedicación a tu caso" },
];

export default function Estudio() {
  return (
    <section id="estudio" className={styles.section}>
      <div className={styles.grid}>
        <div>
          <div className={styles.monogram}>
            <div className={styles.monogramInner}>
              <span className={styles.monogramRjd}>RJD</span>
              <span className={styles.monogramSub}>ABOGADOS</span>
            </div>
          </div>
          {/* Placeholder — reemplazar por el nombre real del abogado */}
          <div className={styles.caption}>
            Rodrigo J. Díaz — Fundador y abogado principal. Universidad de Chile.
          </div>
        </div>
        <div>
          <div className={`eyebrow ${styles.eyebrow}`}>El estudio</div>
          <h2 className={styles.h2}>
            Más de 15 años acompañando a familias de Santiago en tribunales.
          </h2>
          <p className={styles.text}>
            En RJD Abogados creemos que un buen proceso legal empieza por entender a la persona
            detrás del caso. Trabajamos con cercanía y rigor: te explicamos cada opción con
            claridad, cuidamos tus tiempos y defendemos tus intereses y los de tus hijos con
            firmeza.
          </p>
          <div className={styles.stats}>
            {STATS.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <div className={styles.statNum}>{stat.num}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
