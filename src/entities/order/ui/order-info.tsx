import { Card, Listy, Typography } from "antd"
import { OrderItem } from "@/entities/item"
import type { OrderData } from "../api/order-loader"
import { formatPrice } from "../utils/format-price"
import styles from "./order-info.module.css"

export const OrderInfo = ({ order }: { order: OrderData }) => (
  <Card className={styles.orderPanel}>
    <Typography.Title className={styles.heading} level={1}>
      Заказ №{order.number}
    </Typography.Title>
    <Typography.Text type="secondary">
      Сумма заказа: {formatPrice(order.totalKopecks)}
    </Typography.Text>
    <Typography.Title className={styles.itemsHeading} level={3}>
      Товары
    </Typography.Title>
    <div className={styles.itemsScroll}>
      <Listy
        className={styles.itemsList}
        items={order.items}
        rowKey="id"
        itemRender={(item) => <OrderItem item={item} />}
      />
    </div>
  </Card>
)
