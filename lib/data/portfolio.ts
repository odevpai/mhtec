export interface PortfolioCase {
  id: string
  title: string
  description: string
  longDescription: string
  stack: string[]
  imageUrl: string
  repoUrl?: string
  demoUrl?: string
  type: "produto" | "cliente"
}

export const portfolioCases: PortfolioCase[] = [
  {
    id: "livepix-mvp",
    title: "LivePix MVP",
    description: "Plataforma de doações em tempo real para streamers via PIX.",
    longDescription:
      "Sistema completo para streamers receberem doações via PIX com alertas em tempo real no OBS. Arquitetura de microserviços com Kotlin + Spring Boot, React, WebSocket STOMP e Redis pub/sub.",
    stack: ["Kotlin", "Spring Boot", "React", "PostgreSQL", "Redis", "WebSocket", "Docker"],
    imageUrl: "/portfolio/livepix.png",
    repoUrl: "https://github.com/ecosta/livepix-mvp",
    type: "produto",
  },
]
