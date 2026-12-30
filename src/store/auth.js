import { createStore } from 'zustand/vanilla'
import { persist } from 'zustand/middleware'

const createAuth = () => createStore(persist((set) => ({
  user: null,
  logIn: (user) => set({ user }),
  logOut: () => set({ user: null }),
}), { name: 'chat-user' }))

export default createAuth
