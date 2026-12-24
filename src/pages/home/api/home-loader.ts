import orderList from "@/entities/order/data/order-list.json"
import type { OrderPreview } from "@/entities/order"

export const homeLoader = async (): Promise<OrderPreview[]> => {
  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, 400)
  })

  return orderList.orders as OrderPreview[]
}

export type HomeLoader = typeof homeLoader
