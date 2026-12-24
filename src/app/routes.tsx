import type { FC } from "react"
import { createBrowserRouter } from "react-router"
import { RouterProvider } from "react-router/dom"
import { HomePage } from "@/pages/home"
import { serverLoader } from "@/pages/home/api/server-loader"

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    loader: serverLoader,
  },
  {
    path: "/orders/:id",
    element: <div />,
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
