import { Button, Card, Empty, Listy, Tag, Tooltip, Typography } from "antd"
import { useCustomerStore } from "@/entities/customer"
import { OrderItem } from "@/entities/item"
import { downloadInvoice } from "@/entities/invoice"
import { deleteOrder, payOrder } from "../api/order-actions"
import type { OrderData } from "../api/order-loader"
import { useOrderStore } from "../model/order-store"
import { orderStatusColors, orderStatusLabels } from "../model/status"
import { formatPrice } from "../utils/format-price"
import styles from "./order-info.module.css"

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M5 7h14M10 11v6M14 11v6M9 7l1-2h4l1 2m-9 0 .8 12h8.4L16 7" />
  </svg>
)

export const OrderInfo = ({ order }: { order: OrderData }) => {
  const store = useOrderStore()
  const customerStore = useCustomerStore()
  if (store.deletedOrders[order.number])
    return <Empty description="Заказ удалён" />
  const localOrder = store.orders[order.number] ?? order
  const canDelete = localOrder.status !== "delivered"
  const isPreliminary = ["picking", "pending-approval"].includes(
    localOrder.status,
  )
  const canDownloadInvoice = [
    "pending-payment",
    "payment-confirmed",
    "delivered",
  ].includes(localOrder.status)
  return (
    <Card className={styles.orderPanel}>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <Typography.Title className={styles.heading} level={1}>
            Заказ №{localOrder.number}
          </Typography.Title>
          {canDelete && (
            <Tooltip title="Удалить заказ">
              <Button
                className={styles.deleteButton}
                type="text"
                danger
                aria-label="Удалить заказ"
                onClick={() => deleteOrder(localOrder.number)}
              >
                <TrashIcon />
              </Button>
            </Tooltip>
          )}
        </div>
        <Tag color={orderStatusColors[localOrder.status]} variant="filled">
          {orderStatusLabels[localOrder.status]}
        </Tag>
      </div>
      <div className={styles.total}>
        <Typography.Text type="secondary">
          {isPreliminary ? "Предварительная сумма заказа" : "Сумма заказа"}
        </Typography.Text>
        {isPreliminary && (
          <Tooltip title="Цена может измениться, пока все товары не будут подобраны и утверждены.">
            <span className={styles.infoIcon}>?</span>
          </Tooltip>
        )}
        <Typography.Text className={styles.totalPrice}>
          {formatPrice(localOrder.totalKopecks)}
        </Typography.Text>
        {canDownloadInvoice && (
          <Button
            className={styles.invoiceButton}
            disabled={!customerStore.customer}
            onClick={() => {
              if (customerStore.customer)
                downloadInvoice(localOrder, customerStore.customer)
            }}
          >
            Скачать счёт (PDF)
          </Button>
        )}
        {localOrder.status === "pending-payment" && (
          <Button type="primary" onClick={() => payOrder(localOrder.number)}>
            Оплатить
          </Button>
        )}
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
            <OrderItem
              item={item}
              orderNumber={localOrder.number}
              orderStatus={localOrder.status}
            />
          )}
        />
      </div>
    </Card>
  )
}
