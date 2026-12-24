import { Card, Listy, Tag, Tooltip, Typography } from "antd"
import { OrderItem } from "@/entities/item"
import type { OrderData } from "../api/order-loader"
import { useOrderStore } from "../model/order-store"
import { orderStatusColors, orderStatusLabels } from "../model/status"
import { formatPrice } from "../utils/format-price"
import styles from "./order-info.module.css"

export const OrderInfo = ({ order }: { order: OrderData }) => {
  const localOrder = useOrderStore().orders[order.number] ?? order
  const isPreliminary = ["picking", "pending-approval"].includes(
    localOrder.status,
  )
  return (
    <Card className={styles.orderPanel}>
      <div className={styles.header}>
        <Typography.Title className={styles.heading} level={1}>
          Заказ №{localOrder.number}
        </Typography.Title>
        <Tag color={orderStatusColors[localOrder.status]} variant="filled">
          {orderStatusLabels[localOrder.status]}
        </Tag>
      </div>
      <div className={styles.total}>
        <Typography.Text type="secondary">
          {isPreliminary ? "Предварительная сумма заказа" : "Сумма заказа"}
        </Typography.Text>
        {isPreliminary && (
          <Tooltip title="Цена может измениться, пока все товары не будут сопоставлены и утверждены.">
            <span className={styles.infoIcon}>?</span>
          </Tooltip>
        )}
        <Typography.Text className={styles.totalPrice}>
          {formatPrice(localOrder.totalKopecks)}
        </Typography.Text>
      </div>
      <Typography.Title className={styles.itemsHeading} level={3}>
        Товары
      </Typography.Title>
      <div className={styles.itemsScroll}>
        <Listy
          className={styles.itemsList}
          items={localOrder.items}
          rowKey="id"
          itemRender={(item) => (
            <OrderItem item={item} orderNumber={localOrder.number} />
          )}
        />
      </div>
    </Card>
  )
}
