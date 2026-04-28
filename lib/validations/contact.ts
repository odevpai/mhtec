import { z } from "zod"

export const contactSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().optional(),
  service: z.enum(["criacao-site", "manutencao", "consultoria", "trafego-pago", "outro"], {
    error: "Selecione um serviço",
  }),
  plan: z.string().optional(),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
})

export type ContactFormData = z.infer<typeof contactSchema>

export const serviceLabels: Record<string, string> = {
  "criacao-site": "Criação de Site",
  manutencao: "Manutenção",
  consultoria: "Consultoria Digital",
  "trafego-pago": "Tráfego Pago",
  outro: "Outro",
}
