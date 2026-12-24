import type { LoaderFunctionArgs } from "react-router"
import type { Item } from "@/entities/item"
import type { OrderStatus } from "../model/schema"
import orderList from "../data/order-list.json"
import { orderStore } from "../model/order-store"

const orderData = import.meta.glob("../data/order-no-*.json", {
  eager: true,
  import: "default",
}) as Record<string, Item[] | { number: string; totalKopecks: number; items: Item[] }>

export type OrderData = {
  number: string
  status: OrderStatus
  totalKopecks: number
  items: Item[]
}
export type OrderLoaderData = { order: OrderData | null; error: string | null }

const loadOrder = async (
  number: string | undefined,
): Promise<OrderLoaderData> => {
  if (!number) return { order: null, error: "Номер заказа не указан" }
  await new Promise((resolve) => window.setTimeout(resolve, 700))
  try {
    const data = orderData[`../data/order-no-${number}.json`]
    if (!data) throw new Error("Order data not found")
    const status = orderList.orders.find(
      (order) => order.number === number,
    )?.status
    if (!status)
      return { order: null, error: `Данные заказа №${number} не найдены` }
    const order = { ...data, status } as OrderData
    orderStore.hydrateOrder(order)
    return { order, error: null }
  } catch {
    return { order: null, error: `Данные заказа №${number} не найдены` }
  }
}

export const orderLoader = ({ params }: LoaderFunctionArgs) => ({
  result: loadOrder(params.id),
})
