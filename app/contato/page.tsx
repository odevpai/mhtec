"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { useSearchParams } from "next/navigation"
import { contactSchema, type ContactFormData } from "@/lib/validations/contact"
import { Mail, MessageSquare, CheckCircle2 } from "lucide-react"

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
          {/* Contact info */}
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

          {/* Form */}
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
