import type { ApprovedItem, MatchedItem } from "../model/schema"
import { formatPrice } from "@/entities/order/utils/format-price"

type SupplierItem = MatchedItem | ApprovedItem

export const getItemDetails = (item: SupplierItem) => [
  { key: "supplier", label: "Поставщик", children: item.supplierName },
  { key: "sku", label: "Артикул", children: item.supplierSku },
  {
    key: "price",
    label: "Цена за единицу",
    children: formatPrice(item.unitPriceKopecks),
  },
  {
    key: "total",
    label: "Сумма позиции",
    children: formatPrice(item.lineTotalKopecks),
  },
  ...(item.status === "matched"
    ? [{ key: "shipping", label: "Доставка", children: item.shippingEta }]
    : []),
]
