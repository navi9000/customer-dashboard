import orderList from "@/entities/order/data/order-list.json"
import type { OrderPreview } from "@/entities/order"

export const serverLoader = async (): Promise<OrderPreview[]> => {
  await new Promise<void>((resolve) => {
    window.setTimeout(resolve, 400)
  })

  return orderList.orders as OrderPreview[]
}
