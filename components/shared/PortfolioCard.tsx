import Image from "next/image"
import { ExternalLink } from "lucide-react"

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
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
              <ExternalLink size={16} /> Repositório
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
