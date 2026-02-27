import { Subscription } from '../types/subscription'

let subscriptions: Subscription[] = []

export const subscriptionRepository = {
  findAll: () => subscriptions,
  findById: (id: string) => subscriptions.find(s => s.id === id),
  create: (subscription: Subscription) => {
    subscriptions.push(subscription)
    return subscription
  },
  update: (id: string, data: Partial<Subscription>) => {
    const index = subscriptions.findIndex(s => s.id === id)
    if (index === -1) return null
    subscriptions[index] = { ...subscriptions[index], ...data }
    return subscriptions[index]
  },
  delete: (id: string) => {
    subscriptions = subscriptions.filter(s => s.id !== id)
  }
}