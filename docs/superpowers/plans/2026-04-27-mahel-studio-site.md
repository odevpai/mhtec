# Mahel Studio Tecnologia — Site Institucional Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir e deployar o site institucional multi-page da Mahel Studio Tecnologia com dark/light mode, formulário de contato via Resend e vitrine de portfólio.

**Architecture:** Next.js 15 App Router com páginas estáticas (SSG), layout compartilhado (Header/Footer com ThemeProvider), e uma API route para o formulário de contato. Toda a estrutura de rotas já acomoda a futura área de cliente autenticada sem reescrita.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, next-themes, React Hook Form, Zod, Resend, Jest, React Testing Library

---

## Estrutura de Arquivos

```
mahel-studio/
├── app/
│   ├── layout.tsx                  ← Root layout: ThemeProvider, Header, Footer
│   ├── page.tsx                    ← Home page (compõe seções)
│   ├── servicos/page.tsx           ← Página de serviços
│   ├── portfolio/page.tsx          ← Página de portfólio
│   ├── planos/page.tsx             ← Página de planos e preços
│   ├── contato/page.tsx            ← Página de contato (formulário)
│   └── api/
│       └── contact/route.ts        ← API route: valida e envia email via Resend
├── components/
│   ├── layout/
│   │   ├── Header.tsx              ← Navegação + ThemeToggle + mobile menu
│   │   ├── Footer.tsx              ← Links, social, copyright
│   │   └── ThemeToggle.tsx         ← Botão dark/light
│   ├── home/
│   │   ├── HeroSection.tsx         ← Hero com CTA principal
│   │   ├── ServicesSection.tsx     ← Cards resumidos dos 4 serviços
│   │   ├── HowItWorksSection.tsx   ← 3 passos do processo
│   │   └── PortfolioHighlight.tsx  ← Destaque do livepix-mvp
│   └── shared/
│       ├── CTABanner.tsx           ← Faixa de conversão reutilizável
│       ├── ServiceCard.tsx         ← Card de serviço com ícone
│       └── PortfolioCard.tsx       ← Card de case de portfólio
├── lib/
│   ├── validations/contact.ts      ← Schema Zod do formulário de contato
│   └── data/
│       ├── services.ts             ← Dados dos 4 serviços
│       ├── plans.ts                ← Dados dos planos com preços
│       └── portfolio.ts            ← Dados dos cases de portfólio
├── __tests__/
│   ├── api/contact.test.ts         ← Testa a API route (validação + envio)
│   └── components/
│       ├── ServiceCard.test.tsx
│       ├── PortfolioCard.test.tsx
│       └── CTABanner.test.tsx
├── public/
│   └── portfolio/                  ← Imagens dos cases (ex: livepix.png)
├── .env.local.example
└── jest.config.ts
```

---

## Task 1: Inicializar o projeto Next.js 15

**Files:**
- Create: `mahel-studio/` (projeto inteiro)
- Create: `jest.config.ts`
- Create: `.env.local.example`

- [ ] **Step 1: Criar o projeto Next.js 15 com TypeScript e Tailwind**

```bash
cd /home/ecosta/development
npx create-next-app@latest mahel-studio \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir=false \
  --import-alias="@/*"
cd mahel-studio
```

Responder as prompts: escolher `No` para Turbopack se perguntar (estabilidade), `Yes` para App Router.

- [ ] **Step 2: Instalar dependências adicionais**

```bash
npm install next-themes framer-motion react-hook-form zod @hookform/resolvers resend lucide-react
npm install -D jest @testing-library/react @testing-library/jest-dom @testing-library/user-event jest-environment-jsdom ts-jest @types/jest
```

- [ ] **Step 3: Inicializar shadcn/ui**

```bash
npx shadcn@latest init
```

Escolher: Style `Default`, base color `Zinc`, CSS variables `Yes`.

```bash
npx shadcn@latest add button card input label textarea select navigation-menu
```

- [ ] **Step 4: Configurar Tailwind para dark mode por classe**

Substituir o conteúdo de `tailwind.config.ts`:

```ts
import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        violet: {
          500: "#8b5cf6",
          600: "#7c3aed",
          700: "#6d28d9",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 5: Configurar Jest**

Criar `jest.config.ts`:

```ts
import type { Config } from "jest"
import nextJest from "next/jest.js"

const createJestConfig = nextJest({ dir: "./" })

const config: Config = {
  coverageProvider: "v8",
  testEnvironment: "jsdom",
  setupFilesAfterFramework: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
}

export default createJestConfig(config)
```

Criar `jest.setup.ts`:

```ts
import "@testing-library/jest-dom"
```

Adicionar ao `package.json` (dentro de `"scripts"`):

```json
"test": "jest",
"test:watch": "jest --watch",
"test:coverage": "jest --coverage"
```

- [ ] **Step 6: Criar arquivo de variáveis de ambiente de exemplo**

Criar `.env.local.example`:

```
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_EMAIL=seu-email@mahel-studio.com.br
```

Criar `.env.local` com seus valores reais (não commitar).

Adicionar ao `.gitignore` (verificar se já existe):
```
.env.local
```

- [ ] **Step 7: Criar estrutura de diretórios**

```bash
mkdir -p components/layout components/home components/shared
mkdir -p lib/validations lib/data
mkdir -p __tests__/api __tests__/components
mkdir -p public/portfolio
```

- [ ] **Step 8: Commitar o setup inicial**

```bash
git init
git add .
git commit -m "feat: initialize Next.js 15 project with Tailwind, shadcn/ui, and Jest"
```

---

## Task 2: Theme system (dark/light com next-themes)

**Files:**
- Create: `components/layout/ThemeToggle.tsx`
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Criar o componente ThemeToggle**

Criar `components/layout/ThemeToggle.tsx`:

```tsx
"use client"

import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="w-9 h-9" />
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="rounded-lg p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
      aria-label="Alternar tema"
    >
      {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  )
}
```

- [ ] **Step 2: Configurar globals.css com variáveis de cor**

Substituir o conteúdo de `app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 240 10% 3.9%;
    --card: 0 0% 98%;
    --card-foreground: 240 10% 3.9%;
    --border: 240 5.9% 90%;
    --muted: 240 4.8% 95.9%;
    --muted-foreground: 240 3.8% 46.1%;
    --accent-violet: 263 73% 55%;
  }

  .dark {
    --background: 240 10% 3.9%;
    --foreground: 240 5% 96%;
    --card: 240 10% 7%;
    --card-foreground: 240 5% 96%;
    --border: 240 3.7% 15.9%;
    --muted: 240 3.7% 15.9%;
    --muted-foreground: 240 5% 64.9%;
    --accent-violet: 263 73% 55%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

- [ ] **Step 3: Configurar o root layout com ThemeProvider**

Substituir `app/layout.tsx`:

```tsx
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "next-themes"
import "./globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Mahel Studio Tecnologia",
  description: "Consultoria e soluções de tecnologia para prestadores de serviço. Sites profissionais, manutenção, consultoria digital e tráfego pago.",
  openGraph: {
    title: "Mahel Studio Tecnologia",
    description: "Tecnologia que transforma seu negócio",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
```

- [ ] **Step 4: Commitar o theme system**

```bash
git add components/layout/ThemeToggle.tsx app/layout.tsx app/globals.css
git commit -m "feat: add dark/light theme system with next-themes"
```

---

## Task 3: Componente Header

**Files:**
- Create: `components/layout/Header.tsx`

- [ ] **Step 1: Criar o Header com navegação e ThemeToggle**

Criar `components/layout/Header.tsx`:

```tsx
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "./ThemeToggle"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/servicos", label: "Serviços" },
  { href: "/portfolio", label: "Portfólio" },
  { href: "/planos", label: "Planos" },
  { href: "/contato", label: "Contato" },
]

export function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
          Mahel<span className="text-violet-600">Studio</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-violet-600"
                  : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/contato"
            className="hidden md:inline-flex items-center bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Fale conosco
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-zinc-500 dark:text-zinc-400"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-medium ${
                pathname === link.href
                  ? "text-violet-600"
                  : "text-zinc-500 dark:text-zinc-400"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contato"
            onClick={() => setMenuOpen(false)}
            className="inline-flex justify-center bg-violet-600 text-white text-sm font-semibold px-4 py-2 rounded-lg"
          >
            Fale conosco
          </Link>
        </div>
      )}
    </header>
  )
}
```

- [ ] **Step 2: Adicionar Header e espaçamento ao layout**

Modificar `app/layout.tsx` — adicionar Header e padding-top para compensar o header fixo:

```tsx
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "next-themes"
import { Header } from "@/components/layout/Header"
import "./globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Mahel Studio Tecnologia",
  description: "Consultoria e soluções de tecnologia para prestadores de serviço. Sites profissionais, manutenção, consultoria digital e tráfego pago.",
  openGraph: {
    title: "Mahel Studio Tecnologia",
    description: "Tecnologia que transforma seu negócio",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Header />
          <main className="pt-16">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
```

- [ ] **Step 3: Commitar o Header**

```bash
git add components/layout/Header.tsx app/layout.tsx
git commit -m "feat: add fixed Header with navigation and dark/light toggle"
```

---

## Task 4: Componente Footer

**Files:**
- Create: `components/layout/Footer.tsx`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Criar o Footer**

Criar `components/layout/Footer.tsx`:

```tsx
import Link from "next/link"
import { Github, Linkedin, Instagram } from "lucide-react"

const navLinks = [
  { href: "/servicos", label: "Serviços" },
  { href: "/portfolio", label: "Portfólio" },
  { href: "/planos", label: "Planos" },
  { href: "/contato", label: "Contato" },
]

const socialLinks = [
  { href: "https://linkedin.com/in/edsonlimacosta", icon: Linkedin, label: "LinkedIn" },
  { href: "https://github.com/ecosta", icon: Github, label: "GitHub" },
  { href: "https://instagram.com/mahelstudio", icon: Instagram, label: "Instagram" },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <Link href="/" className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
              Mahel<span className="text-violet-600">Studio</span>
            </Link>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
              Soluções de tecnologia para prestadores de serviço crescerem online.
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Menu</span>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">Contato</span>
            <a
              href="mailto:contato@mahel-studio.com.br"
              className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-violet-600 transition-colors"
            >
              contato@mahel-studio.com.br
            </a>
            <div className="flex gap-3 mt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-zinc-400 hover:text-violet-600 transition-colors"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-center text-xs text-zinc-400">
          © {year} Mahel Studio Tecnologia. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 2: Adicionar Footer ao layout**

Modificar `app/layout.tsx` — adicionar `<Footer />` após o `<main>`:

```tsx
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "next-themes"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import "./globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Mahel Studio Tecnologia",
  description: "Consultoria e soluções de tecnologia para prestadores de serviço. Sites profissionais, manutenção, consultoria digital e tráfego pago.",
  openGraph: {
    title: "Mahel Studio Tecnologia",
    description: "Tecnologia que transforma seu negócio",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Header />
          <main className="pt-16">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
```

- [ ] **Step 3: Commitar o Footer**

```bash
git add components/layout/Footer.tsx app/layout.tsx
git commit -m "feat: add Footer with navigation links and social icons"
```

---

## Task 5: Dados e componentes compartilhados

**Files:**
- Create: `lib/data/services.ts`
- Create: `lib/data/plans.ts`
- Create: `lib/data/portfolio.ts`
- Create: `components/shared/ServiceCard.tsx`
- Create: `components/shared/PortfolioCard.tsx`
- Create: `components/shared/CTABanner.tsx`
- Create: `__tests__/components/ServiceCard.test.tsx`
- Create: `__tests__/components/PortfolioCard.test.tsx`
- Create: `__tests__/components/CTABanner.test.tsx`

- [ ] **Step 1: Criar os dados de serviços**

Criar `lib/data/services.ts`:

```ts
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
```

- [ ] **Step 2: Criar os dados de planos**

Criar `lib/data/plans.ts`:

```ts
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
```

- [ ] **Step 3: Criar os dados de portfólio**

Criar `lib/data/portfolio.ts`:

```ts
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
```

- [ ] **Step 4: Escrever os testes dos componentes compartilhados**

Criar `__tests__/components/ServiceCard.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react"
import { ServiceCard } from "@/components/shared/ServiceCard"
import { Globe } from "lucide-react"

describe("ServiceCard", () => {
  const props = {
    icon: Globe,
    title: "Criação de Site",
    description: "Sites profissionais.",
  }

  it("renders title and description", () => {
    render(<ServiceCard {...props} />)
    expect(screen.getByText("Criação de Site")).toBeInTheDocument()
    expect(screen.getByText("Sites profissionais.")).toBeInTheDocument()
  })
})
```

Criar `__tests__/components/PortfolioCard.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react"
import { PortfolioCard } from "@/components/shared/PortfolioCard"

describe("PortfolioCard", () => {
  const props = {
    title: "LivePix MVP",
    description: "Plataforma de doações.",
    stack: ["Kotlin", "React"],
    imageUrl: "/portfolio/livepix.png",
  }

  it("renders title, description and stack tags", () => {
    render(<PortfolioCard {...props} />)
    expect(screen.getByText("LivePix MVP")).toBeInTheDocument()
    expect(screen.getByText("Plataforma de doações.")).toBeInTheDocument()
    expect(screen.getByText("Kotlin")).toBeInTheDocument()
    expect(screen.getByText("React")).toBeInTheDocument()
  })
})
```

Criar `__tests__/components/CTABanner.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react"
import { CTABanner } from "@/components/shared/CTABanner"

describe("CTABanner", () => {
  it("renders title and CTA link", () => {
    render(
      <CTABanner
        title="Pronto para digitalizar?"
        ctaLabel="Entrar em contato"
        ctaHref="/contato"
      />
    )
    expect(screen.getByText("Pronto para digitalizar?")).toBeInTheDocument()
    const link = screen.getByRole("link", { name: "Entrar em contato" })
    expect(link).toHaveAttribute("href", "/contato")
  })
})
```

- [ ] **Step 5: Rodar os testes — devem falhar (componentes não existem ainda)**

```bash
npm test -- --testPathPattern="components"
```

Expected: FAIL com "Cannot find module '@/components/shared/ServiceCard'"

- [ ] **Step 6: Criar ServiceCard**

Criar `components/shared/ServiceCard.tsx`:

```tsx
import type { LucideIcon } from "lucide-react"

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
}

export function ServiceCard({ icon: Icon, title, description }: ServiceCardProps) {
  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-6 hover:border-violet-600 dark:hover:border-violet-600 transition-colors group">
      <Icon className="text-violet-600 mb-4 group-hover:scale-110 transition-transform" size={32} />
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">{title}</h3>
      <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">{description}</p>
    </div>
  )
}
```

- [ ] **Step 7: Criar PortfolioCard**

Criar `components/shared/PortfolioCard.tsx`:

```tsx
import Image from "next/image"
import Link from "next/link"
import { ExternalLink, Github } from "lucide-react"

interface PortfolioCardProps {
  title: string
  description: string
  stack: string[]
  imageUrl: string
  repoUrl?: string
  demoUrl?: string
}

export function PortfolioCard({ title, description, stack, imageUrl, repoUrl, demoUrl }: PortfolioCardProps) {
  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 overflow-hidden">
      <div className="relative h-48 bg-zinc-200 dark:bg-zinc-800">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none"
          }}
        />
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">{title}</h3>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {stack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-medium px-2 py-1 rounded-md bg-violet-100 dark:bg-violet-950 text-violet-700 dark:text-violet-300"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-3">
          {repoUrl && (
            <a
              href={repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 hover:text-violet-600 transition-colors"
            >
              <Github size={16} /> Repositório
            </a>
          )}
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 hover:text-violet-600 transition-colors"
            >
              <ExternalLink size={16} /> Demo
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 8: Criar CTABanner**

Criar `components/shared/CTABanner.tsx`:

```tsx
import Link from "next/link"

interface CTABannerProps {
  title: string
  subtitle?: string
  ctaLabel: string
  ctaHref: string
}

export function CTABanner({ title, subtitle, ctaLabel, ctaHref }: CTABannerProps) {
  return (
    <section className="bg-violet-600 dark:bg-violet-700 py-16 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
        {subtitle && <p className="text-violet-100 mb-8 text-lg">{subtitle}</p>}
        <Link
          href={ctaHref}
          className="inline-block bg-white text-violet-600 font-semibold px-8 py-4 rounded-lg hover:bg-violet-50 transition-colors text-lg"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  )
}
```

- [ ] **Step 9: Rodar os testes — devem passar**

```bash
npm test -- --testPathPattern="components"
```

Expected: PASS (3 test suites, 3 tests)

- [ ] **Step 10: Commitar os componentes compartilhados**

```bash
git add lib/data/ components/shared/ __tests__/components/
git commit -m "feat: add shared components (ServiceCard, PortfolioCard, CTABanner) and data files"
```

---

## Task 6: Home page

**Files:**
- Create: `components/home/HeroSection.tsx`
- Create: `components/home/ServicesSection.tsx`
- Create: `components/home/HowItWorksSection.tsx`
- Create: `components/home/PortfolioHighlight.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Criar HeroSection**

Criar `components/home/HeroSection.tsx`:

```tsx
"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="min-h-[90vh] flex items-center justify-center px-6 py-24 bg-gradient-to-b from-violet-50/30 dark:from-violet-950/20 to-transparent">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400 border border-violet-200 dark:border-violet-800 rounded-full px-4 py-1.5 mb-6"
        >
          Consultoria e Soluções de Tecnologia
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-zinc-900 dark:text-zinc-100 mb-6 leading-tight"
        >
          Tecnologia que{" "}
          <span className="text-violet-600">transforma</span>{" "}
          seu negócio
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xl text-zinc-500 dark:text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Sites profissionais, consultoria digital e gestão de tráfego pago para prestadores de serviço que querem crescer online.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/contato"
            className="inline-block bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
          >
            Quero digitalizar meu negócio
          </Link>
          <Link
            href="/planos"
            className="inline-block border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-violet-600 hover:text-violet-600 font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
          >
            Ver planos e preços
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Criar ServicesSection**

Criar `components/home/ServicesSection.tsx`:

```tsx
"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ServiceCard } from "@/components/shared/ServiceCard"
import { services } from "@/lib/data/services"

export function ServicesSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
            O que oferecemos
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            Soluções completas para sua presença digital, do zero ao crescimento acelerado.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.shortDescription}
              />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/servicos"
            className="text-sm font-medium text-violet-600 hover:text-violet-700 underline underline-offset-4"
          >
            Saiba mais sobre cada serviço →
          </Link>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Criar HowItWorksSection**

Criar `components/home/HowItWorksSection.tsx`:

```tsx
"use client"

import { motion } from "framer-motion"
import { MessageCircle, FileText, Rocket } from "lucide-react"

const steps = [
  {
    icon: MessageCircle,
    step: "01",
    title: "Conversa inicial",
    description: "Entendemos seu negócio, seus objetivos e o que você precisa para crescer online.",
  },
  {
    icon: FileText,
    step: "02",
    title: "Proposta personalizada",
    description: "Elaboramos uma proposta sob medida com escopo, prazo e investimento claros.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Execução e entrega",
    description: "Desenvolvemos, testamos e entregamos. Você fica no ar e nós continuamos do seu lado.",
  },
]

export function HowItWorksSection() {
  return (
    <section className="py-24 px-6 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
            Como funciona
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            Processo simples, transparente e sem surpresas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.15 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-violet-100 dark:bg-violet-950 mb-4">
                <step.icon className="text-violet-600" size={28} />
              </div>
              <div className="text-xs font-bold text-violet-600 mb-2">{step.step}</div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">{step.title}</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Criar PortfolioHighlight**

Criar `components/home/PortfolioHighlight.tsx`:

```tsx
"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { PortfolioCard } from "@/components/shared/PortfolioCard"
import { portfolioCases } from "@/lib/data/portfolio"

export function PortfolioHighlight() {
  const featured = portfolioCases[0]

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
            Nosso trabalho
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto">
            Construímos soluções reais com qualidade técnica.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto"
        >
          <PortfolioCard
            title={featured.title}
            description={featured.description}
            stack={featured.stack}
            imageUrl={featured.imageUrl}
            repoUrl={featured.repoUrl}
            demoUrl={featured.demoUrl}
          />
        </motion.div>

        <div className="text-center mt-10">
          <Link
            href="/portfolio"
            className="text-sm font-medium text-violet-600 hover:text-violet-700 underline underline-offset-4"
          >
            Ver todos os projetos →
          </Link>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 5: Montar a Home page**

Substituir `app/page.tsx`:

```tsx
import { HeroSection } from "@/components/home/HeroSection"
import { ServicesSection } from "@/components/home/ServicesSection"
import { HowItWorksSection } from "@/components/home/HowItWorksSection"
import { PortfolioHighlight } from "@/components/home/PortfolioHighlight"
import { CTABanner } from "@/components/shared/CTABanner"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <PortfolioHighlight />
      <CTABanner
        title="Pronto para transformar seu negócio?"
        subtitle="Entre em contato e vamos conversar sobre o que podemos fazer por você."
        ctaLabel="Quero começar agora"
        ctaHref="/contato"
      />
    </>
  )
}
```

- [ ] **Step 6: Verificar visualmente**

```bash
npm run dev
```

Abrir `http://localhost:3000` e verificar: hero com animações, cards de serviços, passos do processo, card do livepix-mvp, CTA banner. Testar o toggle dark/light.

- [ ] **Step 7: Commitar a Home page**

```bash
git add app/page.tsx components/home/
git commit -m "feat: add Home page with Hero, Services, HowItWorks, Portfolio and CTA sections"
```

---

## Task 7: Página de Serviços

**Files:**
- Create: `app/servicos/page.tsx`

- [ ] **Step 1: Criar a página de Serviços**

Criar `app/servicos/page.tsx`:

```tsx
import type { Metadata } from "next"
import { services } from "@/lib/data/services"
import { ServiceCard } from "@/components/shared/ServiceCard"
import { CTABanner } from "@/components/shared/CTABanner"
import { CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Serviços | Mahel Studio Tecnologia",
  description: "Criação de sites, manutenção, consultoria digital e tráfego pago para prestadores de serviço.",
}

export default function ServicosPage() {
  return (
    <>
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
              Nossos Serviços
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto text-lg">
              Soluções completas de tecnologia para digitalizar e fazer seu negócio crescer online.
            </p>
          </div>

          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-12 items-center`}
              >
                <div className="flex-1">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-violet-100 dark:bg-violet-950 mb-6">
                    <service.icon className="text-violet-600" size={28} />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6">
                    {service.fullDescription}
                  </p>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                        <CheckCircle size={16} className="text-violet-600 shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex-1 max-w-sm w-full">
                  <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-8 h-48 flex items-center justify-center">
                    <service.icon className="text-violet-600/20 dark:text-violet-600/10" size={120} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Algum serviço chamou sua atenção?"
        subtitle="Entre em contato e vamos montar a solução ideal para o seu negócio."
        ctaLabel="Entrar em contato"
        ctaHref="/contato"
      />
    </>
  )
}
```

- [ ] **Step 2: Verificar visualmente**

```bash
npm run dev
```

Acessar `http://localhost:3000/servicos` e verificar: título, 4 serviços alternando lado, lista de benefícios com check, CTA final.

- [ ] **Step 3: Commitar a página de serviços**

```bash
git add app/servicos/page.tsx
git commit -m "feat: add Serviços page with detailed service descriptions"
```

---

## Task 8: Página de Portfólio

**Files:**
- Create: `app/portfolio/page.tsx`
- Create: `public/portfolio/livepix.png` (placeholder — substituir pela imagem real)

- [ ] **Step 1: Criar imagem placeholder de portfólio**

```bash
# Crie uma imagem de placeholder temporária (800x450px)
# Substitua por screenshot real do projeto depois
# Pode usar qualquer ferramenta de criação de imagem ou captura de tela
# Salve em public/portfolio/livepix.png
```

- [ ] **Step 2: Criar a página de Portfólio**

Criar `app/portfolio/page.tsx`:

```tsx
import type { Metadata } from "next"
import { portfolioCases } from "@/lib/data/portfolio"
import { PortfolioCard } from "@/components/shared/PortfolioCard"
import { CTABanner } from "@/components/shared/CTABanner"

export const metadata: Metadata = {
  title: "Portfólio | Mahel Studio Tecnologia",
  description: "Cases de projetos desenvolvidos pela Mahel Studio Tecnologia.",
}

export default function PortfolioPage() {
  const produtos = portfolioCases.filter((c) => c.type === "produto")
  const clientes = portfolioCases.filter((c) => c.type === "cliente")

  return (
    <>
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
              Portfólio
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto text-lg">
              Projetos que mostram nossa capacidade técnica e comprometimento com qualidade.
            </p>
          </div>

          {produtos.length > 0 && (
            <>
              <h2 className="text-xl font-semibold text-zinc-700 dark:text-zinc-300 mb-6">
                Produtos próprios
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                {produtos.map((item) => (
                  <PortfolioCard
                    key={item.id}
                    title={item.title}
                    description={item.description}
                    stack={item.stack}
                    imageUrl={item.imageUrl}
                    repoUrl={item.repoUrl}
                    demoUrl={item.demoUrl}
                  />
                ))}
              </div>
            </>
          )}

          {clientes.length > 0 && (
            <>
              <h2 className="text-xl font-semibold text-zinc-700 dark:text-zinc-300 mb-6">
                Projetos de clientes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {clientes.map((item) => (
                  <PortfolioCard
                    key={item.id}
                    title={item.title}
                    description={item.description}
                    stack={item.stack}
                    imageUrl={item.imageUrl}
                    repoUrl={item.repoUrl}
                    demoUrl={item.demoUrl}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <CTABanner
        title="Quer fazer parte do nosso portfólio?"
        subtitle="Construímos soluções reais para negócios reais."
        ctaLabel="Vamos conversar"
        ctaHref="/contato"
      />
    </>
  )
}
```

- [ ] **Step 3: Verificar visualmente**

```bash
npm run dev
```

Acessar `http://localhost:3000/portfolio` e verificar: título, card do livepix-mvp com stack tags, CTA.

- [ ] **Step 4: Commitar a página de portfólio**

```bash
git add app/portfolio/page.tsx public/portfolio/
git commit -m "feat: add Portfolio page with cases grid"
```

---

## Task 9: Página de Planos

**Files:**
- Create: `app/planos/page.tsx`

- [ ] **Step 1: Criar a página de Planos**

Criar `app/planos/page.tsx`:

```tsx
import type { Metadata } from "next"
import Link from "next/link"
import { plans } from "@/lib/data/plans"
import { CTABanner } from "@/components/shared/CTABanner"
import { CheckCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Planos e Preços | Mahel Studio Tecnologia",
  description: "Planos de tecnologia para prestadores de serviço. Setup + mensalidade, sem surpresas.",
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value)
}

export default function PlanosPage() {
  return (
    <>
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
              Planos e Preços
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto text-lg">
              Investimento transparente: você paga o setup uma vez e a mensalidade garante suporte contínuo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-2xl border p-8 flex flex-col ${
                  plan.highlighted
                    ? "border-violet-600 bg-violet-50 dark:bg-violet-950/30 shadow-lg shadow-violet-600/10"
                    : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900"
                }`}
              >
                {plan.highlighted && (
                  <div className="text-xs font-bold uppercase tracking-widest text-violet-600 mb-4">
                    Mais popular
                  </div>
                )}
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">{plan.name}</h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-6">{plan.description}</p>

                <div className="mb-2">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                      {formatCurrency(plan.setup)}
                    </span>
                    <span className="text-zinc-400 text-sm">setup único</span>
                  </div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-xl font-semibold text-violet-600">
                      {formatCurrency(plan.monthly)}
                    </span>
                    <span className="text-zinc-400 text-sm">/mês</span>
                  </div>
                </div>

                <div className="my-6 h-px bg-zinc-200 dark:bg-zinc-700" />

                <ul className="space-y-3 flex-1 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300">
                      <CheckCircle size={16} className="text-violet-600 shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/contato?plano=${plan.id}`}
                  className={`w-full text-center font-semibold py-3 px-6 rounded-lg transition-colors ${
                    plan.highlighted
                      ? "bg-violet-600 hover:bg-violet-700 text-white"
                      : "border border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 hover:border-violet-600 hover:text-violet-600"
                  }`}
                >
                  {plan.ctaLabel}
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">
              Precisa de algo personalizado?{" "}
              <Link href="/contato" className="text-violet-600 hover:underline">
                Fale conosco
              </Link>{" "}
              e montamos um plano sob medida.
            </p>
          </div>
        </div>
      </section>

      <CTABanner
        title="Dúvidas sobre qual plano escolher?"
        subtitle="Podemos ajudar você a escolher a melhor opção para o seu negócio."
        ctaLabel="Falar com especialista"
        ctaHref="/contato"
      />
    </>
  )
}
```

- [ ] **Step 2: Verificar visualmente**

```bash
npm run dev
```

Acessar `http://localhost:3000/planos` e verificar: dois cards de planos, preços formatados em BRL, features com check, botão "Mais popular" no Profissional, CTA final.

- [ ] **Step 3: Commitar a página de planos**

```bash
git add app/planos/page.tsx
git commit -m "feat: add Planos page with pricing table"
```

---

## Task 10: Formulário de contato e API route (Resend)

**Files:**
- Create: `lib/validations/contact.ts`
- Create: `app/api/contact/route.ts`
- Create: `app/contato/page.tsx`
- Create: `__tests__/api/contact.test.ts`

- [ ] **Step 1: Criar o schema Zod**

Criar `lib/validations/contact.ts`:

```ts
import { z } from "zod"

export const contactSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("E-mail inválido"),
  phone: z.string().optional(),
  service: z.enum(["criacao-site", "manutencao", "consultoria", "trafego-pago", "outro"], {
    required_error: "Selecione um serviço",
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
```

- [ ] **Step 2: Escrever o teste da API route (falha primeiro)**

Criar `__tests__/api/contact.test.ts`:

```ts
import { POST } from "@/app/api/contact/route"
import { NextRequest } from "next/server"

jest.mock("resend", () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: {
      send: jest.fn().mockResolvedValue({ data: { id: "test-id" }, error: null }),
    },
  })),
}))

function makeRequest(body: object) {
  return new NextRequest("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
}

describe("POST /api/contact", () => {
  it("returns 400 when body is empty", async () => {
    const res = await POST(makeRequest({}))
    expect(res.status).toBe(400)
  })

  it("returns 400 when email is invalid", async () => {
    const res = await POST(
      makeRequest({
        name: "João",
        email: "email-invalido",
        service: "criacao-site",
        message: "Mensagem de teste longa o suficiente",
      })
    )
    expect(res.status).toBe(400)
    const body = await res.json()
    expect(body.errors.email).toBeDefined()
  })

  it("returns 200 when valid data is submitted", async () => {
    const res = await POST(
      makeRequest({
        name: "João Silva",
        email: "joao@example.com",
        service: "criacao-site",
        message: "Quero um site para minha barbearia",
      })
    )
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body.success).toBe(true)
  })
})
```

- [ ] **Step 3: Rodar o teste — deve falhar**

```bash
npm test -- --testPathPattern="api/contact"
```

Expected: FAIL com "Cannot find module '@/app/api/contact/route'"

- [ ] **Step 4: Criar a API route**

Criar `app/api/contact/route.ts`:

```ts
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
    from: "Mahel Studio <noreply@mahel-studio.com.br>",
    to: [contactEmail],
    replyTo: email,
    subject: `[Mahel Studio] Novo contato: ${serviceLabel}`,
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
```

- [ ] **Step 5: Rodar o teste — deve passar**

```bash
npm test -- --testPathPattern="api/contact"
```

Expected: PASS (3 tests)

- [ ] **Step 6: Criar a página de Contato com formulário**

Criar `app/contato/page.tsx`:

```tsx
"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { contactSchema, type ContactFormData } from "@/lib/validations/contact"
import { Mail, Phone, MessageSquare, CheckCircle2 } from "lucide-react"

export default function ContatoPage() {
  const searchParams = useSearchParams()
  const planoParam = searchParams.get("plano") ?? ""
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState("")

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { plan: planoParam },
  })

  async function onSubmit(data: ContactFormData) {
    setServerError("")
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })

    if (res.ok) {
      setSubmitted(true)
    } else {
      const body = await res.json()
      setServerError(body.error ?? "Erro ao enviar. Tente novamente.")
    }
  }

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <CheckCircle2 className="text-violet-600 mx-auto mb-4" size={64} />
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">Mensagem enviada!</h2>
          <p className="text-zinc-500 dark:text-zinc-400">
            Recebemos seu contato e retornaremos em breve. Fique de olho no seu e-mail.
          </p>
        </div>
      </div>
    )
  }

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
            Entre em Contato
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xl mx-auto text-lg">
            Preencha o formulário e entraremos em contato em até 24 horas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Info de contato */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
              Outras formas de contato
            </h2>
            <div className="space-y-4">
              <a
                href="mailto:contato@mahel-studio.com.br"
                className="flex items-center gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-violet-600 transition-colors"
              >
                <Mail className="text-violet-600 shrink-0" size={24} />
                <div>
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">E-mail</div>
                  <div className="text-sm text-zinc-500 dark:text-zinc-400">contato@mahel-studio.com.br</div>
                </div>
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-violet-600 transition-colors"
              >
                <MessageSquare className="text-violet-600 shrink-0" size={24} />
                <div>
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">WhatsApp</div>
                  <div className="text-sm text-zinc-500 dark:text-zinc-400">Resposta rápida</div>
                </div>
              </a>
            </div>
          </div>

          {/* Formulário */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Nome *
              </label>
              <input
                {...register("name")}
                placeholder="Seu nome completo"
                className="w-full px-4 py-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-600 transition-shadow"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                E-mail *
              </label>
              <input
                {...register("email")}
                type="email"
                placeholder="seu@email.com"
                className="w-full px-4 py-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-600 transition-shadow"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Telefone (opcional)
              </label>
              <input
                {...register("phone")}
                placeholder="(11) 99999-9999"
                className="w-full px-4 py-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-600 transition-shadow"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Serviço de interesse *
              </label>
              <select
                {...register("service")}
                className="w-full px-4 py-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-violet-600 transition-shadow"
              >
                <option value="">Selecione um serviço</option>
                <option value="criacao-site">Criação de Site</option>
                <option value="manutencao">Manutenção</option>
                <option value="consultoria">Consultoria Digital</option>
                <option value="trafego-pago">Tráfego Pago</option>
                <option value="outro">Outro</option>
              </select>
              {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
                Mensagem *
              </label>
              <textarea
                {...register("message")}
                rows={4}
                placeholder="Fale um pouco sobre seu negócio e o que você precisa..."
                className="w-full px-4 py-3 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-violet-600 transition-shadow resize-none"
              />
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
            </div>

            {serverError && (
              <p className="text-red-500 text-sm">{serverError}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              {isSubmitting ? "Enviando..." : "Enviar mensagem"}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
```

**Atenção:** como esta página usa `useSearchParams()`, ela precisa ser envolvida em `<Suspense>`. Criar `app/contato/layout.tsx`:

```tsx
import { Suspense } from "react"

export default function ContatoLayout({ children }: { children: React.ReactNode }) {
  return <Suspense>{children}</Suspense>
}
```

- [ ] **Step 7: Atualizar WhatsApp na página de contato**

No arquivo `app/contato/page.tsx`, substituir o número `5511999999999` pelo número real do WhatsApp da Mahel Studio antes do deploy.

- [ ] **Step 8: Verificar visualmente o formulário**

```bash
npm run dev
```

Acessar `http://localhost:3000/contato` e verificar:
- Formulário renderiza corretamente
- Acessar `http://localhost:3000/planos` → clicar em "Começar com Profissional" → verificar que o formulário abre com o select pré-selecionado via query param
- Submeter o formulário com campos inválidos → verificar mensagens de erro inline

- [ ] **Step 9: Rodar todos os testes**

```bash
npm test
```

Expected: PASS em todos (5 test suites, 6 tests)

- [ ] **Step 10: Commitar a página de contato**

```bash
git add lib/validations/contact.ts app/api/contact/ app/contato/ __tests__/api/
git commit -m "feat: add Contato page with validated form and Resend API route"
```

---

## Task 11: Deploy na Vercel

**Files:**
- Create: `vercel.json` (opcional, apenas se precisar de configurações específicas)

- [ ] **Step 1: Criar repositório no GitHub**

```bash
# Crie o repositório em github.com (interface web) com nome "mahel-studio"
# Depois conecte o repositório local:
git remote add origin https://github.com/ecosta/mahel-studio.git
git branch -M main
git push -u origin main
```

- [ ] **Step 2: Conectar o repositório na Vercel**

1. Acesse vercel.com e faça login com sua conta GitHub
2. Clique em "Add New Project"
3. Importe o repositório `mahel-studio`
4. Vercel detecta Next.js automaticamente — não altere as configurações padrão
5. Clique em "Deploy"

- [ ] **Step 3: Configurar variáveis de ambiente na Vercel**

No painel da Vercel → Settings → Environment Variables:

```
RESEND_API_KEY = re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_EMAIL  = contato@mahel-studio.com.br
```

Adicionar para os environments: Production, Preview, Development.

- [ ] **Step 4: Configurar domínio (opcional nesta fase)**

No painel da Vercel → Settings → Domains, adicionar o domínio `mahel-studio.com.br` quando disponível. Até lá, o site estará em `mahel-studio.vercel.app`.

- [ ] **Step 5: Testar o deploy em produção**

Acessar a URL gerada pela Vercel e verificar:
- Home page carrega com dark mode por padrão
- Toggle dark/light funciona
- Navegação entre todas as 5 páginas funciona
- Formulário de contato envia e exibe mensagem de sucesso
- Site responsivo no mobile

- [ ] **Step 6: Commitar qualquer ajuste de deploy**

```bash
git add .
git commit -m "chore: post-deploy adjustments"
git push
```

---

## Self-Review

**Cobertura do spec:**
- ✅ Next.js 15 + Tailwind + shadcn/ui + Framer Motion
- ✅ next-themes com dark/light toggle
- ✅ Header fixo com navegação e mobile menu
- ✅ Footer com links e redes sociais
- ✅ Páginas: Home, Serviços, Portfólio, Planos, Contato
- ✅ Dados centralizados em `lib/data/`
- ✅ Formulário com validação Zod + React Hook Form
- ✅ API route com Resend
- ✅ Estrutura de rotas pronta para fase 2 (Dashboard, Admin, Login)
- ✅ Deploy na Vercel

**Checagem de consistência de tipos:**
- `Service.icon: LucideIcon` definido em `lib/data/services.ts` e consumido em `ServiceCard` e `ServicesSection` — consistente
- `ContactFormData` derivado do `contactSchema` Zod e usado tanto na API route quanto no formulário — consistente
- `PortfolioCase.type: "produto" | "cliente"` definido em `lib/data/portfolio.ts` e usado na filtragem em `portfolio/page.tsx` — consistente

**Placeholder scan:** nenhum "TBD" ou "TODO" encontrado. O número de WhatsApp em `/contato/page.tsx` está explicitamente marcado para substituição no Step 7 da Task 10.
