# Mahel Studio Tecnologia — Design

**Data:** 2026-04-27
**Autor:** Edson Lima Costa
**Objetivo:** Site institucional multi-page da Mahel Studio Tecnologia, empresa de consultoria e soluções tech para prestadores de serviço. Serve como presença digital da empresa e portfólio pessoal. Nasce estático e evolui para plataforma com área do cliente.

---

## 1. Visão Geral

A Mahel Studio Tecnologia oferece consultoria digital e soluções de tecnologia para prestadores de serviço em geral (generalista). O site é o primeiro ponto de contato com clientes potenciais, deve transmitir credibilidade técnica e converter visitantes em leads. A identidade visual é dark (padrão) com toggle para light mode.

O modelo de negócio é setup (valor único) + mensalidade recorrente, com evolução planejada para planos com tiers. O site já nasce com a estrutura pronta para receber área de cliente autenticada na fase 2.

---

## 2. Stack

| Camada | Tecnologia | Motivo |
|---|---|---|
| Framework | Next.js 15 (App Router) | SSG nativo, SEO, escala para área de cliente |
| Estilo | Tailwind CSS + shadcn/ui | Componentes prontos, visual profissional |
| Animações | Framer Motion | Transições e efeitos de impacto visual |
| Tema | next-themes | Toggle dark/light sem flash |
| Formulário | React Hook Form + Resend | Email de contato sem backend próprio |
| Deploy | Vercel (gratuito) | Zero configuração, CI/CD automático via GitHub |

**Backend futuro:** Kotlin + Spring Boot (mesma decisão do livepix-mvp). Quando pronto, substitui o Resend e adiciona autenticação JWT para área de cliente.

---

## 3. Estrutura de Páginas

### Fase 1 — Lançamento (semanas)

| Rota | Página | Objetivo |
|---|---|---|
| `/` | Home | Hero, proposta de valor, serviços resumidos, CTA |
| `/servicos` | Serviços | Detalhe de cada serviço com benefícios |
| `/portfolio` | Portfólio | Cases reais com descrição técnica e links |
| `/planos` | Planos | Tabela de preços: setup + mensalidade |
| `/contato` | Contato | Formulário + WhatsApp + email |

### Fase 2 — Com Backend Kotlin

| Rota | Página |
|---|---|
| `/login` | Autenticação do cliente |
| `/dashboard` | Área do cliente: serviços contratados, faturas, status |
| `/admin` | Painel interno: gerenciar clientes e contratos |

As rotas de fase 2 são adicionadas ao App Router sem alterar as páginas existentes.

---

## 4. Conteúdo por Página

### Home (`/`)
- **Hero:** nome da empresa + tagline curta + CTA principal ("Quero digitalizar meu negócio" → `/contato`)
- **Serviços resumidos:** cards dos 4 serviços com ícone, título e frase curta → link para `/servicos`
- **Como funciona:** 3 passos simples (conversa → proposta → execução)
- **Portfólio destaque:** 1 case em destaque (livepix-mvp) → link para `/portfolio`
- **CTA final:** faixa de conversão antes do footer

### Serviços (`/servicos`)
| Serviço | Descrição |
|---|---|
| Criação de site | Site institucional ou landing page personalizada |
| Manutenção | Atualizações, correções, hospedagem e suporte |
| Consultoria digital | Diagnóstico e estratégia de transformação digital |
| Tráfego pago | Gestão de campanhas Google Ads e Meta Ads |

### Portfólio (`/portfolio`)
- **livepix-mvp:** plataforma de doações para streamers com PIX em tempo real, microserviços, WebSocket, React + Kotlin. Link para repositório/demo.
- Grid preparado para receber cases de clientes reais com imagem, descrição e tecnologias usadas.

### Planos (`/planos`)
- Tabela comparativa: **Setup** (valor único) + **Mensalidade** (recorrente)
- Fase 2 evolui para tiers: Básico, Profissional, Empresarial
- CTA em cada plano → `/contato`

### Contato (`/contato`)
- Formulário: nome, email, telefone, tipo de serviço (select), mensagem
- Envio via Resend (email para Edson) → substituído por backend Kotlin na fase 2
- Links diretos: WhatsApp, email, LinkedIn

---

## 5. Identidade Visual

- **Modo padrão:** dark (fundo `#09090b` ou similar)
- **Modo alternativo:** light (toggle no header, persiste via `localStorage`)
- **Acentuação:** roxo/azul elétrico (`#7c3aed` / `#3b82f6`)
- **Referências:** Linear, Vercel — clean, sofisticado, tech
- **Tipografia:** Inter ou Geist (padrão do Next.js 15)
- **Animações:** entrada de seções por scroll com Framer Motion, transições suaves entre páginas

---

## 6. Componentes Compartilhados

- **Header:** logo + navegação (Home, Serviços, Portfólio, Planos, Contato) + toggle dark/light + botão CTA
- **Footer:** links de navegação, redes sociais, email, copyright
- **CTABanner:** componente reutilizável de faixa de conversão usado em múltiplas páginas
- **ServiceCard:** card de serviço com ícone, título, descrição
- **PortfolioCard:** card de case com imagem, título, stack, link

---

## 7. Estrutura do Repositório

```
mahel-studio/
├── app/
│   ├── layout.tsx          ← Header, Footer, ThemeProvider
│   ├── page.tsx            ← Home
│   ├── servicos/
│   │   └── page.tsx
│   ├── portfolio/
│   │   └── page.tsx
│   ├── planos/
│   │   └── page.tsx
│   └── contato/
│       └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── ui/                 ← shadcn/ui (gerado automaticamente)
│   └── shared/
│       ├── CTABanner.tsx
│       ├── ServiceCard.tsx
│       └── PortfolioCard.tsx
├── lib/
│   └── resend.ts           ← cliente Resend para formulário de contato
├── public/
│   └── portfolio/          ← imagens dos cases
├── docs/superpowers/specs/
└── package.json
```

---

## 8. Deploy e Infraestrutura

| Componente | Provedor | Custo |
|---|---|---|
| Frontend | Vercel (hobby) | R$ 0 |
| Domínio | Registro.br ou similar | ~R$ 40/ano |
| Email transacional | Resend (free tier) | R$ 0 |

CI/CD automático via integração GitHub → Vercel. Push na `main` faz deploy.

---

## 9. Estratégia de Evolução

```
Fase 1 (semanas)              Fase 2 (com Kotlin pronto)
──────────────────────        ──────────────────────────────
Site estático              →  Site + área de cliente autenticada
Resend (formulário)        →  Backend Kotlin gerencia leads e contratos
Sem autenticação           →  Spring Security + JWT (padrão livepix-mvp)
Planos estáticos           →  Planos gerenciados no painel admin
```

---

## 10. Fora do Escopo da Fase 1

- Área do cliente (`/dashboard`, `/login`, `/admin`)
- Blog ou seção de conteúdo
- Pagamento online de mensalidade
- Chatbot ou atendimento automatizado
- Painel de métricas de tráfego pago
