import { NextResponse } from "next/server";

/**
 * Endpoint del formulario de contacto.
 *
 * Conectable a un backend real vía variables de entorno (ver .env.example),
 * en orden de prioridad:
 *
 *   1. CONTACT_WEBHOOK_URL — reenvía el JSON a un webhook (CRM, Zapier, Make…).
 *   2. RESEND_API_KEY + CONTACT_TO_EMAIL — envía un correo vía Resend.
 *   3. Sin configuración — registra en el log del servidor y responde ok
 *      (permite probar el flujo completo en desarrollo).
 */

type ContactPayload = {
  nombre?: string;
  telefono?: string;
  correo?: string;
  area?: string;
  mensaje?: string;
};

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const nombre = payload.nombre?.trim() ?? "";
  const telefono = payload.telefono?.trim() ?? "";
  const correo = payload.correo?.trim() ?? "";
  const area = payload.area?.trim() || "Sin especificar";
  const mensaje = payload.mensaje?.trim() ?? "";

  if (!nombre || !telefono || !correo) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  try {
    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, telefono, correo, area, mensaje, origen: "sitio-web" }),
      });
      if (!res.ok) throw new Error(`webhook respondió ${res.status}`);
    } else if (resendApiKey && toEmail) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL ?? "RJD Abogados <onboarding@resend.dev>",
          to: [toEmail],
          reply_to: correo,
          subject: `Consulta web — ${area} — ${nombre}`,
          text: [
            `Nombre: ${nombre}`,
            `Teléfono: ${telefono}`,
            `Correo: ${correo}`,
            `Área: ${area}`,
            "",
            mensaje || "(sin mensaje)",
          ].join("\n"),
        }),
      });
      if (!res.ok) throw new Error(`Resend respondió ${res.status}`);
    } else {
      console.log("[contacto] Sin backend configurado; mensaje recibido:", {
        nombre,
        telefono,
        correo,
        area,
        mensaje,
      });
    }
  } catch (error) {
    console.error("[contacto] Error al entregar el mensaje:", error);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
