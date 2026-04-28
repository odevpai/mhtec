import { render, screen } from "@testing-library/react"
import { PortfolioCard } from "@/components/shared/PortfolioCard"

describe("PortfolioCard", () => {
  const props = {
    title: "LivePix MVP",
    description: "Plataforma de doações.",
    stack: ["Kotlin", "React"],
    imageUrl: "/portfolio/livepix.png",
  }

  it("renders title, description and stack tags", () => {
    render(<PortfolioCard {...props} />)
    expect(screen.getByText("LivePix MVP")).toBeInTheDocument()
    expect(screen.getByText("Plataforma de doações.")).toBeInTheDocument()
    expect(screen.getByText("Kotlin")).toBeInTheDocument()
    expect(screen.getByText("React")).toBeInTheDocument()
  })
})
