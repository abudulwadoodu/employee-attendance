import { Router } from "express"
import {
  createAttendanceHandler,
  getAttendanceHandler
} from "../controllers/attendance.controller"

const router = Router()

router.post("/attendance", createAttendanceHandler)
router.get("/attendance/:employeeId", getAttendanceHandler)

export default router
