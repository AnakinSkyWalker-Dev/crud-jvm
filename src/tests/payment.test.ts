import { describe, it, expect } from "bun:test"
import app from ".."

console.log("\n=== PAYMENT ===\n")

describe("Payment CRUD API", () => {
  let createdPaymentId: string

  it("POST /payments should create a payment", async () => {
    const res = await app.request("/payments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: "123",
        amount: 100,
        date: new Date().toISOString()
      })
    })
    expect(res.status).toBe(201)
    const data = await res.json()
    expect(data.amount).toBe(100)
    createdPaymentId = data.id
  })

  it("GET /payments should list payments", async () => {
    const res = await app.request("/payments")
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(Array.isArray(data)).toBe(true)
    expect(data.length).toBeGreaterThan(0)
  })

  it("GET /payments/:id should return a payment", async () => {
    const res = await app.request(`/payments/${createdPaymentId}`)
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.id).toBe(createdPaymentId)
  })

  it("PUT /payments/:id should update a payment", async () => {
    const res = await app.request(`/payments/${createdPaymentId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 150 })
    })
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.amount).toBe(150)
  })

  it("DELETE /payments/:id should delete a payment", async () => {
    const res = await app.request(`/payments/${createdPaymentId}`, { method: "DELETE" })
    expect(res.status).toBe(200)
    const check = await app.request(`/payments/${createdPaymentId}`)
    expect(check.status).toBe(404)
  })
})