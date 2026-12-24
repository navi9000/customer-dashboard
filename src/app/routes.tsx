import type { FC } from "react"
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"
import { HomePage } from "@/pages/home"
import { OrderPage } from "@/pages/order"
import { orderLoader } from "@/entities/order"
import { homeLoader } from "@/pages/home"

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <HomePage />,
      loader: homeLoader,
    },
    {
      path: "/orders/:id",
      element: <OrderPage />,
      loader: orderLoader,
    },
    {
      path: "*",
      element: <div>Not found</div>,
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, "") },
)

const Routes: FC = () => {
  return <RouterProvider router={router} />
}

export default Routes
