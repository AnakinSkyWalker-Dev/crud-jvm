import { describe, it, expect } from "bun:test"
import app from ".."

console.log("\n=== TRAINER ===\n")

describe("Trainer CRUD API", () => {
  let createdTrainerId: string

  it("POST /trainers should create a trainer", async () => {
    const res = await app.request("/trainers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Carlos",
        specialty: "Musculação"
      })
    })

    expect(res.status).toBe(201)
    const data = await res.json()
    expect(data.name).toBe("Carlos")
    createdTrainerId = data.id
  })

  it("GET /trainers should list trainers", async () => {
    const res = await app.request("/trainers")
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(Array.isArray(data)).toBe(true)
    expect(data.length).toBeGreaterThan(0)
  })

  it("GET /trainers/:id should return a trainer", async () => {
    const res = await app.request(`/trainers/${createdTrainerId}`)
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.id).toBe(createdTrainerId)
  })

  it("PUT /trainers/:id should update a trainer", async () => {
    const res = await app.request(`/trainers/${createdTrainerId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ specialty: "Pilates" })
    })
    expect(res.status).toBe(200)
    const data = await res.json()
    expect(data.specialty).toBe("Pilates")
  })

  it("DELETE /trainers/:id should delete a trainer", async () => {
    const res = await app.request(`/trainers/${createdTrainerId}`, { method: "DELETE" })
    expect(res.status).toBe(200)
    const check = await app.request(`/trainers/${createdTrainerId}`)
    expect(check.status).toBe(404)
  })
})