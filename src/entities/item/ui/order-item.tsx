import { Collapse, Descriptions, Typography } from "antd"
import type { Item } from "../model/schema"
import { getItemDetails } from "../utils/get-item-details"
import styles from "./order-item.module.css"

export const OrderItem = ({ item }: { item: Item }) => {
  const isPending = item.status === "pending"
  return (
    <div className={styles.itemRow}>
      <div className={styles.itemContent}>
        <div className={styles.request}>
          <Typography.Text strong>{item.clientName}</Typography.Text>
          <Typography.Text type="secondary">
            {item.quantity} {item.unit}
          </Typography.Text>
        </div>
        {isPending ? (
          <Typography.Text type="secondary">Ищем соответствие</Typography.Text>
        ) : (
          <Collapse
            className={styles.suggestion}
            items={[
              {
                key: "suggestion",
                label: "Предложение поставщика",
                children: (
                  <Descriptions column={1} items={getItemDetails(item)} />
                ),
              },
            ]}
          />
        )}
      </div>
    </div>
  )
}
