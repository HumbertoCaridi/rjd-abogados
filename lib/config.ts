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
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ?? "Hola RJD Abogados";

/**
 * URL embebible del widget de Calendly (hero + modal), con los parámetros
 * de color de Calendly ajustados a la paleta de la marca (oro/crema/ink)
 * para que el widget se sienta parte del sitio. hide_event_type_details y
 * hide_gdpr_banner son parámetros oficiales de Calendly: ocultan el bloque
 * de nombre/descripción/duración y el aviso de cookies en TODOS los pasos
 * del flujo (fecha, hora, formulario) — más robusto que recortar con CSS,
 * que solo calzaba con un paso a la vez.
 */
const calendarEmbedUrl =
  process.env.NEXT_PUBLIC_CALENDAR_URL ??
  "https://calendly.com/hcaridi/rjdabogados-30min?primary_color=d3a221&text_color=2a2420&background_color=faf5ea&locale=es&hide_event_type_details=1&hide_gdpr_banner=1";

/** Link de agendamiento (destino de los botones "Agendar", pestaña nueva). */
const calendarLink =
  process.env.NEXT_PUBLIC_CALENDAR_LINK ?? "https://calendly.com/hcaridi/rjdabogados-30min";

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
