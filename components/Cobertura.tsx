import styles from "./Cobertura.module.css";

const COMUNAS = [
  "Santiago Centro",
  "Providencia",
  "Las Condes",
  "Vitacura",
  "Ñuñoa",
  "La Reina",
  "Lo Barnechea",
  "La Florida",
];

export default function Cobertura() {
  return (
    <section className={styles.section}>
      <div>
        <div className={`eyebrow ${styles.eyebrow}`}>Zonas de cobertura</div>
        <h2 className={styles.h2}>Atendemos Santiago centro y oriente.</h2>
        <p className={styles.text}>
          Representación presencial en los tribunales de familia de la Región Metropolitana.
        </p>
      </div>
      <div className={styles.chips}>
        {COMUNAS.map((comuna) => (
          <span key={comuna} className={styles.chip}>
            {comuna}
          </span>
        ))}
      </div>
    </section>
  );
}
