import { render, screen } from "@testing-library/react"
import { ServiceCard } from "@/components/shared/ServiceCard"
import { Globe } from "lucide-react"

describe("ServiceCard", () => {
  const props = {
    icon: Globe,
    title: "Criação de Site",
    description: "Sites profissionais.",
  }

  it("renders title and description", () => {
    render(<ServiceCard {...props} />)
    expect(screen.getByText("Criação de Site")).toBeInTheDocument()
    expect(screen.getByText("Sites profissionais.")).toBeInTheDocument()
  })
})
