import { HeroSection } from "@/components/home/HeroSection"
import { ServicesSection } from "@/components/home/ServicesSection"
import { HowItWorksSection } from "@/components/home/HowItWorksSection"
import { PortfolioHighlight } from "@/components/home/PortfolioHighlight"
import { CTABanner } from "@/components/shared/CTABanner"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <PortfolioHighlight />
      <CTABanner
        title="Pronto para transformar seu negócio?"
        subtitle="Entre em contato e vamos conversar sobre o que podemos fazer por você."
        ctaLabel="Quero começar agora"
        ctaHref="/contato"
      />
    </>
  )
}
