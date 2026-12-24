import { orderStatusMap, type OrderStatus } from "../model/schema"

export function getOrderStatusIndex(status: OrderStatus) {
  const result = Object.entries(orderStatusMap).find(
    ([, st]) => st === status,
  )?.[0]
  return result ? +result : undefined
}
