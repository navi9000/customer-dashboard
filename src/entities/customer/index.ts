import type { Customer } from "./model/schema"

export { type Customer }
export { customerApi } from "./api/customer-api"
export { customerStore, useCustomerStore } from "./model/customer-store"
export { CustomerProvider } from "./ui/customer-provider"
