import styles from "./Proceso.module.css";

const PASOS = [
  {
    num: "PASO 01",
    title: "Asesoría gratuita",
    desc: "Conversamos tu situación, resolvemos tus dudas y te decimos con honestidad cómo podemos ayudarte.",
  },
  {
    num: "PASO 02",
    title: "Plan de acción",
    desc: "Definimos la estrategia, los plazos estimados y los costos, todo por escrito y sin sorpresas.",
  },
  {
    num: "PASO 03",
    title: "Representación",
    desc: "Presentamos tu caso y te acompañamos en cada audiencia y gestión ante el tribunal.",
  },
  {
    num: "PASO 04",
    title: "Resolución",
    desc: "Buscamos el mejor acuerdo o resultado posible y te acompañamos hasta el cierre.",
  },
];

export default function Proceso() {
  return (
    <section id="proceso" className={styles.section}>
      <div className={`eyebrow ${styles.eyebrow}`}>Cómo trabajamos</div>
      <h2 className={styles.h2}>Un proceso claro, desde la primera conversación.</h2>
      <div className={styles.grid}>
        {PASOS.map((paso) => (
          <div key={paso.num} className={styles.step}>
            <div className={styles.stepNum}>{paso.num}</div>
            <div className={styles.stepTitle}>{paso.title}</div>
            <p className={styles.stepDesc}>{paso.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
