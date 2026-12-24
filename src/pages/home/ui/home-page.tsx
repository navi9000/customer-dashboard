import { Empty, Tabs } from "antd"
import { useLoaderData } from "react-router"
import { OrderPreviewCard, type OrderPreview } from "@/entities/order"
import type { serverLoader } from "../api/server-loader"
import "./home-page.css"

const HomePage = () => {
  const orders = useLoaderData<typeof serverLoader>()

  const renderOrders = (filteredOrders: OrderPreview[]) => {
    if (filteredOrders.length === 0) {
      return <Empty description="No orders" />
    }

    return (
      <div className="orders-list">
        {filteredOrders.map((order) => (
          <OrderPreviewCard key={order.number} order={order} />
        ))}
      </div>
    )
  }

  const inProgressOrders = orders.filter((order) => order.status !== "delivered")
  const completeOrders = orders.filter((order) => order.status === "delivered")

  return (
    <main className="home-page">
      <section className="orders-section" aria-labelledby="orders-heading">
        <h1 className="orders-heading" id="orders-heading">
          Orders
        </h1>
        <Tabs
          items={[
            {
              key: "in-progress",
              label: "In progress",
              children: renderOrders(inProgressOrders),
            },
            {
              key: "complete",
              label: "Complete",
              children: renderOrders(completeOrders),
            },
          ]}
        />
      </section>
    </main>
  )
}

export default HomePage
