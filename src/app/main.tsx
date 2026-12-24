import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { CustomerProvider } from "@/entities/customer"
import Routes from "./routes.tsx"
import "./index.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CustomerProvider>
      <Routes />
    </CustomerProvider>
  </StrictMode>,
)
