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
