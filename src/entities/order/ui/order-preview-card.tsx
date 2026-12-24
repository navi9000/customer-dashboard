import { Card, Popover, Space, Steps, Tag, Typography } from "antd"
import { Link } from "react-router"
import type { OrderPreview } from "../model/schema"
import { orderStatusLabels } from "../model/status"
import { orderStatusList } from "../utils/order-list"
import styles from "./order-preview-card.module.css"

interface OrderPreviewCardProps {
  order: OrderPreview
}

const orderStatusColors = {
  picking: "processing",
  "pending-approval": "red",
  "pending-payment": "red",
  "payment-confirmed": "processing",
  delivered: "success",
} as const

const OrderPreviewCard = ({ order }: OrderPreviewCardProps) => {
  const statuses = orderStatusList()
  const currentStep = statuses.indexOf(order.status)

  return (
    <Popover
      content={
        <div className={styles.steps}>
          <Typography.Text className={styles.stepsTitle}>
            Этапы заказа
          </Typography.Text>
          <Steps
            current={currentStep}
            orientation="vertical"
            size="small"
            status={order.status === "delivered" ? "finish" : "process"}
            items={statuses.map((status) => ({
              title: orderStatusLabels[status],
            }))}
          />
        </div>
      }
      trigger={["hover", "focus"]}
      placement="top"
    >
      <Link
        to={`/orders/${order.number}`}
        className={styles.cardLink}
        aria-label={`Заказ №${order.number}, ${orderStatusLabels[order.status]}, позиций: ${order.totalItems}`}
      >
        <Card hoverable className={styles.card}>
          <div className={styles.summary}>
            <Space
              className={styles.identity}
              orientation="vertical"
              size={3}
            >
              <Typography.Title
                level={5}
                className={styles.number}
              >
                Заказ №{order.number}
              </Typography.Title>
            </Space>
            <Space
              className={styles.meta}
              align="center"
              size={12}
              wrap
            >
              <Typography.Text type="secondary">
                Позиций: {order.totalItems}
              </Typography.Text>
              <Tag color={orderStatusColors[order.status]} variant="filled">
                {orderStatusLabels[order.status]}
              </Tag>
            </Space>
          </div>
        </Card>
      </Link>
    </Popover>
  )
}

export { OrderPreviewCard }
