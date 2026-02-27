import { Trainer } from '../types/trainer'

let trainers: Trainer[] = []

export const trainerRepository = {
  findAll: () => trainers,
  findById: (id: string) => trainers.find(t => t.id === id),
  create: (trainer: Trainer) => {
    trainers.push(trainer)
    return trainer
  },
  update: (id: string, data: Partial<Trainer>) => {
    const index = trainers.findIndex(t => t.id === id)
    if (index === -1) return null
    trainers[index] = { ...trainers[index], ...data }
    return trainers[index]
  },
  delete: (id: string) => {
    trainers = trainers.filter(t => t.id !== id)
  }
}