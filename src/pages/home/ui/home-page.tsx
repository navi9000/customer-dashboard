import { Card, Empty, Tabs, Typography } from "antd"
import { useLoaderData } from "react-router"
import {
  OrderPreviewCard,
  type OrderPreview,
  useOrderStore,
} from "@/entities/order"
import type { homeLoader } from "../api/home-loader"
import styles from "./home-page.module.css"

const HomePage = () => {
  const serverOrders = useLoaderData<typeof homeLoader>()
  const localOrders = useOrderStore().previews
  const orders = localOrders.length > 0 ? localOrders : serverOrders

  const renderOrders = (filteredOrders: OrderPreview[]) => {
    if (filteredOrders.length === 0) {
      return <Empty description="No orders" />
    }

    return (
      <div className={styles.ordersList}>
        {filteredOrders.map((order) => (
          <OrderPreviewCard key={order.number} order={order} />
        ))}
      </div>
    )
  }

  const inProgressOrders = orders.filter(
    (order) => order.status !== "delivered",
  )
  const completeOrders = orders.filter((order) => order.status === "delivered")

  return (
    <main className={styles.homePage}>
      <section
        className={styles.ordersSection}
        aria-labelledby="orders-heading"
      >
        <Card className={styles.ordersPanel}>
          <header className={styles.ordersHeader}>
            <div>
              <Typography.Text className={styles.ordersEyebrow}>
                КАБИНЕТ ПОКУПАТЕЛЯ
              </Typography.Text>
              <Typography.Title
                className={styles.ordersHeading}
                id="orders-heading"
                level={2}
              >
                Заказы
              </Typography.Title>
            </div>
            <Typography.Text className={styles.ordersTotal} type="secondary">
              Заказов: {orders.length}
            </Typography.Text>
          </header>
          <Tabs
            className={styles.ordersTabs}
            items={[
              {
                key: "in-progress",
                label: "В работе",
                children: renderOrders(inProgressOrders),
              },
              {
                key: "complete",
                label: "Завершено",
                children: renderOrders(completeOrders),
              },
            ]}
          />
        </Card>
      </section>
    </main>
  )
}

export default HomePage
