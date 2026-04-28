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
