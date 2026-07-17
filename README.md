# RJD Abogados — Sitio web (Next.js)

Landing de RJD Abogados recreada pixel-perfect desde el handoff de diseño
(`design_handoff_rjd_abogados`), más las 4 páginas de área. Next.js (App Router) +
TypeScript + CSS Modules.

## Correr en desarrollo

```bash
npm install
npm run dev
```

Abre <http://localhost:3000>.

## Configuración (todo conectable por env vars)

Los datos reales del cliente (teléfono, correo, calendario de Calendly) vienen como defaults en
`lib/config.ts`, así que el sitio funciona sin configurar nada. Para sobreescribirlos o
conectar el formulario, copia `.env.example` a `.env.local`:

| Variable | Qué hace |
|---|---|
| `NEXT_PUBLIC_PHONE` | Teléfono mostrado en el sitio; alimenta el link de WhatsApp (`wa.me`). |
| `NEXT_PUBLIC_EMAIL` | Correo mostrado; alimenta el `mailto:`. |
| `NEXT_PUBLIC_WHATSAPP_MESSAGE` | Mensaje precargado al abrir la conversación de WhatsApp (default: "Hola RJD Abogados"). |
| `NEXT_PUBLIC_CALENDAR_URL` | URL **embebible** de Calendly (con `primary_color`/`text_color`/`background_color` calzados a la marca); es el widget del hero y del modal. Vacía → botones al formulario. |
| `NEXT_PUBLIC_CALENDAR_LINK` | Link de agendamiento (`calendly.com/...`); destino de los botones "Agendar asesoría gratuita" en pestaña nueva. |
| `CONTACT_WEBHOOK_URL` | **Formulario, opción A:** el endpoint `/api/contact` reenvía el JSON a este webhook (CRM, Zapier, Make…). |
| `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (+ `CONTACT_FROM_EMAIL`) | **Formulario, opción B:** envío por correo vía Resend. |

Sin backend configurado, el formulario funciona igual (loguea en el servidor y muestra el
estado de éxito), útil para desarrollo.

- Formulario: `components/Contacto.tsx` (cliente: loading / éxito / error) + `app/api/contact/route.ts` (entrega).
- Widget de calendario: `components/CalendlyEmbed.tsx` (usado por `Hero.tsx` y `AgendaModal.tsx`) + `lib/config.ts`. El script de Calendly se carga una vez en `app/layout.tsx`.

## Estructura

```
app/
  page.tsx            Landing (secciones en components/)
  familia/  laboral/  penal/  bienes-raices/   Páginas de área
  api/contact/route.ts                          Endpoint del formulario
components/           Una sección por componente + CSS Module
lib/config.ts         Teléfono, correo, calendario (env + defaults del handoff)
lib/areas.ts          Contenido de las páginas de área
app/globals.css       Design tokens del handoff (paleta, tipografía, patrones)
```

## Pendientes de contenido (placeholders del handoff)

- Nombre real del abogado y credenciales (hoy: "Rodrigo J. Díaz").
- Cifras reales (+15 años, +500 casos).
- Testimonios reales, con consentimiento (`components/Testimonios.tsx`).
- URL definitiva del calendario.
- Textos legales revisados por el abogado.

## Deploy

Pensado para Vercel: `vercel deploy` o conectar el repo. Configurar las env vars del punto
anterior en el proyecto.
