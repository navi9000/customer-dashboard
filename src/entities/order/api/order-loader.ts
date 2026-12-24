import type { LoaderFunctionArgs } from "react-router"
import type { Item } from "@/entities/item"

export type OrderData = { number: string; totalKopecks: number; items: Item[] }
export type OrderLoaderData = { order: OrderData | null; error: string | null }

const loadOrder = async (
  number: string | undefined,
): Promise<OrderLoaderData> => {
  if (!number) return { order: null, error: "Номер заказа не указан" }
  await new Promise((resolve) => window.setTimeout(resolve, 700))
  try {
    const module = await import(`@/entities/order/data/order-no-${number}.json`)
    return { order: module.default as OrderData, error: null }
  } catch {
    return { order: null, error: `Данные заказа №${number} не найдены` }
  }
}

export const orderLoader = ({ params }: LoaderFunctionArgs) => ({
  result: loadOrder(params.id),
})
