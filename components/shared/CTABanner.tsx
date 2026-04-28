import Link from "next/link"

interface CTABannerProps {
  title: string
  subtitle?: string
  ctaLabel: string
  ctaHref: string
}

export function CTABanner({ title, subtitle, ctaLabel, ctaHref }: CTABannerProps) {
  return (
    <section className="bg-violet-600 dark:bg-violet-700 py-16 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
        {subtitle && <p className="text-violet-100 mb-8 text-lg">{subtitle}</p>}
        <Link
          href={ctaHref}
          className="inline-block bg-white text-violet-600 font-semibold px-8 py-4 rounded-lg hover:bg-violet-50 transition-colors text-lg"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  )
}
