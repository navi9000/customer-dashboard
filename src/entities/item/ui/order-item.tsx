import {
  Button,
  Collapse,
  Descriptions,
  Space,
  Tooltip,
  Typography,
} from "antd"
import type { Item } from "../model/schema"
import type { OrderStatus } from "@/entities/order/model/schema"
import { getItemDetails } from "../utils/get-item-details"
import styles from "./order-item.module.css"

export const OrderItem = ({
  item,
  orderStatus,
}: {
  item: Item
  orderStatus: OrderStatus
}) => {
  const isPending = item.status === "pending"
  const canManage =
    orderStatus === "picking" || orderStatus === "pending-approval"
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
          <Typography.Text type="secondary">
            Подбираем подходящий товар
          </Typography.Text>
        ) : (
          <Collapse
            className={styles.suggestion}
            items={[
              {
                key: "suggestion",
                label: (
                  <span className={styles.suggestionLabel}>
                    Предложение поставщика
                  </span>
                ),
                extra: canManage && (
                  <Space size={2} onClick={(event) => event.stopPropagation()}>
                    <Tooltip title="Одобрить">
                      <Button type="text" size="small" aria-label="Одобрить">
                        ✓
                      </Button>
                    </Tooltip>
                    <Tooltip title="Запросить замену">
                      <Button
                        type="text"
                        size="small"
                        aria-label="Запросить замену"
                      >
                        ↻
                      </Button>
                    </Tooltip>
                    <Tooltip title="Удалить">
                      <Button
                        type="text"
                        size="small"
                        danger
                        aria-label="Удалить"
                      >
                        ×
                      </Button>
                    </Tooltip>
                  </Space>
                ),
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
