import {
  Button,
  Collapse,
  Descriptions,
  Space,
  Tag,
  Tooltip,
  Typography,
} from "antd"
import type { Item } from "../model/schema"
import type { OrderStatus } from "@/entities/order/model/schema"
import {
  approveItem,
  deleteItem,
  requestReplacement,
} from "@/entities/order/api/order-actions"
import { getItemDetails } from "../utils/get-item-details"
import styles from "./order-item.module.css"

export const OrderItem = ({
  item,
  orderNumber,
  orderStatus: _orderStatus,
}: {
  item: Item
  orderNumber: string
  orderStatus?: OrderStatus
}) => {
  const isPending = item.status === "pending"
  const canManage = item.status === "matched"
  const actions = canManage ? (
    <Space size={2} onClick={(event) => event.stopPropagation()}>
      <Tooltip title="Одобрить">
        <Button
          type="text"
          size="small"
          onClick={() => approveItem(orderNumber, item.id)}
        >
          ✓
        </Button>
      </Tooltip>
      <Tooltip title="Запросить замену">
        <Button
          type="text"
          size="small"
          onClick={() => requestReplacement(orderNumber, item.id)}
        >
          ↻
        </Button>
      </Tooltip>
      <Tooltip title="Удалить">
        <Button
          type="text"
          size="small"
          danger
          onClick={() => deleteItem(orderNumber, item.id)}
        >
          ×
        </Button>
      </Tooltip>
    </Space>
  ) : item.status === "approved" ? (
    <Tag color="success">Одобрено</Tag>
  ) : null
  return (
    <div
      className={`${styles.itemRow} ${item.status === "approved" ? styles.approved : ""}`}
    >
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
                extra: actions,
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
