import { render, screen } from "@testing-library/react"
import { CTABanner } from "@/components/shared/CTABanner"

describe("CTABanner", () => {
  it("renders title and CTA link", () => {
    render(
      <CTABanner
        title="Pronto para digitalizar?"
        ctaLabel="Entrar em contato"
        ctaHref="/contato"
      />
    )
    expect(screen.getByText("Pronto para digitalizar?")).toBeInTheDocument()
    const link = screen.getByRole("link", { name: "Entrar em contato" })
    expect(link).toHaveAttribute("href", "/contato")
  })
})
