import type { Customer } from "@/entities/customer/@x/order"
import type { Invoice } from "@/entities/invoice/@x/order"
import type { Item } from "@/entities/item/@x/order"

export type OrderPaymentStatus = "paid" | "unpaid"

export interface RawOrder {
  number: string
  paymentStatus: OrderPaymentStatus
  processedCount: number
  totalCount: number
  currency: string
  totalKopecks: number
  payer: Customer
  invoice: Invoice
  items: Item[]
}
