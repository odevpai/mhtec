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
