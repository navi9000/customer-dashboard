import { useSyncExternalStore } from "react"
import type { Item } from "@/entities/item"
import type { OrderData } from "../api/order-loader"
import type { OrderPreview } from "./schema"

type OrderState = {
  previews: OrderPreview[]
  orders: Record<string, OrderData>
  deletedOrders: Record<string, true>
}

const emptyState: OrderState = { previews: [], orders: {}, deletedOrders: {} }
let state = emptyState
const listeners = new Set<() => void>()

const emit = () => listeners.forEach((listener) => listener())
const update = (next: OrderState) => {
  state = next
  emit()
}

export const orderStore = {
  getSnapshot: () => state,
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  hydratePreviews: (previews: OrderPreview[]) => {
    const localStatuses = new Map(
      state.previews.map((preview) => [preview.number, preview.status]),
    )
    update({
      ...state,
      previews: previews
        .filter((preview) => !state.deletedOrders[preview.number])
        .map((preview) => ({
          ...preview,
          status: state.orders[preview.number]?.status ?? localStatuses.get(preview.number) ?? preview.status,
        })),
    })
  },
  hydrateOrder: (order: OrderData) => {
    if (state.deletedOrders[order.number]) return
    if (state.orders[order.number]) return
    update({ ...state, orders: { ...state.orders, [order.number]: order } })
  },
  deleteOrder: (number: string) =>
    update({
      ...state,
      previews: state.previews.filter((preview) => preview.number !== number),
      deletedOrders: { ...state.deletedOrders, [number]: true },
    }),
  payOrder: (number: string) => {
    const order = state.orders[number]
    if (!order) return
    update({
      ...state,
      previews: updatePreviewStatus(
        state.previews,
        number,
        "payment-confirmed",
      ),
      orders: {
        ...state.orders,
        [number]: { ...order, status: "payment-confirmed" },
      },
    })
  },
  approveItem: (number: string, itemId: number) =>
    updateItem(number, itemId, (item) =>
      item.status === "matched" ? { ...item, status: "approved" } : item,
    ),
  requestReplacement: (number: string, itemId: number) =>
    updateItem(number, itemId, (item) => ({
      ...item,
      status: "pending",
      supplierName: null,
      supplierSku: null,
      unitPriceKopecks: null,
      lineTotalKopecks: null,
      shippingEta: null,
    })),
  deleteItem: (number: string, itemId: number) => {
    const order = state.orders[number]
    if (!order) return
    const items = order.items.filter((item) => item.id !== itemId)
    update({
      ...state,
      previews: updatePreviewStatus(state.previews, number, order.status),
      orders: {
        ...state.orders,
        [number]: { ...order, items, totalKopecks: sumTotals(items) },
      },
    })
  },
}

const sumTotals = (items: Item[]) =>
  items.reduce((sum, item) => sum + (item.lineTotalKopecks ?? 0), 0)
const updateItem = (
  number: string,
  itemId: number,
  transform: (item: Item) => Item,
) => {
  const order = state.orders[number]
  if (!order) return
  const items = order.items.map((item) =>
    item.id === itemId ? transform(item) : item,
  )
  const nextStatus =
    order.status === "pending-approval" &&
    items.some((item) => item.status === "pending")
      ? "picking"
      : items.length > 0 && items.every((item) => item.status === "approved")
        ? "pending-payment"
        : order.status
  update({
    ...state,
    previews: updatePreviewStatus(state.previews, number, nextStatus),
    orders: {
      ...state.orders,
      [number]: {
        ...order,
        items,
        totalKopecks: sumTotals(items),
        status: nextStatus,
      },
    },
  })
}

const updatePreviewStatus = (
  previews: OrderPreview[],
  number: string,
  status: OrderPreview["status"],
) =>
  previews.map((preview) =>
    preview.number === number ? { ...preview, status } : preview,
  )

export const useOrderStore = () =>
  useSyncExternalStore(
    orderStore.subscribe,
    orderStore.getSnapshot,
    orderStore.getSnapshot,
  )
