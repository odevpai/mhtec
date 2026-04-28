/**
 * @jest-environment node
 */
import { POST } from "@/app/api/contact/route"
import { NextRequest } from "next/server"

jest.mock("resend", () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: {
      send: jest.fn().mockResolvedValue({ data: { id: "test-id" }, error: null }),
    },
  })),
}))

function makeRequest(body: object) {
  return new NextRequest("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })
}

describe("POST /api/contact", () => {
  it("returns 400 when body is empty", async () => {
    const res = await POST(makeRequest({}))
    expect(res.status).toBe(400)
  })

  it("returns 400 when email is invalid", async () => {
    const res = await POST(
      makeRequest({
        name: "João",
        email: "email-invalido",
        service: "criacao-site",
        message: "Mensagem de teste longa o suficiente",
      })
    )
    expect(res.status).toBe(400)
    const body = await res.json()
    expect(body.errors).toBeDefined()
  })

  it("returns 200 when valid data is submitted", async () => {
    const res = await POST(
      makeRequest({
        name: "João Silva",
        email: "joao@example.com",
        service: "criacao-site",
        message: "Quero um site para minha barbearia",
      })
    )
    expect(res.status).toBe(200)
    const body = await res.json()
    expect(body.success).toBe(true)
  })
})
