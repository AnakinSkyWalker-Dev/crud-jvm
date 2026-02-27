import { Context } from 'hono'
import { userRepository } from '../repositories/user.repository'
import { randomUUID } from 'crypto'

export const userController = {
  getAll: (c: Context) => {
    return c.json(userRepository.findAll())
  },

  getById: (c: Context) => {
    const user = userRepository.findById(c.req.param('id'))
    if (!user) return c.json({ message: 'Not found' }, 404)
    return c.json(user)
  },

  create: async (c: Context) => {
    const body = await c.req.json()

    const user = userRepository.create({
      id: randomUUID(),
      ...body
    })

    return c.json(user, 201)
  },

  update: async (c: Context) => {
    const body = await c.req.json()
    const updated = userRepository.update(c.req.param('id'), body)

    if (!updated) return c.json({ message: 'Not found' }, 404)

    return c.json(updated)
  },

  delete: (c: Context) => {
    userRepository.delete(c.req.param('id'))
    return c.json({ message: 'Deleted' })
  }
}