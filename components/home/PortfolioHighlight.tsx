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
