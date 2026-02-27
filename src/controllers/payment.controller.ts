import { Context } from 'hono'
import { randomUUID } from 'crypto'
import { paymentRepository } from '../repositories/payment.repository'

export const paymentController = {
  getAll: (c: Context) => c.json(paymentRepository.findAll()),

  getById: (c: Context) => {
    const p = paymentRepository.findById(c.req.param('id'))
    if (!p) return c.json({ message: 'Not found' }, 404)
    return c.json(p)
  },

  create: async (c: Context) => {
    const body = await c.req.json()
    const p = paymentRepository.create({
      id: randomUUID(),
      ...body
    })
    return c.json(p, 201)
  },

  update: async (c: Context) => {
    const body = await c.req.json()
    const updated = paymentRepository.update(c.req.param('id'), body)
    if (!updated) return c.json({ message: 'Not found' }, 404)
    return c.json(updated)
  },

  delete: (c: Context) => {
    paymentRepository.delete(c.req.param('id'))
    return c.json({ message: 'Deleted' })
  }
}