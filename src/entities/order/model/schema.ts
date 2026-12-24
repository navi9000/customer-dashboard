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

export const orderStatusMap = {
  1: "picking",
  2: "pending-approval",
  3: "pending-payment",
  4: "payment-confirmed",
  5: "delivered",
} as const

export type OrderStatus = (typeof orderStatusMap)[keyof typeof orderStatusMap]

export interface OrderPreview {
  number: string
  status: OrderStatus
  totalItems: number
}
