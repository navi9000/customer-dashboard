import { useSyncExternalStore } from "react"
import type { Customer } from "./schema"

export type CustomerState = {
  customer: Customer | null
  isLoading: boolean
  error: string | null
}

const initialState: CustomerState = {
  customer: null,
  isLoading: false,
  error: null,
}

let state = initialState
const listeners = new Set<() => void>()

const emit = () => listeners.forEach((listener) => listener())
const update = (nextState: CustomerState) => {
  state = nextState
  emit()
}

export const customerStore = {
  getSnapshot: () => state,
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  startLoading: () => update({ ...state, isLoading: true, error: null }),
  hydrate: (customer: Customer) =>
    update({ customer, isLoading: false, error: null }),
  setError: (error: string) =>
    update({ customer: null, isLoading: false, error }),
}

export const useCustomerStore = () =>
  useSyncExternalStore(
    customerStore.subscribe,
    customerStore.getSnapshot,
    customerStore.getSnapshot,
  )
