import { useEffect, type PropsWithChildren } from "react"
import { customerApi } from "../api/customer-api"

export const CustomerProvider = ({ children }: PropsWithChildren) => {
  useEffect(() => {
    void customerApi.load()
  }, [])

  return children
}
