export interface Plan {
  id: string
  name: string
  setup: number
  monthly: number
  description: string
  features: string[]
  highlighted?: boolean
  ctaLabel: string
}

export const plans: Plan[] = [
  {
    id: "basico",
    name: "Básico",
    setup: 800,
    monthly: 150,
    description: "Ideal para quem quer começar com presença digital profissional.",
    features: [
      "Site com até 5 páginas",
      "Design responsivo (mobile e desktop)",
      "Hospedagem e domínio incluídos",
      "Manutenção e suporte mensal",
      "Atualização de conteúdo (até 2x/mês)",
      "Suporte via WhatsApp",
    ],
    ctaLabel: "Começar com Básico",
  },
  {
    id: "profissional",
    name: "Profissional",
    setup: 1500,
    monthly: 280,
    description: "Para negócios que querem crescer com presença digital e tráfego.",
    features: [
      "Site com até 10 páginas",
      "Design responsivo exclusivo",
      "Hospedagem e domínio incluídos",
      "Manutenção e suporte prioritário",
      "Atualizações de conteúdo ilimitadas",
      "Gestão de tráfego pago básico (Google ou Meta)",
      "Relatório mensal de resultados",
    ],
    highlighted: true,
    ctaLabel: "Começar com Profissional",
  },
]
