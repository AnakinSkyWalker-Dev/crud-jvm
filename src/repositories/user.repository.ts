import { User } from '../types/user'

let users: User[] = []

export const userRepository = {
  findAll: () => users,

  findById: (id: string) =>
    users.find(user => user.id === id),

  create: (user: User) => {
    users.push(user)
    return user
  },

  update: (id: string, data: Partial<User>) => {
    const index = users.findIndex(u => u.id === id)
    if (index === -1) return null

    users[index] = { ...users[index], ...data }
    return users[index]
  },

  delete: (id: string) => {
    users = users.filter(u => u.id !== id)
  }
}