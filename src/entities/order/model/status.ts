import type { OrderStatus } from "./schema"

export const orderStatusLabels: Record<OrderStatus, string> = {
  picking: "Подбор вариантов",
  "pending-approval": "Ожидает подтверждения",
  "pending-payment": "Ожидает оплаты",
  "payment-confirmed": "Оплата подтверждена",
  delivered: "Доставлено",
}

export const orderStatusColors: Record<OrderStatus, "processing" | "red" | "success"> = {
  picking: "processing",
  "pending-approval": "red",
  "pending-payment": "red",
  "payment-confirmed": "processing",
  delivered: "success",
}
