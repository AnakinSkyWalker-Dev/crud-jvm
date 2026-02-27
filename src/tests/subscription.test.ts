import { describe, it, expect } from "bun:test"
import app from ".."

console.log("\n=== SUBDCRIPTION ===\n")

describe("Subscription CRUD API", () => {
  let createdSubId: string

  it("POST /subscriptions should create a subscription", async () => {
    const res = await app.request("/subscriptions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: "123",
        plan: "Mensal",
        active: true
      })
    })
    expect(res.status).toBe(201)
    const data = await res.json()
    expect(data.plan).toBe("Mensal")
    createdSubId = data.id
  })

  it("GET /subscriptions should list subscriptions", async () => {
    const res = await app.request("/subscriptions")
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(Array.isArray(data)).toBe(true)
    expect(data.length).toBeGreaterThan(0)
  })

  it("GET /subscriptions/:id should return a subscription", async () => {
    const res = await app.request(`/subscriptions/${createdSubId}`)
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.id).toBe(createdSubId)
  })

  it("PUT /subscriptions/:id should update a subscription", async () => {
    const res = await app.request(`/subscriptions/${createdSubId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: false })
    })
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.active).toBe(false)
  })

  it("DELETE /subscriptions/:id should delete a subscription", async () => {
    const res = await app.request(`/subscriptions/${createdSubId}`, { method: "DELETE" })
    expect(res.status).toBe(200)
    const check = await app.request(`/subscriptions/${createdSubId}`)
    expect(check.status).toBe(404)
  })
})