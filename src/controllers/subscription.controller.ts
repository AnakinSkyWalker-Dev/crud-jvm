import { Context } from 'hono'
import { randomUUID } from 'crypto'
import { subscriptionRepository } from '../repositories/subscription.repository'

export const subscriptionController = {
  getAll: (c: Context) => c.json(subscriptionRepository.findAll()),

  getById: (c: Context) => {
    const sub = subscriptionRepository.findById(c.req.param('id'))
    if (!sub) return c.json({ message: 'Not found' }, 404)
    return c.json(sub)
  },

  create: async (c: Context) => {
    const body = await c.req.json()
    const sub = subscriptionRepository.create({
      id: randomUUID(),
      ...body
    })
    return c.json(sub, 201)
  },

  update: async (c: Context) => {
    const body = await c.req.json()
    const updated = subscriptionRepository.update(c.req.param('id'), body)
    if (!updated) return c.json({ message: 'Not found' }, 404)
    return c.json(updated)
  },

  delete: (c: Context) => {
    subscriptionRepository.delete(c.req.param('id'))
    return c.json({ message: 'Deleted' })
  }
}