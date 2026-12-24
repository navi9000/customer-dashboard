import type { OrderStatus } from "./schema"

export const orderStatusLabels: Record<OrderStatus, string> = {
  picking: "Подбор вариантов",
  "pending-approval": "Ожидает подтверждения",
  "pending-payment": "Ожидает оплаты",
  "payment-confirmed": "Оплата подтверждена",
  delivered: "Доставлено",
}
