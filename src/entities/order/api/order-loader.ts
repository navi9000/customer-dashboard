import type { LoaderFunctionArgs } from "react-router"
import type { Item } from "@/entities/item"
import type { OrderStatus } from "../model/schema"
import orderList from "../data/order-list.json"

export type OrderData = { number: string; status: OrderStatus; totalKopecks: number; items: Item[] }
export type OrderLoaderData = { order: OrderData | null; error: string | null }

const loadOrder = async (
  number: string | undefined,
): Promise<OrderLoaderData> => {
  if (!number) return { order: null, error: "Номер заказа не указан" }
  await new Promise((resolve) => window.setTimeout(resolve, 700))
  try {
    const module = await import(`@/entities/order/data/order-no-${number}.json`)
    const status = orderList.orders.find((order) => order.number === number)?.status
    return status ? { order: { ...module.default, status } as OrderData, error: null } : { order: null, error: `Данные заказа №${number} не найдены` }
  } catch {
    return { order: null, error: `Данные заказа №${number} не найдены` }
  }
}

export const orderLoader = ({ params }: LoaderFunctionArgs) => ({
  result: loadOrder(params.id),
})
