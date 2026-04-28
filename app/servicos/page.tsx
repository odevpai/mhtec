import type { Metadata } from "next"
import { services } from "@/lib/data/services"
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
