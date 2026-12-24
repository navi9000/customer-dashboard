import { Steps } from "antd"
import { Link } from "react-router"
import type { OrderPreview } from "../model/schema"
import { orderStatusLabels } from "../model/status"
import "./order-preview-card.css"
import { getOrderStatusIndex } from "../utils/order-status-index"
import { orderStatusList } from "../utils/order-list"

interface OrderPreviewCardProps {
  order: OrderPreview
}

const OrderPreviewCard = ({ order }: OrderPreviewCardProps) => {
  const currentStep = getOrderStatusIndex(order.status)

  return (
    <Link
      to={`/orders/${order.number}`}
      className="order-card"
      aria-label={`Order ${order.number}, ${orderStatusLabels[order.status]}, ${order.totalItems} items`}
    >
      <div className="order-card__summary">
        <div>
          <h3 className="order-card__number">Order #{order.number}</h3>
          <p className="order-card__count">
            {order.totalItems} {order.totalItems === 1 ? "item" : "items"}
          </p>
        </div>
        <span
          className={`order-card__status order-card__status--${order.status}`}
        >
          {orderStatusLabels[order.status]}
        </span>
      </div>
      <div className="order-card__steps">
        <div className="order-card__steps-inner">
          <Steps
            current={currentStep}
            status={order.status === "delivered" ? "finish" : "process"}
            responsive
            items={orderStatusList().map((status) => ({
              title: orderStatusLabels[status],
            }))}
          />
        </div>
      </div>
    </Link>
  )
}

export { OrderPreviewCard }
