import { createContext, useContext } from 'react'
import { useStore } from 'zustand'

export const StoresContext = createContext(null)
export const useNotify = () => useContext(StoresContext).notify

export const useAuth = (selector) => useStore(useContext(StoresContext).auth, selector)
export const useUi = (selector) => useStore(useContext(StoresContext).ui, selector)
