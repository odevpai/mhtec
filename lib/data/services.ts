import { Globe, Wrench, Lightbulb, TrendingUp } from "lucide-react"
import type { LucideIcon } from "lucide-react"

export interface Service {
  id: string
  icon: LucideIcon
  title: string
  shortDescription: string
  fullDescription: string
  benefits: string[]
}

export const services: Service[] = [
  {
    id: "criacao-site",
    icon: Globe,
    title: "Criação de Site",
    shortDescription: "Sites profissionais que representam seu negócio online.",
    fullDescription:
      "Desenvolvemos sites institucionais e landing pages personalizadas, com design moderno e responsivo. Cada projeto é único e pensado para converter visitantes em clientes.",
    benefits: [
      "Design exclusivo e responsivo",
      "Otimizado para buscadores (SEO)",
      "Carregamento rápido",
      "Painel de edição simples",
    ],
  },
  {
    id: "manutencao",
    icon: Wrench,
    title: "Manutenção",
    shortDescription: "Seu site sempre atualizado, seguro e no ar.",
    fullDescription:
      "Cuidamos de tudo: atualizações de conteúdo, backups, segurança e hospedagem. Você foca no seu negócio enquanto a gente garante que seu site funcione perfeitamente.",
    benefits: [
      "Hospedagem incluída",
      "Backups automáticos",
      "Atualizações de conteúdo",
      "Suporte via WhatsApp",
    ],
  },
  {
    id: "consultoria",
    icon: Lightbulb,
    title: "Consultoria Digital",
    shortDescription: "Estratégia para digitalizar e crescer seu negócio.",
    fullDescription:
      "Analisamos seu negócio e criamos um plano de transformação digital sob medida: quais ferramentas usar, como automatizar processos e como se posicionar melhor no mercado.",
    benefits: [
      "Diagnóstico completo do negócio",
      "Plano de ação personalizado",
      "Indicação das melhores ferramentas",
      "Acompanhamento mensal",
    ],
  },
  {
    id: "trafego-pago",
    icon: TrendingUp,
    title: "Tráfego Pago",
    shortDescription: "Mais clientes para seu negócio via Google e Meta Ads.",
    fullDescription:
      "Gerenciamos suas campanhas de anúncios no Google e nas redes sociais para atrair clientes qualificados. Monitoramento constante e relatórios mensais de resultados.",
    benefits: [
      "Campanhas Google Ads e Meta Ads",
      "Segmentação precisa do público",
      "Relatório mensal de resultados",
      "Otimização contínua das campanhas",
    ],
  },
]
