import { Button, Typography } from "antd"
import { useNavigate, useParams } from "react-router"
import styles from "./order-page.module.css"

const OrderPage = () => {
  const navigate = useNavigate()
  const { id } = useParams()

  return (
    <main className={styles.orderPage}>
      <Button
        className={styles.backButton}
        onClick={() => navigate(-1)}
      >
        ← Назад к заказам
      </Button>
      <Typography.Title level={1}>Заказ №{id}</Typography.Title>
    </main>
  )
}

export default OrderPage
