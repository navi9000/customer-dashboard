import orderList from "@/entities/order/data/order-list.json"
import type { OrderPreview } from "@/entities/order"
import { orderStore } from "@/entities/order"

export const homeLoader = async (): Promise<OrderPreview[]> => {
  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, 400)
  })

  const previews = orderList.orders as OrderPreview[]
  orderStore.hydratePreviews(previews)
  return previews
}

export type HomeLoader = typeof homeLoader
