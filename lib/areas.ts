export type Area = {
  slug: string;
  eyebrow: string;
  title: string;
  h1: string;
  intro: string;
  services: { title: string; desc: string }[];
};

export const AREAS: Record<string, Area> = {
  familia: {
    slug: "familia",
    eyebrow: "Derecho de familia",
    title: "Derecho de Familia",
    h1: "El área que mejor conocemos: tu familia.",
    intro:
      "Divorcios, pensiones de alimentos, relación directa y regular, tuición y todo asunto de tribunales de familia. Te explicamos tu caso con claridad y te representamos de principio a fin.",
    services: [
      {
        title: "Divorcio culposo",
        desc: "Cuando existe una falta grave de uno de los cónyuges —violencia, abandono, infidelidad— que hace intolerable la vida en común. El proceso más exigente: hay que probar la causal ante el tribunal.",
      },
      {
        title: "Divorcio unilateral",
        desc: "Lo pide uno solo de los cónyuges acreditando el cese de convivencia por al menos tres años. Te acompañamos en la prueba y en la negociación de alimentos, cuidado personal y bienes.",
      },
      {
        title: "Divorcio de común acuerdo",
        desc: "Ambos cónyuges presentan juntos un acuerdo completo y suficiente, con al menos un año de cese de convivencia. El camino más rápido; cuidamos que el acuerdo sea aprobado sin trabas.",
      },
      {
        title: "Pensiones de alimentos",
        desc: "Solicitud, aumento, rebaja y cobro de pensiones de alimentos, incluidas medidas por pensiones impagas.",
      },
      {
        title: "Relación directa y regular",
        desc: "Fijación, modificación y cumplimiento del régimen de visitas, para que separarte de tu pareja no sea separarte de tus hijos.",
      },
      {
        title: "Tuición (cuidado personal)",
        desc: "Definición del cuidado personal de los niños, de común acuerdo o ante el tribunal, siempre desde su interés superior.",
      },
    ],
  },
  laboral: {
    slug: "laboral",
    eyebrow: "Derecho laboral",
    title: "Derecho Laboral",
    h1: "Defensa laboral para trabajadores y empresas.",
    intro:
      "Si perdiste tu trabajo de forma injusta, o lideras una empresa que necesita orden y respaldo en lo laboral, te representamos con la misma claridad de siempre.",
    services: [
      {
        title: "Despidos injustificados",
        desc: "Demanda por despido injustificado, nulidad del despido y tutela de derechos fundamentales del trabajador.",
      },
      {
        title: "Negociación con sindicatos",
        desc: "Acompañamiento en negociaciones colectivas y en la gestión de relaciones sindicales.",
      },
      {
        title: "Derecho laboral empresarial",
        desc: "Asesoría al empleador: contratos, desvinculaciones, cumplimiento normativo y defensa ante demandas.",
      },
    ],
  },
  penal: {
    slug: "penal",
    eyebrow: "Derecho penal",
    title: "Derecho Penal",
    h1: "Defensa penal cuando cada hora cuenta.",
    intro:
      "Representación de imputados en todas las etapas del proceso penal, con información clara y sin falsas promesas para ti y tu familia.",
    services: [
      {
        title: "Defensa penal",
        desc: "Representación judicial en todas las etapas del proceso: investigación, formalización, juicio y recursos.",
      },
      {
        title: "Privación de libertad",
        desc: "Defensa en casos de detención, prisión preventiva y medidas cautelares, con gestión oportuna de audiencias y recursos.",
      },
    ],
  },
  "bienes-raices": {
    slug: "bienes-raices",
    eyebrow: "Bienes raíces",
    title: "Bienes Raíces",
    h1: "Respaldo legal para tu propiedad.",
    intro:
      "Comprar, vender o dividir una propiedad son decisiones grandes — muchas veces parte del mismo proceso de separación. Te acompañamos de principio a fin.",
    services: [
      {
        title: "Compra y venta",
        desc: "Estudio de títulos, promesas y compraventas seguras, hasta la inscripción en el Conservador.",
      },
      {
        title: "Corretaje de propiedades",
        desc: "Gestionamos la venta o compra de tu propiedad con asesoría legal incluida en cada etapa.",
      },
      {
        title: "Partición de bienes",
        desc: "División de comunidades tras un divorcio o una herencia, buscando acuerdos y litigando cuando es necesario.",
      },
    ],
  },
};
