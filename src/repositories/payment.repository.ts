import { Payment } from '../types/payment'

let payments: Payment[] = []

export const paymentRepository = {
  findAll: () => payments,
  findById: (id: string) => payments.find(p => p.id === id),
  create: (payment: Payment) => {
    payments.push(payment)
    return payment
  },
  update: (id: string, data: Partial<Payment>) => {
    const index = payments.findIndex(p => p.id === id)
    if (index === -1) return null
    payments[index] = { ...payments[index], ...data }
    return payments[index]
  },
  delete: (id: string) => {
    payments = payments.filter(p => p.id !== id)
  }
}