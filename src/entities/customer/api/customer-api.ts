import type { Customer } from "../model/schema"
import { customerStore } from "../model/customer-store"

const loadCustomer = async (): Promise<Customer> => {
  await new Promise((resolve) => window.setTimeout(resolve, 700))
  const module = await import("@/entities/order/data/order.json")
  return module.default.payer as Customer
}

export const customerApi = {
  load: async () => {
    if (customerStore.getSnapshot().customer) return

    customerStore.startLoading()
    try {
      customerStore.hydrate(await loadCustomer())
    } catch {
      customerStore.setError("Не удалось загрузить данные покупателя")
    }
  },
}
