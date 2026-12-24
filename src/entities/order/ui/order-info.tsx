import { Card, Listy, Tag, Tooltip, Typography } from "antd"
import { OrderItem } from "@/entities/item"
import type { OrderData } from "../api/order-loader"
import { orderStatusColors, orderStatusLabels } from "../model/status"
import { formatPrice } from "../utils/format-price"
import styles from "./order-info.module.css"

export const OrderInfo = ({ order }: { order: OrderData }) => {
  const isPreliminary =
    order.status === "picking" || order.status === "pending-approval"
  return (
    <Card className={styles.orderPanel}>
      <div className={styles.header}>
        <Typography.Title className={styles.heading} level={1}>
          Заказ №{order.number}
        </Typography.Title>
        <Tag color={orderStatusColors[order.status]} variant="filled">
          {orderStatusLabels[order.status]}
        </Tag>
      </div>
      <div className={styles.total}>
        <Typography.Text type="secondary" className={styles.pricelabel}>
          {isPreliminary ? "Предварительная сумма заказа" : "Сумма заказа"}
        </Typography.Text>
        {isPreliminary && (
          <Tooltip title="Цена может измениться, пока все товары не будут сопоставлены и утверждены.">
            <span className={styles.infoIcon}>?</span>
          </Tooltip>
        )}
        <Typography.Text className={styles.totalPrice}>
          {formatPrice(order.totalKopecks)}
        </Typography.Text>
      </div>
      <Typography.Title className={styles.itemsHeading} level={3}>
        Товары
      </Typography.Title>
      <div className={styles.itemsScroll}>
        <Listy
          className={styles.itemsList}
          items={order.items}
          rowKey="id"
          itemRender={(item) => <OrderItem item={item} orderStatus={order.status} />}
        />
      </div>
    </Card>
  )
}
