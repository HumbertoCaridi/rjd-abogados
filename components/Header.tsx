"use client";

import { useState } from "react";
import Link from "next/link";
import AgendaButton from "./AgendaButton";
import styles from "./Header.module.css";

const NAV_LINKS = [
  { href: "/familia", label: "Familia" },
  { href: "/laboral", label: "Laboral" },
  { href: "/penal", label: "Penal" },
  { href: "/bienes-raices", label: "Bienes Raíces" },
  { href: "/#proceso", label: "Cómo trabajamos" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Link href="/#inicio" className={styles.brand} onClick={() => setOpen(false)}>
          <span className={styles.brandRjd}>RJD</span>
          <span className={styles.brandSub}>ABOGADOS</span>
        </Link>

        <nav className={styles.nav} aria-label="Navegación principal">
          <div className={styles.links}>
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
          <AgendaButton className={styles.cta}>Agenda tu asesoría gratuita</AgendaButton>
        </nav>

        <button
          type="button"
          className={styles.burger}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={open ? styles.burgerOpen : undefined} />
          <span className={open ? styles.burgerOpen : undefined} />
          <span className={open ? styles.burgerOpen : undefined} />
        </button>
      </div>

      {open && (
        <nav className={styles.mobileNav} aria-label="Menú móvil">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <AgendaButton className={styles.mobileCta} onClick={() => setOpen(false)}>
            Agenda tu asesoría gratuita
          </AgendaButton>
        </nav>
      )}
    </header>
  );
}
