import { orderStatusMap, type OrderStatus } from "../model/schema"

export function orderStatusList(): OrderStatus[] {
  return Object.values(orderStatusMap)
}
