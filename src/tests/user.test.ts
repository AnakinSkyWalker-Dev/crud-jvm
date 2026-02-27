import { describe, it, expect } from "bun:test"
import app from ".."

console.log("\n=== USERS ===\n")

describe("User CRUD API", () => {
  let createdUserId: string

  it("POST /users should create a user", async () => {
    const res = await app.request("/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "João",
        email: "joao@email.com"
      })
    })

    expect(res.status).toBe(201)

    const data = await res.json()
    expect(data.name).toBe("João")

    createdUserId = data.id
  })

  it("GET /users should list users", async () => {
    const res = await app.request("/users")

    expect(res.status).toBe(200)

    const data = await res.json()
    expect(Array.isArray(data)).toBe(true)
    expect(data.length).toBeGreaterThan(0)
  })

  it("GET /users/:id should return a user", async () => {
    const res = await app.request(`/users/${createdUserId}`)

    expect(res.status).toBe(200)

    const data = await res.json()
    expect(data.id).toBe(createdUserId)
  })

  it("PUT /users/:id should update a user", async () => {
    const res = await app.request(`/users/${createdUserId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "João Atualizado"
      })
    })

    expect(res.status).toBe(200)

    const data = await res.json()
    expect(data.name).toBe("João Atualizado")
  })

  it("DELETE /users/:id should delete a user", async () => {
    const res = await app.request(`/users/${createdUserId}`, {
      method: "DELETE"
    })

    expect(res.status).toBe(200)

    const check = await app.request(`/users/${createdUserId}`)
    expect(check.status).toBe(404)
  })
})