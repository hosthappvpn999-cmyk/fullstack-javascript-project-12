import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAuth = create(persist((set) => ({
  user: null,
  logIn: (user) => set({ user }),
  logOut: () => set({ user: null }),
}), { name: 'chat-user' }))

export default useAuth
