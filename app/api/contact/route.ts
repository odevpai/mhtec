import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import { contactSchema, serviceLabels } from "@/lib/validations/contact"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  const body = await request.json()
  const result = contactSchema.safeParse(body)

  if (!result.success) {
    return NextResponse.json(
      { errors: result.error.flatten().fieldErrors },
      { status: 400 }
    )
  }

  const { name, email, phone, service, plan, message } = result.data
  const serviceLabel = serviceLabels[service]
  const contactEmail = process.env.CONTACT_EMAIL ?? "contato@mahel-studio.com.br"

  const { error } = await resend.emails.send({
    from: "MH Tecnologia <noreply@mahel-studio.com.br>",
    to: [contactEmail],
    replyTo: email,
    subject: `[MH Tecnologia] Novo contato: ${serviceLabel}`,
    text: [
      `Nome: ${name}`,
      `E-mail: ${email}`,
      `Telefone: ${phone ?? "não informado"}`,
      `Serviço: ${serviceLabel}`,
      plan ? `Plano de interesse: ${plan}` : null,
      `\nMensagem:\n${message}`,
    ]
      .filter(Boolean)
      .join("\n"),
  })

  if (error) {
    console.error("Resend error:", error)
    return NextResponse.json({ error: "Falha ao enviar mensagem. Tente novamente." }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
