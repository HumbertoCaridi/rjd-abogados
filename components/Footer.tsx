import Link from "next/link";
import { site } from "@/lib/config";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div>
          <div className={styles.brand}>
            <span className={styles.brandRjd}>RJD</span>
            <span className={styles.brandSub}>ABOGADOS</span>
          </div>
          <p className={styles.desc}>
            Derecho de familia, laboral, penal y bienes raíces. Santiago centro y oriente.
          </p>
        </div>
        <div className={styles.cols}>
          <div className={styles.col}>
            <span className={styles.colTitle}>ÁREAS</span>
            <Link href="/familia">Familia</Link>
            <Link href="/laboral">Laboral</Link>
            <Link href="/penal">Penal</Link>
            <Link href="/bienes-raices">Bienes Raíces</Link>
          </div>
          <div className={styles.col}>
            <span className={styles.colTitle}>CONTACTO</span>
            <a href={site.waLink} target="_blank" rel="noopener">
              {site.phone}
            </a>
            <a href={site.mailLink}>{site.email}</a>
            <span>Santiago, Chile</span>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        © {new Date().getFullYear()} RJD Abogados. Todos los derechos reservados.
      </div>
    </footer>
  );
}
