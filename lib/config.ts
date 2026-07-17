/**
 * Configuración del sitio.
 *
 * Los defaults son los datos reales del cliente; se pueden sobreescribir
 * por variables de entorno (ver .env.example).
 */

const phone = process.env.NEXT_PUBLIC_PHONE ?? "+56 9 8379 0927";
const email = process.env.NEXT_PUBLIC_EMAIL ?? "hcaridi@gmail.com";

/** Mensaje precargado al abrir la conversación de WhatsApp. */
const whatsappMessage =
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ?? "Hola RJD de Abogados";

/** URL embebible del widget de calendario (iframe del hero). */
const calendarEmbedUrl =
  process.env.NEXT_PUBLIC_CALENDAR_URL ??
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3JdNBgma28OXigamVzCQHZKOv13yJ8tneJ3czTCTAQ0nfIXHJEOBUFN51nrCDiqRwPtSi2MyBJ?gv=true";

/** Link corto de agendamiento (destino de los botones "Agendar", pestaña nueva). */
const calendarLink =
  process.env.NEXT_PUBLIC_CALENDAR_LINK ?? "https://calendar.app.google/WLQUWfALHFjebaah9";

const agendaDestination = calendarLink !== "" ? calendarLink : calendarEmbedUrl;

export const site = {
  phone,
  email,
  calendarEmbedUrl,
  calendarLink,
  hasCalendar: calendarEmbedUrl !== "",
  /** CTA "Agendar": al link de agenda si existe; si no, al formulario. */
  agendaLink: agendaDestination !== "" ? agendaDestination : "/#contacto",
  agendaTarget: agendaDestination !== "" ? "_blank" : undefined,
  waLink: `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMessage)}`,
  mailLink: `mailto:${email}`,
} as const;
