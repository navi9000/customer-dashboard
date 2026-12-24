import type { FC } from "react"
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"

const router = createBrowserRouter([
  {
    path: "/",
    element: <div>Main Page</div>,
  },
  {
    path: "/order/:id",
    element: <div>Order</div>,
  },
  {
    path: "*",
    element: <div>Not found</div>,
  },
])

const Routes: FC = () => {
  return <RouterProvider router={router} />
}

export default Routes
