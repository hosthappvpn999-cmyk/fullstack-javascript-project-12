import { create } from 'zustand'

const useUi = create((set) => ({
  channelId: null,
  selectChannel: (channelId) => set({ channelId }),
}))

export default useUi
