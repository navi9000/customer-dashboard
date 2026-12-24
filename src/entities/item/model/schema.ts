interface ItemBase {
  id: number
  clientName: string
  quantity: number
  unit: string
}

export interface PendingItem extends ItemBase {
  status: "pending"
  supplierName: null
  supplierSku: null
  unitPriceKopecks: null
  lineTotalKopecks: null
  shippingEta: null
}

export interface MatchedItem extends ItemBase {
  status: "matched"
  supplierName: string
  supplierSku: string
  unitPriceKopecks: number
  lineTotalKopecks: number
  shippingEta: string
}

export interface ApprovedItem extends ItemBase {
  status: "approved"
  supplierName: string
  supplierSku: string
  unitPriceKopecks: number
  lineTotalKopecks: number
  shippingEta: string
}

export type Item = PendingItem | MatchedItem | ApprovedItem
