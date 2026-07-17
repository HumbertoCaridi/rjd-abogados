import Link from "next/link";
import styles from "./Areas.module.css";

const CHIPS_FAMILIA = [
  "Divorcios",
  "Pensiones de alimentos",
  "Tuición",
  "Relación directa y regular",
];

const OTRAS_AREAS = [
  {
    href: "/laboral",
    num: "02",
    title: "Derecho Laboral",
    desc: "Despidos injustificados, negociación con sindicatos y derecho laboral empresarial (lado del empleador).",
  },
  {
    href: "/penal",
    num: "03",
    title: "Derecho Penal",
    desc: "Defensa penal y representación judicial, incluida la defensa en casos de privación de libertad.",
  },
  {
    href: "/bienes-raices",
    num: "04",
    title: "Bienes Raíces",
    desc: "Asesoría legal en compraventa, corretaje de propiedades y partición de bienes.",
  },
];

export default function Areas() {
  return (
    <>
      <section id="areas" className={styles.head}>
        <div>
          <div className={`eyebrow ${styles.eyebrow}`}>Áreas de práctica</div>
          <h2 className={styles.h2}>Representación judicial y defensa donde más lo necesitas.</h2>
        </div>
        <p className={styles.headNote}>
          Nuestra especialidad es el derecho de familia, con equipos dedicados en materia
          laboral, penal y bienes raíces.
        </p>
      </section>

      <Link href="/familia" className={styles.featured}>
        <div className={styles.featuredGrid}>
          <div>
            <div className={styles.featuredTag}>01 · DESTACADO</div>
            <div className={styles.featuredTitle}>Derecho de Familia</div>
          </div>
          <p className={styles.featuredDesc}>
            Divorcios de común acuerdo y controvertidos, pensiones de alimentos, tuición,
            relación directa y regular, y todo asunto de tribunales de familia.
          </p>
          <div className={styles.chips}>
            {CHIPS_FAMILIA.map((chip) => (
              <span key={chip} className={styles.chip}>
                {chip}
              </span>
            ))}
          </div>
        </div>
      </Link>

      <div className={styles.grid}>
        {OTRAS_AREAS.map((area) => (
          <Link key={area.href} href={area.href} className={styles.card}>
            <div className={styles.cardNum}>{area.num}</div>
            <div className={styles.cardTitle}>{area.title}</div>
            <p className={styles.cardDesc}>{area.desc}</p>
            <div className={styles.cardLink}>Ver área →</div>
          </Link>
        ))}
      </div>
    </>
  );
}
