import { Button, Empty, Spin } from "antd"
import { Suspense } from "react"
import { Await, useLoaderData, useNavigate } from "react-router"
import { OrderInfo } from "@/entities/order"
import styles from "./order-page.module.css"
import type {
  orderLoader,
  OrderLoaderData,
} from "@/entities/order/api/order-loader"

const OrderResult = ({ result }: { result: OrderLoaderData }) =>
  result.error || !result.order ? (
    <Empty className={styles.empty} description={result.error} />
  ) : (
    <OrderInfo order={result.order} />
  )

const OrderPage = () => {
  const { result } = useLoaderData<typeof orderLoader>()
  const navigate = useNavigate()
  return (
    <main className={styles.orderPage}>
      <Button className={styles.backButton} onClick={() => navigate(-1)}>
        ← Назад к заказам
      </Button>
      <Suspense
        fallback={
          <Spin
            className={styles.loading}
            description="Загружаем заказ..."
            size="large"
          />
        }
      >
        <Await resolve={result}>
          {(resolved) => <OrderResult result={resolved} />}
        </Await>
      </Suspense>
    </main>
  )
}

export default OrderPage
