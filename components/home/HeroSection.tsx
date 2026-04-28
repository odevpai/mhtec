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
