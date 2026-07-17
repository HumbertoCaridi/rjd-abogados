"use client";

import { useState } from "react";
import styles from "./Faq.module.css";

const FAQS = [
  {
    q: "¿La primera asesoría realmente es gratis?",
    a: "Sí. La primera conversación es gratuita y sin compromiso: revisamos tu situación, resolvemos tus dudas y te explicamos con honestidad cómo podemos ayudarte.",
  },
  {
    q: "¿Cuánto demora un divorcio en Chile?",
    a: "Depende del tipo de divorcio. Un divorcio de común acuerdo puede resolverse en pocos meses, mientras que uno controvertido toma más tiempo. En la asesoría te damos un plazo estimado para tu caso.",
  },
  {
    q: "¿Cómo se determina la pensión de alimentos?",
    a: "Se calcula considerando las necesidades de los hijos y la capacidad económica de quien debe pagarla. Te ayudamos a solicitar, aumentar, rebajar o hacer cumplir una pensión.",
  },
  {
    q: "¿Atienden fuera de Santiago centro y oriente?",
    a: "Nuestra práctica se concentra en los tribunales de familia de Santiago centro y oriente. Escríbenos y evaluamos tu caso según la comuna.",
  },
  {
    q: "¿Cuáles son los costos y cómo se cobran?",
    a: "Definimos los honorarios por escrito antes de comenzar, con total transparencia. No hay sorpresas: sabrás desde el inicio qué incluye tu servicio.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<Record<number, boolean>>({});

  const toggle = (i: number) => setOpen((s) => ({ ...s, [i]: !s[i] }));

  return (
    <section className={styles.section}>
      <div className={`eyebrow ${styles.eyebrow}`}>Preguntas frecuentes</div>
      <h2 className={styles.h2}>Resolvemos tus dudas antes de empezar.</h2>
      <div className={styles.list}>
        {FAQS.map((item, i) => (
          <div key={item.q} className={styles.item}>
            <button
              type="button"
              className={styles.question}
              aria-expanded={Boolean(open[i])}
              onClick={() => toggle(i)}
            >
              <span className={styles.q}>{item.q}</span>
              <span className={styles.sign} aria-hidden="true">
                {open[i] ? "–" : "+"}
              </span>
            </button>
            {open[i] && <p className={styles.answer}>{item.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
