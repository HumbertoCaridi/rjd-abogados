import styles from "./Testimonios.module.css";

/* Testimonios de ejemplo — reemplazar por reales (con consentimiento). */
const TESTIMONIOS = [
  {
    quote:
      "“Me explicaron todo con calma en un momento muy difícil. El divorcio se resolvió sin peleas y siempre supe qué esperar.”",
    author: "M. Fuentes · Providencia",
  },
  {
    quote:
      "“Logramos una pensión de alimentos justa para mis hijos. Sentí que de verdad estaban de mi lado.”",
    author: "C. Rojas · Las Condes",
  },
  {
    quote:
      "“Profesionales y cercanos. Resolvieron un tema de tuición con mucho respeto por mis hijos.”",
    author: "P. Herrera · Ñuñoa",
  },
];

export default function Testimonios() {
  return (
    <section className={styles.section}>
      <div className={`eyebrow ${styles.eyebrow}`}>Lo que dicen nuestros clientes</div>
      <div className={styles.grid}>
        {TESTIMONIOS.map((t) => (
          <div key={t.author} className={styles.card}>
            <p className={styles.quote}>{t.quote}</p>
            <div className={styles.author}>{t.author}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
