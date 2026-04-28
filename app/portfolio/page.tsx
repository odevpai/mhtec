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
