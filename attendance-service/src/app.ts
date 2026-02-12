import express from "express"
import attendanceRoutes from "./routes/attendance.routes"

const app = express()
app.use(express.json())
app.use(attendanceRoutes)

export default app
