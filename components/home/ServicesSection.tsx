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
