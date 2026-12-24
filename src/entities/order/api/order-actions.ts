import { orderStore } from "../model/order-store"

export const approveItem = (orderNumber: string, itemId: number) =>
  orderStore.approveItem(orderNumber, itemId)
export const requestReplacement = (orderNumber: string, itemId: number) =>
  orderStore.requestReplacement(orderNumber, itemId)
export const deleteItem = (orderNumber: string, itemId: number) =>
  orderStore.deleteItem(orderNumber, itemId)
export const deleteOrder = (orderNumber: string) =>
  orderStore.deleteOrder(orderNumber)
export const payOrder = (orderNumber: string) => orderStore.payOrder(orderNumber)
