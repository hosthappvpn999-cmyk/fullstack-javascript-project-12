import { createStore } from 'zustand/vanilla'

const createUi = () => createStore((set) => ({
  channelId: null,
  modal: null,
  selectChannel: (channelId) => set({ channelId }),
  openModal: (type, channelId) => set({ modal: { type, channelId } }),
  closeModal: () => set({ modal: null }),
  removeChannel: (id) => set((state) => ({
    channelId: state.channelId === id ? null : state.channelId,
    modal: state.modal?.channelId === id ? null : state.modal,
  })),
}))

export default createUi
