import { Context } from 'hono'
import { randomUUID } from 'crypto'
import { trainerRepository } from '../repositories/trainer.repository'

export const trainerController = {
  getAll: (c: Context) => c.json(trainerRepository.findAll()),

  getById: (c: Context) => {
    const trainer = trainerRepository.findById(c.req.param('id'))
    if (!trainer) return c.json({ message: 'Not found' }, 404)
    return c.json(trainer)
  },

  create: async (c: Context) => {
    const body = await c.req.json()
    const trainer = trainerRepository.create({
      id: randomUUID(),
      ...body
    })
    return c.json(trainer, 201)
  },

  update: async (c: Context) => {
    const body = await c.req.json()
    const updated = trainerRepository.update(c.req.param('id'), body)
    if (!updated) return c.json({ message: 'Not found' }, 404)
    return c.json(updated)
  },

  delete: (c: Context) => {
    trainerRepository.delete(c.req.param('id'))
    return c.json({ message: 'Deleted' })
  }
}