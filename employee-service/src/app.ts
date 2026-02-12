import express from "express"
import employeeRoutes from "./routes/employee.routes"

const app = express()
app.use(express.json())

app.get("/", (_req, res) => {
  res.send("Employee Service is running")
})

app.use(employeeRoutes)

export default app
